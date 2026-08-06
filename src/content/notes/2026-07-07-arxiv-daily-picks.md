---
title: "arXiv 论文日报 · 2026-07-07"
date: "2026-07-07"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "ai-methods"
description: "截至今天检索，arXiv q-bio 最新 new listing 仍是 2026-07-03；下面选的是最近几天内最贴合你方向的 5 篇。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至今天检索，arXiv q-bio 最新 new listing 仍是 2026-07-03；下面选的是最近几天内最贴合你方向的 5 篇。

## 1. scMTNI: Leveraging cellular trajectory and context to infer dynamic GRNs from single-cell multi-omics data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01508" target="_blank" rel="noopener">2607.01508</a>、作者：Suvojit Hazra, Chandrani Kumari, Sushmita Roy、日期：2026-07-03 listing / arXiv:2607.01508</div>

**技术总结**：scMTNI 用 scRNA-seq + scATAC-seq，结合 cellular trajectory、cell context 和 multi-task learning，推断 cell-type-specific GRN，并分析 GRN 在发育或疾病进程中的动态变化。作者强调现有工具对动态、细胞类型特异 GRN 支持不足，因此用 single-cell multi-modal 数据识别 fate-transition regulators。

**为什么与你相关**：这篇最贴你的 Mus/Acomys RAG neuron 项目。你已有 RNA、ATAC、dpi、neuron subtype、motif、nearest/link gene 和 ChromBPNet perturbation；scMTNI 可直接用于比较 ATF3/SOX11/KLF6/Jun/Stat3 的调控网络是否在 Acomys 28dpi 持续存在。

**强项**：直接支持 multiome；关注 trajectory-aware GRN；比单纯 motif enrichment 更接近机制。

**限制**：是 protocol/book chapter 型论文；示例不是 spinal cord injury；trajectory 构建错误会污染网络。

**具体后续实验**：构建 Mus/Acomys injury pseudotime，在 all-neuron 和 RAG-only 两套数据上分别跑 scMTNI，比较 Acomys 28dpi 是否保留 Sox11/Klf6/Sprr1a-linked module。

## 2. MERLIN-SUITE: Probabilistic modular GRN inference from multi-omics data integrating regulatory priors and transcription factor activity

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01791" target="_blank" rel="noopener">2607.01791</a>、作者：Suvojit Hazra, Marina Kotvanova, Kirstan Gimse, Sushmita Roy、日期：2026-07-03 listing / arXiv:2607.01791</div>

**技术总结**：MERLIN-SUITE 是 modular GRN inference 工具集，整合 expression、motif、ChIP、perturbation 等 regulatory priors，并通过 MERLIN-P-TFA 估计 latent TF activity。核心价值是处理 “TF mRNA ≠ TF activity” 的问题。

**为什么与你相关**：你现在的问题不是只数 ATF3/SOX11 composite motif，而是判断这些 motif 是否真的有调控活性。MERLIN-P-TFA 可以把 FIMO、ChromBPNet attribution、scramble Δlogcount、nearest/link gene 和 RNA expression 组合起来。

**强项**：能整合 motif/ChIP/perturbation prior；显式建模 TF activity；适合做 enhancer–TF–gene module。

**限制**：仍是推断网络，不是因果验证；Acomys 注释和 ortholog map 噪音会影响结果。

**具体后续实验**：做 RAG-MERLIN ：targets 限定 RAG genes、injury genes、linked nearest genes；priors 来自 ATF3/SOX11/KLF6 motif、ChromBPNet Δlogcount、promoter/proximal distance；比较 Mus 3dpi、Mus 7dpi、Aco 28dpi 的 TF activity 排名。

## 3. SF-Cluster: Frustration-Guided MSA Subsampling for Alternative Protein Conformation Recovery

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00180" target="_blank" rel="noopener">2607.00180</a>、作者：Hanqun Cao, Zijun Gao, Chunbin Gu, Ge Liu, Pheng Ann Heng, Pranam Chatterjee、日期：2026-07-02 listing / arXiv:2607.00180</div>

