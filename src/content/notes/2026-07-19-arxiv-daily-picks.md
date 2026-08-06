---
title: "arXiv 论文日报 · 2026-07-19"
date: "2026-07-19"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 19 日上午 ，arXiv 在周末没有发布新的 q-bio 批次；最新完整批次仍是 7 月 17 日，共 13 条 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 19 日上午 ，arXiv 在周末没有发布新的 q-bio 批次；最新完整批次仍是 7 月 17 日，共 13 条 。因此本轮优先选取 7 月 15–17 日新提交或修订的论文，并避免为了“新”而纳入明显偏离你研究方向的工作。最新批次仍没有直接针对 spinal cord injury、axon regeneration、RAG neurons、甜味蛋白或 ChromBPNet 的专门论文。

## 1. Screening of Biosecurity Features in Metagenomic Data with Evo 2 Probes

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14070" target="_blank" rel="noopener">2607.14070</a>、作者：Jeremy Guntoro, Alexander Dack, Dylan Danno, Michaela Jančovičová, Križan Jurinović, Vanessa Smilansky、日期：2026-07-15</div>

**技术总结**：论文冻结 Evo 2 genomic foundation model，不微调主模型，仅在第 26 层表示上训练线性 probe 和单头 attention probe，以测试功能信号能否被低成本读取。在 metagenomic 数据中，mean-pooling 线性 probe 对抗菌药物耐药区域的 region-level ROC-AUC 为 0.888，attention probe 提升到 0.977；细菌毒力信号较弱，但仍达到 0.833。模型对模拟短 reads 无需重训仍保持接近完整区域的排序能力。作者同时测试 sparse autoencoder，发现部分特征具有可解释性，但稳定性弱于监督 probe。

**为什么与你相关**：这是目前最直接可用于检验“DNA foundation model 是否值得加入 ChromBPNet 管线”的新论文。你无需先完整微调 Evo 2，就可以在 Mus/Acomys 的 2114 bp 序列上测试其表示是否包含 DAR、物种、ATF3–SOX11 motif、peak–gene linkage 或高 ChromBPNet effect 信号。

**强项**：计算和显存门槛低；能把 foundation model 价值拆解为“线性可读信号”和“需要非线性聚合的信号”；短序列鲁棒性测试较实用；适合作为正式微调前的可行性筛查。

**限制**：AMR 和毒力基因与神经 enhancer 的调控逻辑差异很大；高 AUC 可能来自物种组成、GC 含量或数据库偏差，而不是真正的 motif grammar；该工作源于 hackathon，外部验证和数据切分仍应谨慎审查。

**具体后续实验**：建立 Evo2-RAG-Probe ，冻结 Evo 2 后测试五个任务：DAR/non-DAR、Mus/Acomys、ATF3–SOX11 composite motif、linked/unlinked peak、motif-scramble 高/低 Δlogcount。比较 mean-pool probe、attention probe、k-mer baseline、one-hot CNN 和 ChromBPNet hidden representation；再用 attribution 检查模型信号是否真正集中在 ATF3/SOX11 motif 附近。

## 2. LATTICE: Graph Self-Supervised Learning for Multimodal Spatial Omics Integration

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14410" target="_blank" rel="noopener">2607.14410</a>、作者：Jagan Mohan Reddy Dwarampudi, Veena Kochat, Suresh Satpati, Kunal Rai, Tania Banerjee、日期：2026-07-15</div>

**技术总结**：LATTICE 是 spatial multi-omics 图自监督框架，将 Visium RNA、scMultiome RNA、scMultiome ATAC、spatial ATAC 和 spatial CUT&Tag 五类模态映射到统一 spot 表示。模型构建空间邻接图，使用 TransformerConv 编码器，同时优化 masked reconstruction、cross-modal alignment 和 spatial smoothness。在 11 个黑色素瘤样本、54,912 个 spots 上，加入 scMultiome RNA 显著提高与 Space Ranger cluster 的一致性；加入更多染色质模态后，空间连续性和 multimodal utility 提高，但与 RNA-derived labels 的一致性有时下降，说明模型可能捕获了转录状态之外的调控结构。

