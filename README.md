# Zerong Sun Blog

个人博客,基于 [Astro](https://astro.build/) 5 + Tailwind CSS 的静态站点,中英双语,采用"拼贴/装配"视觉风格。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
```

## 构建与校验

```bash
npm run build      # 输出到 dist/
npm run verify     # 构建 + 自动检查(文章数、封面、构建产物等)
```

## 站点配置

- `site.config.ts` — 作者信息、分类、标签颜色、首页照片、时间线等
- `src/content/notes/` — 博客文章(Markdown frontmatter 定义标题/日期/分类/标签/封面)
- `public/images/covers/` — 文章封面图
- `public/assets/` — 文章正文内嵌图片(直接入库,无需额外同步)

站点对外地址通过环境变量 `SITE_URL` 控制(影响 SEO canonical 等),默认 `http://localhost:4321`。参考 `.env.example`。

## 部署到云服务器

博客是纯静态站,用 **本地构建 + rsync 同步 + Nginx 托管** 的方式部署。

### 1. 服务器一次准备(Nginx)

```bash
sudo apt update && sudo apt install -y nginx
sudo mkdir -p /var/www/blog
sudo chown -R $USER:$USER /var/www/blog
sudo cp deploy/nginx.conf /etc/nginx/sites-available/blog
sudo ln -s /etc/nginx/sites-available/blog /etc/nginx/sites-enabled/blog
sudo nginx -t && sudo systemctl reload nginx
```

### 2. 每次发布

```bash
# 服务器 IP 访问;腾讯云用 pem 密钥登录:
DEPLOY_HOST=ubuntu@你的服务器IP \
DEPLOY_DIR=/var/www/blog \
SITE_URL=http://你的服务器IP \
SSH_KEY=/path/to/your-key.pem \
./deploy/deploy.sh
```

脚本会依次执行:安装依赖 → 构建 → rsync 到服务器。

> 如果用 `~/.ssh` 里的默认密钥(已在服务器 authorized_keys 中),可省略 `SSH_KEY`。

### 更新文章后的流程

1. 在 `src/content/notes/` 新增/修改 Markdown
2. 运行 `DEPLOY_HOST=... ./deploy/deploy.sh`
3. 访问 `http://你的服务器IP`

## 目录结构

```
├── astro.config.mjs      # Astro 配置(site URL 可被 SITE_URL 覆盖)
├── site.config.ts        # 站点内容配置
├── src/
│   ├── components/       # UI 组件
│   ├── content/notes/    # 文章(Markdown)
│   ├── layouts/          # 布局
│   ├── pages/            # 路由(中英双语)
│   └── styles/           # 全局样式
├── public/               # 静态资源(封面、文章图片、favicon)
├── scripts/              # 辅助脚本
└── deploy/               # 部署脚本 + Nginx 配置
```
