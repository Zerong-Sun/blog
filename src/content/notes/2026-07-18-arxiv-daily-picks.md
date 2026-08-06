---
title: "arXiv 论文日报 · 2026-07-18"
date: "2026-07-18"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 18 日早晨 ，arXiv 最新可用的 q-bio 批次是 7 月 17 日，共 24 条记录 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 18 日早晨 ，arXiv 最新可用的 q-bio 批次是 7 月 17 日，共 24 条记录 。这一批没有直接针对 spinal cord injury、axon regeneration、RAG neuron、ChromBPNet 或甜味蛋白的专稿；最强的新内容集中在 spatial multiome、single-cell foundation model ，以及可迁移到蛋白设计的 受约束扩散与强化学习 。以下按对你现有项目的实际可用性排序。

## 1. LATTICE: Graph Self-Supervised Learning for Multimodal Spatial Omics Integration

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14410" target="_blank" rel="noopener">2607.14410</a>、作者：Jagan Mohan Reddy Dwarampudi, Veena Kochat, Suresh Satpati, Kunal Rai, Tania Banerjee、日期：2026-07-15</div>

**技术总结**：LATTICE 是一个面向 spatial multi-omics 的图自监督框架。它将 Visium RNA、scMultiome RNA、scMultiome ATAC、spatial ATAC 和 spatial CUT&Tag 五类对齐模态统一到每个空间 spot 上，构建空间邻接图，并以 TransformerConv 编码器联合优化 masked reconstruction、cross-modal alignment 和 spatial smoothness。作者在 11 个黑色素瘤样本、54,912 个 spots 上展示了稳定训练和多模态整合；加入 scMultiome RNA 后，相比仅用 Visium RNA，ARI、NMI 和空间连续性均明显提高，而继续加入 ATAC/CUT&Tag 有时会降低与 RNA 聚类的一致性，提示模型捕获了 RNA 标签之外的染色质结构。

**为什么与你相关**：这是本轮最贴合你 Mus–Acomys RAG 项目的论文。你目前已经在整合 RNA、ATAC、motif、peak–gene link 和 ChromBPNet 预测，但缺少一个将这些层级放进统一 representation 的框架。LATTICE 的思想可以迁移为“细胞或切片位置—RNA—ATAC—TF motif—模型预测”的联合图表示，尤其适合未来加入损伤区域空间坐标。

**强项**：真正同时整合 RNA、ATAC 和组蛋白状态；显式利用空间邻域；自监督目标适合标签不足的数据；作者也诚实报告了“与 RNA 标签一致性下降”这一现象，而不是把所有模态变化都解释为提升。

**限制**：只在一个私有黑色素瘤队列上验证，缺少公开外部数据；spot-level 混合细胞与单神经元数据不同；模型可能把空间平滑误当成生物机制；不能直接推断 enhancer→gene 因果关系。

**具体后续实验**：构建简化版 RAG-LATTICE 。节点可先定义为细胞或组织切片区域，模态包括 RNA expression、ATAC gene activity、ATF3/SOX11/KLF6 motif accessibility、ChromBPNet WT logcount 和 motif-scramble Δlogcount。分别测试 Mus、Acomys 单独训练和联合训练，检查 Acomys 28 dpi 的细胞是沿再生轨迹延伸，还是形成独立的染色质状态。

## 2. A vision foundation model for single-cell biology via spatial gene cartography

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14163" target="_blank" rel="noopener">2607.14163</a>、作者：Ridvan Yesiloglu, Sakib Mostafa, James Zou, Ash Alizadeh, Jiajun Wu, Lei Xing, Ehsan Adeli, Md Tauhidul Islam、日期：2026-07-15</div>

**技术总结**：论文提出 scVision，不再把单细胞表达谱表示成基因 token 序列，而是通过 optimal transport 将基因固定到一个跨组织共享的二维布局，使共表达基因在图像中彼此邻近；单个细胞的表达量被渲染为连续图像，gene program 因而表现为局部纹理。模型在 7,200 万个人类细胞上进行 masked-image pretraining，并使用冻结的 ViT encoder 做零样本任务。作者报告其在六个独立研究中取得较强的零样本细胞类型注释、gene-program recovery 和多研究整合结果；打乱基因布局后性能显著下降，说明基因空间排列本身贡献很大。