**为什么与你相关**：你的 RAG 项目目前包含 RNA、ATAC、motif、peak–gene links 和 ChromBPNet perturbation，但这些证据通常分开分析。LATTICE 提供了一个可以把“细胞/组织位置—表达—染色质—模型预测”联合编码的架构，尤其适合以后加入损伤中心距离、rostral/caudal 位置或空间 RNAscope 结果。

**强项**：真正同时整合转录组、染色质可及性和组蛋白状态；自监督目标适合有限标签；显式利用空间邻域；作者没有把与 RNA cluster 一致性下降简单解释为失败，而是指出额外调控模态可能引入新的结构。

**限制**：仅在一个私有 melanoma cohort 上测试；缺乏公开外部验证；spot-level 数据含混合细胞，与单神经元数据不同；spatial smoothness 可能抹平真实的局部 injury boundary；模型并不直接提供 enhancer→gene 因果关系。

**具体后续实验**：构建简化 RAG-LATTICE ：节点为神经元或组织位置，模态包括 RNA、ATAC gene activity、ATF3/SOX11/KLF6 motif accessibility、ChromBPNet WT logcount、motif-scramble Δlogcount 和距损伤中心距离。比较 Mus/Acomys 分开训练与联合训练，观察 Acomys 28 dpi 是沿共同 regeneration manifold 延伸，还是形成独立的染色质状态。

## 3. A vision foundation model for single-cell biology via spatial gene cartography

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14163" target="_blank" rel="noopener">2607.14163</a>、作者：Ridvan Yesiloglu, Sakib Mostafa, James Zou, Ash Alizadeh, Jiajun Wu, Lei Xing, Ehsan Adeli, Md Tauhidul Islam、日期：2026-07-15</div>

**技术总结**：scVision 将单细胞表达谱从 gene-token sequence 转换成二维图像。作者使用 optimal transport 在跨组织共享的二维布局中固定基因位置，使共表达基因彼此接近；每个细胞的表达量随后被渲染为连续图像，gene program 表现为局部纹理。模型在 7,200 万个人类细胞上进行 masked-image pretraining，并直接使用冻结的 ViT encoder。论文报告其在六个独立研究中获得较强的 zero-shot cell-type annotation、gene-program recovery 和数据整合结果；打乱基因空间布局会显著降低性能。

**为什么与你相关**：RAG state 本质上是 Atf3、Sox11、Klf6、Sprr1a、Gap43 等基因形成的协调程序，而不是单一 marker。scVision 的二维布局可能比 rank-based token model 或普通 PCA 更好地保留表达幅度和局部共表达结构，适合测试 Acomys 28 dpi 的稀有 injury-response state。

**强项**：预训练规模很大；保留表达量而非只保留基因排名；冻结 encoder 即可用于 zero-shot 表示；基因布局消融表明性能并非完全来自更大的神经网络。

**限制**：预训练语料是人类细胞，Acomys ortholog、物种特异基因和基因命名需要重新映射；RNA-only representation 不包含 enhancer 或 accessibility；强 cell-type annotation 不代表强 injury-state discrimination；固定布局可能偏向训练数据中常见的人类细胞程序。

**具体后续实验**：将 Mus 和 Acomys 映射到统一的一对一 ortholog gene space，比较 scVision embedding、Seurat PCA/WNN、scVI 和普通 autoencoder。在 RAG/non-RAG、dpi 预测和 Acomys 28 dpi few-shot classification 三项任务中，重点检查 scVision 是否保留 RAG module，而不是主要依赖 neuron subtype 或物种信息。

## 4. Training a force field for proteins and small molecules from scratch

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2603.16770" target="_blank" rel="noopener">2603.16770</a>、作者：Alexandre Blanco-González, Thea K. Schulze, Evianne Rovers, Joe G. Greener、日期：2026-03-17 首次提交； 2026-07-16 更新至 v2</div>

**技术总结**：论文提出 Garnet，一个从头学习经典分子力场参数的图神经网络。模型使用 continuous atom typing，为不同分子自动分配完整力场参数，并用量子化学、凝聚相实验和蛋白 NMR 数据训练，不依赖已有 AMBER、CHARMM 或 OpenFF 参数。作者报告其在小分子、折叠蛋白、蛋白复合物和无序蛋白上的整体表现与主流力场相近，在多个靶点的相对结合自由能预测上也获得类似结果，并指出 double-exponential potential 可以作为 Lennard–Jones potential 的灵活替代。

