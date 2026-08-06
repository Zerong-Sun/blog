---
title: "arXiv 论文日报 · 2026-07-06"
date: "2026-07-06"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "ai-methods"
description: "最新可用批次仍是 q-bio 2026-07-03；。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

最新可用批次仍是 q-bio 2026-07-03；截至 2026-07-06 早上，arXiv 尚未出现更新的 q-bio Monday listing，所以这次优先选 7 月 1–3 日提交/更新、且最贴合你方向的论文。

## 1. scMTNI: Leveraging cellular trajectory and context to infer dynamic GRNs from single-cell multi-omics data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01508" target="_blank" rel="noopener">2607.01508</a>、作者：Suvojit Hazra, Chandrani Kumari, Sushmita Roy、日期：2026-07-01</div>

**技术总结**：scMTNI 是 single-cell multi-omics GRN inference 框架，整合 scRNA-seq、scATAC-seq、cellular trajectory、cell context 和 multi-task learning，用于推断 cell-type-specific regulatory networks，并分析这些网络在发育或疾病进程中的动态变化。作者强调现有工具对 cell-type-specific GRN 和动态 GRN 支持不足，因此 scMTNI 以多任务学习方式同时学习不同细胞状态下的调控网络，并在 cellular reprogramming multi-modal dataset 中识别 fate-transition regulators。

**为什么与你相关**：这是今天最贴你 RAG neuron 项目的论文。你已有 Mus/Acomys、dpi、neuron subtype、RNA/ATAC、motif、nearest/link gene、ChromBPNet perturbation；scMTNI 可以直接用于比较 ATF3/SOX11/KLF6/Jun/Stat3 在不同物种和损伤时间点中的 target module 是否发生动态重排。

**强项**：直接支持 multiome；关注 trajectory-aware GRN；比单纯 motif enrichment 或 RNA module score 更接近 enhancer–TF–gene 机制层。

**限制**：这是 Methods in Molecular Biology 风格的 protocol/book chapter，不一定提供强 benchmark；示例不是 spinal cord injury；trajectory 构建错误会直接污染 GRN。

**具体后续实验**：构建 Mus/Acomys injury pseudotime，在 all neurons 和 RAG-only 两套对象上分别跑 scMTNI；重点比较 Acomys 28dpi 是否保留 Sox11/Klf6/Sprr1a-linked module，而 Mus 是否在 7–28dpi 衰减。

## 2. MERLIN-SUITE: Probabilistic modular GRN inference from multi-omics data integrating regulatory priors and transcription factor activity

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01791" target="_blank" rel="noopener">2607.01791</a>、作者：Suvojit Hazra, Marina Kotvanova, Kirstan Gimse, Sushmita Roy、日期：2026-07-02</div>

**技术总结**：MERLIN-SUITE 是基于 MERLIN 的 modular GRN inference 工具集，重点整合 expression、motif、ChIP、perturbation 等 regulatory priors，并通过 MERLIN-P-TFA 估计 latent transcription factor activity。它的关键价值是承认 TF mRNA abundance 不等于 TF activity，因此用 regularized TFA estimation 把表达、先验和 activity-aware modeling 组合起来，在 bulk 和 single-cell 数据中重建更接近实验调控关系的 GRN。

**为什么与你相关**：你现在最需要解决的是“ATF3/SOX11 composite motif 是否真的对应调控活性”，而不是只数 FIMO hits。MERLIN-P-TFA 可以把 FIMO motif、ChromBPNet attribution、scramble Δlogcount、nearest/link gene 和 RNA expression 作为 prior / activity evidence 整合起来。

**强项**：显式处理 TF activity ≠ TF mRNA；支持 motif/ChIP/perturbation prior；适合把你已有的 motif 和 ChromBPNet 结果转成 modular TF–enhancer–gene hypothesis。

**限制**：仍是推断网络，不能替代 enhancer perturbation 或 TF overexpression；Acomys 注释、ortholog map、peak-gene link 的噪音会影响结果。

**具体后续实验**：做一个小型 RAG-MERLIN ：targets 限定为 RAG genes、injury-response genes、linked nearest genes；priors 来自 ATF3/SOX11/KLF6 motif、ChromBPNet Δlogcount、promoter/proximal distance；比较 Mus 3dpi、Mus 7dpi、Acomys 28dpi 的 TF activity 排名。

## 3. GlycoMAC: A Multiscale Metabolic-Glycosylation Framework for Predicting Glycosylation Across Conditions in Mammalian Cell Cultures

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01725" target="_blank" rel="noopener">2607.01725</a>、作者：Yuming Zeng, Sarah W. Harcum, Jinxiang Pei, Wei Xie、日期：2026-07-02</div>

**技术总结**：GlycoMAC 是面向 CHO cell culture 的 multiscale metabolic–glycosylation mechanistic model，用于预测 antibody productivity 和 glycosylation critical quality attributes。它把单细胞代谢模型、群体异质性、oxygen uptake、ammonia-regulated Golgi pH、nucleotide sugar availability、manganese cofactors 和 glycan processing 连接起来，并在 CHO-K1 fed-batch VRC01 IgG1 数据中预测 ammonia stress 下 G0F 增加、galactosylation 降低等现象。

