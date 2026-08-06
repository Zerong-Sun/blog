---
title: "arXiv 论文日报 · 2026-07-05"
date: "2026-07-05"
category: "academic"
series: "arxiv-daily"
tags:
  - "single-cell"
  - "genomics"
description: "最新可用批次是 q-bio 2026-07-03；周末通常没有新 listing，所以这次主要选 7 月 1–3 日提交/更新的论文。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

最新可用批次是 q-bio 2026-07-03；周末通常没有新 listing，所以这次主要选 7 月 1–3 日提交/更新的论文。

## 1. scMTNI: Leveraging cellular trajectory and context to infer dynamic GRNs from single-cell multi-omics data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01508" target="_blank" rel="noopener">2607.01508</a>、作者：Suvojit Hazra, Chandrani Kumari, Sushmita Roy、日期：2026-07-01</div>

**技术总结**：scMTNI 是 single-cell multi-omics GRN inference 框架，用 scRNA-seq + scATAC-seq，结合 cellular trajectory、cell context 和 multi-task learning，推断 cell-type-specific regulatory networks，并分析网络随发育或疾病进程的动态变化。论文示例用 reprogramming multi-modal dataset 识别 fate transition regulators。

**为什么与你相关**：这篇最贴你的 Acomys/Mus RAG neuron 项目。你已有 RNA、ATAC、dpi、neuron subtype、motif、nearest/link gene 和 ChromBPNet perturbation；scMTNI 可用于比较 Mus 与 Acomys injury trajectory 中 ATF3/SOX11/KLF6/Jun/Stat3 的调控网络是否重排。

**强项**：直接支持 multiome；关注动态 GRN；比单纯 motif enrichment 更接近机制。

**限制**：是 protocol/book chapter 型论文；不是 spinal cord injury 数据；trajectory 质量会强烈影响结果。

**具体后续实验**：在 Mus/Acomys neuron 中构建 injury pseudotime，分别对 all-neuron 和 RAG-only cells 跑 scMTNI，比较 Acomys 28dpi 是否保留 Sox11/Klf6/Sprr1a-linked regulatory module。

## 2. MERLIN-SUITE: Probabilistic modular GRN inference from multi-omics data integrating regulatory priors and transcription factor activity

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01791" target="_blank" rel="noopener">2607.01791</a>、作者：Suvojit Hazra, Marina Kotvanova, Kirstan Gimse, Sushmita Roy、日期：2026-07-02</div>

**技术总结**：MERLIN-SUITE 是 modular GRN inference 工具集，能整合 expression、motif、ChIP、perturbation 等 regulatory priors，并通过 MERLIN-P-TFA 估计 latent transcription factor activity，解决 TF mRNA 不等于 TF 活性的问题。

**为什么与你相关**：你现在最需要的就是把 ATF3/SOX11 motif、ChromBPNet attribution、scramble Δlogcount、RNA module score 整合成 TF activity，而不是只看 TF 表达量。

**强项**：能显式整合 motif/ChIP/perturbation prior；处理 TF activity；适合做 enhancer–TF–gene module。

**限制**：仍是推断网络，不是因果验证；Acomys 注释和 ortholog map 噪音会影响结果。

**具体后续实验**：做一个小型 RAG-MERLIN ：targets 限定 RAG genes、injury genes、linked nearest genes；priors 来自 ATF3/SOX11/KLF6 motif、ChromBPNet Δlogcount、promoter/proximal distance，比较 Mus 3dpi、Mus 7dpi、Aco 28dpi 的 TF activity。

## 3. GlycoMAC: A Multiscale Metabolic-Glycosylation Framework for Predicting Glycosylation Across Conditions in Mammalian Cell Cultures

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01725" target="_blank" rel="noopener">2607.01725</a>、作者：Yuming Zeng, Sarah W. Harcum, Jinxiang Pei, Wei Xie、日期：2026-07-02</div>

**技术总结**：GlycoMAC 是 CHO cell culture 中 antibody productivity 和 glycosylation quality 的多尺度 mechanistic model。它把单细胞代谢状态、群体异质性、oxygen uptake、Golgi pH、nucleotide sugar availability、manganese cofactors 和 glycan processing 连接起来，用于预测 glycosylation CQA。