**为什么与你相关**：你的 RAG 状态由多个协同基因组成，而不是单个 marker。scVision 将 Atf3、Sox11、Klf6、Sprr1a、Gap43 等共同程序编码为局部“纹理”，可能比简单 module score 或按排名截断的 gene-token 模型更好地保留表达幅度和共表达结构。

**强项**：训练规模大；保留真实表达量而非仅保留 gene rank；零样本使用冻结 encoder；通过基因布局打乱实验验证了 representation 的关键来源。

**限制**：训练数据是人类细胞，Acomys ortholog 和非标准基因命名可能不兼容；固定基因布局可能受训练语料中的常见细胞类型主导；RNA-only representation 无法直接利用 enhancer 和 ATAC；强细胞类型注释不代表能识别稀有 injury state。

**具体后续实验**：将 Mus 和 Acomys genes 先映射到统一 ortholog space，再把 RAG genes、stress genes 和 neuronal identity genes投影到 scVision 布局。比较 scVision embedding、Seurat PCA/WNN 和普通 autoencoder 在三个任务上的表现：RAG/non-RAG 分类、dpi 排序、Acomys 28 dpi few-shot识别。重点检查模型是否保留 RAG program，而不是只区分大类神经元。

## 3. Training a force field for proteins and small molecules from scratch

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2603.16770" target="_blank" rel="noopener">2603.16770</a>、作者：Alexandre Blanco-González, Thea K. Schulze, Evianne Rovers, Joe G. Greener、日期：2026-03-17 首次提交； 2026-07-16 更新至 v2</div>

**技术总结**：作者提出 Garnet，用图神经网络和 continuous atom typing 自动分配完整的经典力场参数，而不是从已有 AMBER、CHARMM 或 OpenFF 参数继续拟合。模型使用量子化学、凝聚相和蛋白 NMR 数据训练，覆盖小分子、折叠蛋白、蛋白复合物和无序蛋白。作者报告其整体性能可与当前主流力场相当，在多个靶点上的相对结合自由能预测中也取得类似结果，并发现 double-exponential potential 可作为 Lennard–Jones potential 的灵活替代。

**为什么与你相关**：你的 BDA 平台目前主要评估生成模型、结构置信度和 docking，而对候选蛋白的动力学稳定性仍依赖传统力场。Garnet 提供了一个自动、可复现的 ML-derived classical force-field 路线，可用于测试甜味蛋白、富二硫键小蛋白、受体复合物和无序片段。

**强项**：同时覆盖蛋白和小分子；不依赖已有力场参数作为起点；仍保留经典力场的速度和可解释项；模型公开可用，并在 7 月 16 日进行了更新。

**限制**：“整体接近主流力场”并不意味着在甜味蛋白、糖链或 GPCR 界面上更准确；糖基化、金属配位和特殊共价修饰可能仍需专门验证；力场误差会在长时间模拟中累积。

**具体后续实验**：选取 brazzein、monellin、thaumatin 以及 10–20 个 AI 候选，用 Garnet 与 AMBER/CHARMM 做配对短程 MD。比较二硫键核心稳定性、loop RMSF、疏水核心暴露、表面电荷区域稳定性和受体界面接触保持率。先验证排序一致性，再决定是否将 Garnet纳入 BDA 的中等成本动力学层。

## 4. Integration Matters: Rollout-Based Training for Constrained Diffusion Models

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14398" target="_blank" rel="noopener">2607.14398</a>、作者：Xiaoxuan Liang, Saeid Naderiparizi, Berend Zwartsenberg, Frank Wood、日期：2026-07-15</div>