**为什么与你相关**：你关注 sweet proteins/glycoproteins。若后续从“甜味蛋白序列设计”走向“甜味糖蛋白或 fusion glycoprotein 生产”，糖基化质量不是只由序列决定，而是宿主、培养条件、Golgi 环境和 nucleotide sugar 共同决定。GlycoMAC 补的是 BDA 平台目前缺少的 biomanufacturing/CQA 层。

**强项**：把细胞代谢、培养过程和 glycan CQA 串起来；对 CHO/HEK 表达路线选择有实际参考价值；比单纯 NetNGlyc/位点预测更接近生产现实。

**限制**：对象是 IgG1/CHO，不是甜味糖蛋白；不能直接预测甜味、受体结合或功能；需要过程数据，不适合早期纯序列筛选。

**具体后续实验**：给 BDA 的 glycoprotein candidate 增加一张 CQA feasibility 表：N/O-glycosylation sites、宿主系统、目标 glycan、表达路线、是否允许 heterogeneity、预期纯化复杂度。只有通过序列/结构筛选的候选才进入 CHO/HEK 工艺建模。

## 4. Affinage: genome-scale mechanistic gene annotation from the published literature

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.02217" target="_blank" rel="noopener">2607.02217</a>、作者：Matteo Di Bernardo, Iain M. Cheeseman、日期：2026-07-02</div>

**技术总结**：Affinage 是一个 genome-scale LLM literature-mining pipeline，用 primary literature 为每个人类 protein-coding gene 生成可复用、结构化的 mechanistic annotation。它采用 biologist-designed reading pass，只抽取直接实验证据，再由 synthesis pass 基于这些 evidence 合成机制叙述；作者报告覆盖 19,293 个人类 protein-coding genes，并标记约 10% 仍缺乏机制性表征的 proteome。

**为什么与你相关**：你做 RAG neuron 和 injury-response TF 时，经常需要快速判断某个 gene 是否有 axon regeneration、stress response、chromatin remodeling、neuronal plasticity 证据。Affinage 这类结构化 gene-function annotation 可以成为你筛选 candidate RAG genes / TF targets 的文献证据层。

**强项**：从 primary literature 抽取机制证据；可复用、结构化；适合补 UniProt/GO 过旧或过粗的问题。

**限制**：目前主要是 human protein-coding genes；LLM pipeline 仍可能有 evidence selection bias；不能替代手工读关键论文，尤其是 Acomys/mouse injury-specific gene。

**具体后续实验**：把你的 RAG gene list、nearest/link genes、ChromBPNet high-impact genes 批量映射到 human ortholog；用 Affinage/类似 pipeline 拉取 mechanistic annotation，自动标记 axon regeneration、injury response、TF/cofactor、ECM、secreted factor、chromatin regulator 等类别，作为 candidate prioritization feature。

## 5. Enerzyme: A Framework for Efficient Training of Reactive Neural Network Potentials for Enzyme Catalysis with Application to Methyltransferases

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01362" target="_blank" rel="noopener">2607.01362</a>、作者：Weiliang Luo, Heather J. Kulik、日期：2026-07-01</div>

**技术总结**：Enerzyme 是用于 enzyme catalysis 的 reactive neural network potential 训练框架，面向 QM cluster models。它包括自动 QM cluster construction、reactive dataset generation、electrostatics-aware NNP architecture 和 Enerzymette reaction-pathway exploration；在 SAM-dependent methyltransferases 上，少于 1000 个 system-specific datapoints 即可近似复现 reaction energetics 和 transition-state structures，并强调 charge supervision 和 dielectric screening 对稳定性与准确性很重要。

**为什么与你相关**：它不是甜味蛋白论文，但对你的 BDA 平台扩展到 enzyme design / industrial protein design 很有价值。生成模型能给 fold，不代表 catalytic pathway 合理；Enerzyme 代表的是“结构筛选之后的反应机制验证层”。

**强项**：把 QM/DFT、NNP、enzyme reaction scan 自动化连接；关注 charge transfer、polarization 和 transition state；适合作为高级 enzyme-design validation。

**限制**：当前示例是 methyltransferase/QM cluster，不适合直接评估非催化甜味蛋白；准备 QM cluster 和反应坐标仍有专业门槛。

**具体后续实验**：在 BDA 中把 enzyme candidates 分成两级：普通候选只做 fold/active-site geometry 筛选；高优先级候选进入 Enerzyme-like QM-cluster/NNP reaction scan，淘汰结构看似合理但反应能垒或电荷转移不合理的设计。 总体判断：今天最值得优先处理的是 scMTNI + MERLIN-SUITE ，它们可以直接推进你的 Mus/Acomys RAG neuron multiome/GRN 项目。蛋白方向这次没有新的甜味蛋白专稿； GlycoMAC 补 glycoprotein production/CQA， Enerzyme 补 enzyme-design validation， Affinage 则适合加入你的 gene-candidate 文献证据层。 7月7日周二 8:44 ChatGPT 说：