**为什么与你相关**：你关注 sweet proteins/glycoproteins。糖基化不是单纯序列问题，而是宿主、培养条件和 Golgi 代谢共同决定。若你后续做甜味糖蛋白或 fusion glycoprotein，这篇能补 BDA 平台的表达工艺层。

**强项**：把代谢、培养条件、糖基化质量连起来；对 CHO/HEK 表达路线有参考价值。

**限制**：对象是 IgG1/CHO，不是甜味糖蛋白；不能直接从序列预测甜味或糖基化功能。

**具体后续实验**：给每个 glycoprotein 候选加一张 CQA 表：N/O-glycosylation sites、宿主、目标 glycan type、表达系统、稳定性、是否需要 CHO 工艺建模；先筛掉不值得复杂糖基化生产的候选。

## 4. SF-Cluster: Frustration-Guided MSA Subsampling for Alternative Protein Conformation Recovery

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00180" target="_blank" rel="noopener">2607.00180</a>、作者：Hanqun Cao, Zijun Gao, Chunbin Gu, Ge Liu, Pheng Ann Heng, Pranam Chatterjee、日期：2026-06-30</div>

**技术总结**：SF-Cluster 用 predicted local energetic frustration pattern 来做 MSA subsampling，使 AlphaFold 类结构预测器更容易恢复 alternative conformations。它在 48 个 fold-switching、allosteric、oligomerization-coupled 和 IDR 系统上优于 AF-Cluster，allosteric systems 提升最大。

**为什么与你相关**：BDA 蛋白设计横评不能只看单一 pLDDT 静态结构。甜味蛋白、糖蛋白、受体结合蛋白的功能可能依赖 loop flexibility、表面电荷 patch 和结合前后构象变化。

**强项**：直接补 AlphaFold/ESMFold 单构象偏置；可作为结构评估后处理；对 conformational ensemble 有实际价值。

**限制**：需要足够 MSA 深度；对 de novo 设计蛋白或小家族甜味蛋白可能受限。

**具体后续实验**：对 thaumatin-like、brazzein-like、monellin-like family 建 MSA，比较 AF-Cluster 与 SF-Cluster 的 conformational ensemble，并把构象差异映射到表面电荷、二硫键附近柔性和 T1R2/T1R3 docking interface。

## 5. Enerzyme: A Framework for Efficient Training of Reactive Neural Network Potentials for Enzyme Catalysis with Application to Methyltransferases

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01362" target="_blank" rel="noopener">2607.01362</a>、作者：Weiliang Luo, Heather J. Kulik、日期：2026-07-01</div>

**技术总结**：Enerzyme 是用于 enzyme catalysis 机理研究的 reactive neural network potential 框架，面向 QM cluster models。它自动构建 QM cluster、生成 reactive datasets，并加入 electrostatics-aware NNP architecture；在 SAM-dependent methyltransferases 上，少于 1000 个 system-specific datapoints 就能近似复现 reaction energetics 和 transition-state structures。

**为什么与你相关**：它不是甜味蛋白论文，但对你“AI 蛋白设计 + 工业酶/功能蛋白设计”方向有方法价值。若 BDA 平台以后扩展到 enzyme design，不能只看 fold，还要能评估反应路径和过渡态几何。

**强项**：把 QM/DFT 与 NNP 自动化连接；关注 charge transfer、polarization 和 reaction pathway；适合 enzyme design 后端验证。

**限制**：目前是 methyltransferase/QM cluster 场景；不适合直接评估非催化甜味蛋白；计算和数据准备成本仍高。

**具体后续实验**：把它作为 BDA 的 enzyme-design 高级验证层：先由生成模型设计 scaffold，再对 catalytic-site candidates 做 QM-cluster/NNP reaction scan，筛掉结构好但反应能垒不合理的候选。 总体判断：今天最值得优先看 scMTNI 和 MERLIN-SUITE ，它们直接服务你的 RAG neuron multiome/GRN 项目。蛋白方向最实用的是 GlycoMAC 和 SF-Cluster ，分别补 glycoprotein expression/CQA 和 conformational ensemble 评估。 7月6日周一 8:11 ChatGPT 说：
