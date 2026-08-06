---
title: "arXiv 论文日报 · 2026-06-26"
date: "2026-06-26"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "以下按“对你当前 BDA/蛋白设计平台 + RAG/ATAC 项目的实用相关性”排序。今天最新 q-bio new/replacement 列表是 2026-06-25。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

以下按“对你当前 BDA/蛋白设计平台 + RAG/ATAC 项目的实用相关性”排序。今天最新 q-bio new/replacement 列表是 2026-06-25。

## 1. Stable-Shift: Biologically Structured Prediction of Transcriptional Responses to Unseen Gene Perturbations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.24940" target="_blank" rel="noopener">2606.24940</a>、作者：Sajib Acharjee Dip, Liqing Zhang、日期：2026-06-25</div>

**技术总结**：这篇做的是 single-cell perturbation response prediction，目标是预测训练中没见过的基因扰动。方法先把单细胞表达聚合成 perturbation-level expression shifts，再学习低秩 response basis；对 unseen gene，用 STRING、GO、网络结构、control-cell expression statistics 等生物上下文，通过 graph convolution 预测它在 latent response basis 中的坐标。K562 Perturb-seq 上 cosine similarity 0.592，高于 GEARS 的 0.569。

**为什么与你相关**：你现在关心 ATF3/SOX11/KLF6 等 injury TF 的下游效应，这类方法可以直接迁移成“预测某个 TF/候选 RAG gene 扰动后，神经元 injury-state transcriptome 会怎么变”。

**强项**：比纯表达模型更生物结构化；适合 unseen-gene extrapolation；和你的 RAG gene perturbation 设计高度贴合。

**限制**：目前主要 benchmark 是 K562，不是神经元；graph neighborhood 稀疏时会受影响；不能替代真实 Perturb-seq。

**具体后续实验**：用公开 neuronal Perturb-seq 或自己 scRNA/multiome 的 injury signature，构造 Atf3/Sox11/Klf6/Sprr1a/Bdnf knockdown/overexpression 的 in silico ranking，优先挑 predicted regeneration-score 提升最大的组合做验证。

## 2. Privacy-preserving federated tensor decomposition of single-cell immune data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.24938" target="_blank" rel="noopener">2606.24938</a>、作者：Axel Faes, Stephanie M. van den Berg, Maryam Amir Haeri、日期：2026-06-25</div>

**技术总结**：这篇把 donor × cell-type × gene 的 single-cell 数据做 tensor decomposition，用来恢复跨细胞类型的 multicellular programs。核心是 federated estimator：每个 site 只计算本地 program subspace，再由 coordinator 用 stacked SVD 合并；作者强调它在 global-mean centering 下可近似等价于 centralized decomposition，并在 SLE、COVID-19、ILD 数据中恢复疾病相关 program。

**为什么与你相关**：你现在有 Acomys/mouse、不同 dpi、不同 neuron subtype 的单细胞数据。虽然论文是 immune atlas，但“donor × cell type × gene program”非常适合改造成“species × timepoint × neuron subtype × RAG program”。

**强项**：适合跨队列、跨物种、跨样本整合；比单纯 cluster marker 更能抓 coordinated program；对你解释“RAG neuron 是否是跨细胞类型 injury program”有用。

**限制**：不是神经系统论文；依赖足够多 donor/sample；tensor program 的生物解释需要后续 marker 和通路注释。

**具体后续实验**：把你的 Mus/Acomys neuron 数据整理成 pseudo-bulk tensor：species × dpi × neuron subtype × gene，测试是否能分解出一个 Acomys-28dpi 持续增强的 RAG/injury program。

## 3. Two Stages of Folding: Convergent Mechanisms in AI Protein Folding Trunks

<div class="paper-meta">作者：Kevin Lu, Jannik Brinkmann, Stefan Huber, Aaron Mueller, Yonatan Belinkov, David Bau, Chris Wendler、日期：listed as 2026-06-25 replacement; arXiv:2602.06020</div>

**技术总结**：作者对 ESMFold、OpenFold、Boltz-1 的 folding trunk 做 causal intervention，提出不同结构预测模型内部都出现两阶段机制：早期 block 把 charge 等序列化学特征传播到 pairwise representation；后期 block 累积 distance/contact 等空间特征。作者还做了 representation steering，显示操纵 charge/distance feature 会导致可预测结构变化。