**技术总结**：这篇解决 constrained diffusion 中训练状态与真实采样轨迹不一致的问题。传统训练时约束通常只作用于训练分布中的中间状态，但模型实际去噪时会访问不同区域；sampling-time correction 则需要昂贵调参，并在少步采样下产生新的分布偏移。作者通过在线 rollout 获取真实去噪轨迹中的约束违规，并沿固定 noise schedule 反向传播，使模型在训练中直接接触采样时会出现的失败状态。实验显示，该方法在维持生成质量的同时提高约束满足率。

**为什么与你相关**：蛋白 diffusion 模型常见的问题不是完全不能生成，而是最终候选违反局部约束，例如 motif geometry、二硫键拓扑、界面接触或长度限制。该论文虽然不是生物学论文，但其 rollout-based constraint training 很适合迁移到 RFdiffusion/结构生成模型。

**强项**：明确处理 train–sample mismatch；约束作用于真实采样轨迹；比纯推理阶段 guidance 更有机会在少步采样中保持稳定；可接受不可简单写成数据分布的复杂约束。

**限制**：没有蛋白设计实验；约束函数通常需要可微或近似可微；多项蛋白约束可能彼此冲突；提高 constraint satisfaction 可能牺牲结构多样性或天然分布匹配。

**具体后续实验**：在一个小型 motif-scaffolding 任务上测试 rollout training。约束包括关键残基间距离、二硫键 Cβ–Cβ 几何、motif RMSD、整体 radius of gyration 和 clash penalty。与纯训练期 penalty、sampling guidance 和 rejection sampling 比较成功率、结构多样性、ProteinMPNN designability 与计算成本。

## 5. A Continuous-Time Reinforcement Learning Framework for Fine-Tuning Discrete Diffusion Models

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14522" target="_blank" rel="noopener">2607.14522</a>、作者：Zikun Zhang, Jiayuan Sheng, David D. Yao, Wenpin Tang、日期：2026-07-16</div>

**技术总结**：论文以 controlled continuous-time Markov chain 形式化离散状态空间中的连续时间强化学习，并推导连续时间 PPO 和 GRPO。应用到 score-based discrete diffusion 后，该框架允许在去噪轨迹的多个中间阶段加入 reward 或 advantage，而不是只依赖最终序列的 terminal reward；对 masked diffusion，还可在 vocabulary simplex 上得到可解析的 probability ratio，并利用 trajectory subsampling 降低计算成本。论文当前实验集中在数学和代码生成，而非生物序列。

**为什么与你相关**：蛋白序列是离散 token，甜味蛋白生成通常有多阶段目标：早期需要保持家族/结构先验，中期需要满足 motif、Cys pattern 和理化性质，最终再评估结构置信度、受体界面和表达风险。连续时间 RL 允许把这些信号分布到生成轨迹中，而不是只在终点用一个混合 reward。

**强项**：支持不可微 reward；可以使用中间奖励；理论上比 terminal-only GRPO 提供更密集的优化信号；适合 masked protein diffusion 或离散 sequence diffusion。

**限制**：尚未在蛋白上验证；中间状态通常是部分掩码序列，其结构性质很难可靠评价；多阶段 proxy reward 可能导致 reward hacking；计算成本和训练稳定性仍需实测。

**具体后续实验**：在短肽或小型甜味蛋白家族上做 proof-of-concept：早期 reward 约束长度与氨基酸组成，中期 reward 约束 Cys pattern、净电荷和家族 embedding，终点 reward 使用 ESMFold/Boltz confidence、聚集风险和结构 novelty。与 terminal-only GRPO 和监督微调比较有效候选率、多样性和 reward hacking 程度。

## 本轮小结

**本轮结论**：最值得立即阅读的是 LATTICE 和 scVision 。前者最直接对应你的 RNA–ATAC–motif–ChromBPNet 联合分析，后者可能改善稀有 RAG cell-state 的 representation。 蛋白方向今天没有新的甜味蛋白或专门蛋白生成稿；更值得关注的是两项可迁移方法： rollout-based constrained diffusion 用于结构约束， continuous-time RL 用于离散蛋白序列的多阶段 reward 优化。 7月19日周日 8:18 ChatGPT 说：