**为什么与你相关**：你的 BDA 平台已经覆盖结构预测、docking、pLDDT 和动力学 proxy，但候选进入较高成本验证后仍需要力场。Garnet 可作为 ML-derived classical force-field 分支，用于甜味蛋白、富二硫键小蛋白、蛋白–受体复合物和柔性设计体的动力学稳定性评估。

**强项**：同时处理蛋白和小分子；不从传统力场参数蒸馏；保持经典 MD 的速度和较清晰的能量项；模型公开；7 月 16 日刚更新，属于本轮最新的蛋白结构相关修订稿。

**限制**：“与主流力场接近”不等于在甜味蛋白或 T1R2/T1R3 体系上更好；糖链、糖基化、金属配位和特殊共价结构仍可能超出训练范围；富二硫键小蛋白的长时间稳定性需要专门 benchmark；自动参数化仍可能累积系统误差。

**具体后续实验**：选取 brazzein、monellin、thaumatin 和 10–20 个 AI 候选，分别用 Garnet 与 AMBER/CHARMM 做配对短程 MD。评价 backbone RMSD、关键 loop RMSF、二硫键邻域几何、疏水核心暴露、表面电荷 patch 和预测受体接触保持率；先检查候选排名一致性，再决定是否将 Garnet纳入 BDA 的标准中成本验证层。

## 5. A Differential Framework for Dynamic Programming in Biological Sequence Analysis

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.09872" target="_blank" rel="noopener">2607.09872</a>、作者：Kiyoshi Asai、日期：2026-07-10</div>

**技术总结**：这篇建立了统一的可微动态规划框架，将 HMM、affine-gap alignment、stochastic context-free grammar 和 RNA secondary-structure ensemble 表示为 sum–product dynamic program。作者把 backward/outside quantities 解释为 forward/inside variables 的 adjoint，并分析有限序列替换与分区函数导数之间的关系。对于 HMM、普通 SCFG 和 affine-gap alignment 中的单点替换，序列变化可由一阶导数精确恢复；多位点变化则与 mixed derivatives 有关。RNA nearest-neighbour 模型由于局部因素重叠，需要更复杂的 context-dependent recombination。

**为什么与你相关**：它不是新的 ChromBPNet 模型，但对 motif perturbation、跨物种序列比较和可微 sequence design 有基础价值。你的项目经常要比较原序列、motif scramble、单点突变和多位点 motif grammar 变化；该框架提供了一个严格区分“局部导数足够”与“必须完整重算”的数学视角。

**强项**：将多个经典生物序列算法统一到一个形式体系；明确说明何时 gradient 可以精确代表有限突变效应；附有数值验证代码；可用于设计更高效的 mutation scanning 或 differentiable sequence objective。

**限制**：主要是方法论论文，不直接处理深度神经网络、ATAC profile 或 enhancer activity；ChromBPNet 的非线性卷积结构不满足简单 multi-affine 条件；motif grammar 中的距离、方向和协同效应可能要求完整前向重算，不能仅靠一阶梯度近似。

**具体后续实验**：对你的 ATF3–SOX11 peaks 系统比较三种 perturbation effect：DeepLIFT/gradient approximation、单 motif 完整 scramble、双 motif 联合 scramble。分析哪些情况下单点或局部导数可以预测完整 Δlogcount，哪些情况下出现明显非加性误差；将误差定义为 enhancer grammar interaction score，用于挑选最值得实验验证的复合 motif peaks。

## 本轮小结

**本轮结论**：本轮最值得立即推进的是 Evo 2 Probes ：它可以用最低成本回答 DNA foundation model 是否值得进入你的 ChromBPNet/跨物种 sequence benchmark。 RAG/multiome 方向优先看 LATTICE 和 scVision ；蛋白方向最实际的是刚更新的 Garnet 。由于周末没有新批次，本轮没有出现比 7 月 15–17 日论文更新的直接 SCI、甜味蛋白或 enhancer-grammar 专稿。 7月21日周二 8:39 ChatGPT 说：
