#!/usr/bin/env bash
# 构建博客并通过 rsync 部署到云服务器(Nginx)
#
# 用法:
#   DEPLOY_HOST=user@your-server DEPLOY_DIR=/var/www/blog ./deploy/deploy.sh
#   或先 export 环境变量:
#   export DEPLOY_HOST=user@your-server
#   export DEPLOY_DIR=/var/www/blog
#   ./deploy/deploy.sh
#
# 依赖: 本地需要 node + npm;服务器需要 rsync + nginx(配置见 nginx.conf)

set -euo pipefail

cd "$(dirname "$0")/.."

# 必填配置
DEPLOY_HOST="${DEPLOY_HOST:-}"
DEPLOY_DIR="${DEPLOY_DIR:-/var/www/blog}"
SITE_URL="${SITE_URL:-http://localhost:4321}"
# 腾讯云密钥登录:pem 文件路径(可选;不填则用 ~/.ssh 默认密钥)
SSH_KEY="${SSH_KEY:-}"

if [[ -z "$DEPLOY_HOST" ]]; then
  echo "✗ 缺少 DEPLOY_HOST,例如: DEPLOY_HOST=user@1.2.3.4 ./deploy/deploy.sh" >&2
  exit 1
fi

SSH_OPTS=(-o ConnectTimeout=10)
RSYNC_SSH="ssh"
if [[ -n "$SSH_KEY" ]]; then
  SSH_OPTS+=(-i "$SSH_KEY" -o IdentitiesOnly=yes)
  RSYNC_SSH="ssh -i $SSH_KEY -o IdentitiesOnly=yes -o ConnectTimeout=10"
fi

echo "→ 安装依赖"
if [[ "${SKIP_INSTALL:-0}" == "1" ]]; then
  echo "  (跳过,使用现有 node_modules)"
else
  npm ci
fi

echo "→ 构建站点 (SITE_URL=$SITE_URL)"
SITE_URL="$SITE_URL" npm run build

echo "→ 服务器上准备目录"
ssh "${SSH_OPTS[@]}" "$DEPLOY_HOST" "mkdir -p '$DEPLOY_DIR'"

echo "→ rsync 同步 dist → $DEPLOY_HOST:$DEPLOY_DIR"
rsync -az --delete \
  -e "$RSYNC_SSH" \
  ./dist/ \
  "$DEPLOY_HOST:$DEPLOY_DIR/"

echo "✓ 部署完成,访问: $SITE_URL"