**为什么与你相关**：你做 AI 蛋白设计横评时，不能只看模型输出序列，还要理解结构预测模型的偏差。这篇可以帮助你设计 BDA 平台中的“结构模型解释/一致性评估”模块。

**强项**：不是单纯 benchmark，而是机制解释；跨 ESMFold/OpenFold/Boltz-1 比较，有助于判断不同 folding oracle 是否学到相似表征。

**限制**：偏 interpretability；不直接给新蛋白生成模型；对甜味蛋白功能预测仍需 receptor-binding 或实验验证。

**具体后续实验**：把 monellin/brazzein/mabinlin/thaumatin 及 AI-generated sweet protein 候选输入 ESMFold/Boltz-1，比较早期 charge feature 与后期 contact feature 是否能解释甜味蛋白关键表面电荷/二硫键稳定性。

## 4. OmegAMP: Targeted AMP Discovery via Biologically Informed Generation

<div class="paper-meta">作者：Diogo Soares, Leon Hetzel, Paulina Szymczak, Marcelo Der Torossian Torres, Johanna Sommer, Cesar de la Fuente-Nunez, Fabian Theis, Stephan Günnemann, Ewa Szczurek、日期：listed as 2026-06-25 replacement; arXiv:2504.17247</div>

**技术总结**：OmegAMP 是一个可控 antimicrobial peptide generation 框架，使用 diffusion-based generative model，并加入理化性质和 activity profile 条件控制；还用 synthetic data augmentation 训练 AMP classifier 过滤假阳性。作者报告 25 个实验候选中 24 个有 antimicrobial activity。

**为什么与你相关**：虽然它不是甜味蛋白，但它的“生成 → 理化性质控制 → classifier filtering → wet-lab hit-rate”流程，非常适合你做甜味蛋白/glycoprotein 的 BDA 横评 pipeline。

**强项**：强调可控生成和实验命中率；理化性质条件控制适合迁移到 pI、charge、solubility、stability、disulfide pattern 等甜味蛋白指标。

**限制**：AMP 通常短肽，和折叠型甜味蛋白差别大；activity classifier 不能直接迁移到甜味受体结合。

**具体后续实验**：仿照 OmegAMP 做 SweetProtein-Gen pipeline：生成候选后用 sweet protein family similarity、pI/charge、cysteine pattern、AlphaFold/ESMFold pLDDT、T1R2/T1R3 docking score 做多级过滤。

## 5. Emyx: Fast and efficient all-atom protein generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.19377" target="_blank" rel="noopener">2606.19377</a>、作者：Nicholas J. Williams, Ward Haddadin, Matteo P. Ferla, Constantin Schneider, Nicholas B. Woodall, Ruby Sedgwick, Christian D. Madsen, Andrew L. Hopkins, Edward O. Pyzer-Knapp、日期：2026-06-12</div>

**技术总结**：Emyx 是 140M 参数 conditional flow matching all-atom protein generator，面向 enzyme design 中“scaffold catalytic residues and ligands”的问题。它用轻量条件表示和 sparse connectivity 替代更重的结构预测式 embedding stack，并把 flow matching interpolant 重参数化到 EDM noise-level framework。作者称其在 AME enzyme design benchmark 上超过 Proteína-Complexa 和 RFdiffusion3，同时训练成本约 682 GPU-hours。

**为什么与你相关**：这是你 BDA 平台应该纳入横评的一类模型：不是 text-to-sequence，而是 all-atom/geometry-conditioned generation。对“甜味蛋白活性表面、二硫键、受体结合界面 scaffold”很有参考价值。

**强项**：小模型、快、all-atom、强调几何约束；很适合平台部署和批量横评。

**限制**：主要 benchmark 是 enzyme catalytic geometry，不是味觉受体结合；需要清楚定义 geometric constraints，否则不能直接生成“甜味”。

**具体后续实验**：把 brazzein/monellin 的关键表面残基或受体结合 interface 当作 sparse geometric constraint，测试 Emyx/RFdiffusion/ProteinMPNN 是否能生成保留甜味相关表面的 scaffold。 总体判断：今天最值得你马上看的不是单一“甜味蛋白”论文，而是 Stable-Shift、OmegAMP、Emyx 这三类方法，分别对应你后续平台的三个模块：扰动预测、可控生成过滤、结构条件生成。 6月27日周六 8:46 ChatGPT 说：