**技术总结**：SF-Cluster 用 predicted local energetic frustration pattern 指导 MSA subsampling，使 AlphaFold 类结构预测器更容易恢复 alternative conformations。它在 fold-switching、allosteric、oligomerization-coupled 和 IDR 系统上优于 AF-Cluster，尤其提升 allosteric systems。

**为什么与你相关**：BDA 蛋白设计横评不能只看一个静态 pLDDT。甜味蛋白、糖蛋白和受体结合蛋白的功能可能依赖 loop flexibility、表面电荷 patch 和结合前后构象变化。

**强项**：补 AlphaFold/ESMFold 单构象偏置；可作为结构评估后处理；对 conformational ensemble 有实际价值。

**限制**：需要足够 MSA 深度；对 de novo 蛋白或小家族甜味蛋白可能受限。

**具体后续实验**：对 thaumatin-like、brazzein-like、monellin-like family 建 MSA，比较 AF-Cluster 与 SF-Cluster 的构象集合，并把差异映射到表面电荷、二硫键附近柔性和 T1R2/T1R3 docking interface。

## 4. GlycoMAC: A Multiscale Metabolic-Glycosylation Framework for Predicting Glycosylation Across Conditions in Mammalian Cell Cultures

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01725" target="_blank" rel="noopener">2607.01725</a>、作者：Yuming Zeng, Sarah W. Harcum, Jinxiang Pei, Wei Xie、日期：2026-07-03 listing / arXiv:2607.01725</div>

**技术总结**：GlycoMAC 是 CHO cell culture 中 antibody productivity 和 glycosylation CQA 的多尺度 mechanistic model。它把单细胞代谢状态、群体异质性、oxygen uptake、Golgi pH、nucleotide sugar availability、manganese cofactors 和 glycan processing 连接起来，用于预测不同培养条件下的 glycosylation quality。

**为什么与你相关**：如果你从甜味蛋白走向甜味糖蛋白或 fusion glycoprotein，糖基化质量不是序列单独决定的，而是宿主和培养工艺共同决定的。它可补 BDA 的 biomanufacturing/CQA 层。

**强项**：把代谢、培养条件和 glycan CQA 连起来；对 CHO/HEK 表达路线有参考价值。

**限制**：对象是 IgG1/CHO，不是甜味糖蛋白；不能直接预测甜味或受体结合。

**具体后续实验**：给每个 glycoprotein candidate 加 CQA feasibility 表：N/O-glycosylation sites、宿主、目标 glycan type、表达路线、是否允许 heterogeneity、纯化复杂度；只让高优先级候选进入 CHO/HEK 工艺建模。

## 5. Affinage: genome-scale mechanistic gene annotation from the published literature

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.02217" target="_blank" rel="noopener">2607.02217</a>、作者：Matteo Di Bernardo, Iain M. Cheeseman、日期：2026-07-03 listing / arXiv:2607.02217</div>

**技术总结**：Affinage 是 genome-scale LLM literature-mining pipeline，从 primary literature 为 19,293 个人类 protein-coding genes 生成结构化 mechanistic annotation。它先抽取直接实验证据，再基于 evidence 合成机制性注释，并标记仍缺少机制表征的 proteome 部分。

**为什么与你相关**：你筛 RAG genes、nearest/link genes、ChromBPNet high-impact genes 时，需要快速判断某个基因是否已有 axon regeneration、injury response、chromatin regulator、secreted factor 等机制证据。Affinage 可作为 candidate prioritization 的文献证据层。

**强项**：结构化、可扩展、基于 primary literature；适合批量 gene-function annotation。

**限制**：主要是 human genes；LLM pipeline 仍可能有 evidence selection bias；不能替代手工读关键论文。

**具体后续实验**：把你的 RAG gene list、motif-linked genes、ChromBPNet high-impact genes 映射到 human ortholog，批量标注 axon regeneration、injury response、TF/cofactor、ECM、secreted factor、chromatin regulator 类别，作为候选排序特征。 总体判断：今天最值得优先看 scMTNI + MERLIN-SUITE ，它们直接服务你的 RAG/multiome/GRN 主线。蛋白方向优先看 SF-Cluster 和 GlycoMAC ，分别补结构构象 ensemble 和 glycoprotein production/CQA。 7月8日周三 8:44 ChatGPT 说：
