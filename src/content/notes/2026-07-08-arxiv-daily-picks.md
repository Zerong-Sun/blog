---
title: "arXiv 论文日报 · 2026-07-08"
date: "2026-07-08"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "ai-methods"
description: "最新批次是 2026-07-07 q-bio new listing，共 66 条；。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

最新批次是 2026-07-07 q-bio new listing，共 66 条；我筛选了其中与 BDA 蛋白设计平台、甜味蛋白/糖蛋白、结构生成、single-cell perturbation、multi-omics causal/GRN 最相关的 5 篇。

## 1. Rethinking Benchmarks and Models for Enzyme Specificity Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.05084" target="_blank" rel="noopener">2607.05084</a>、作者：Elizabeth H. Mahood, Natália Komorníková, Tomáš Pluskal, Pranam Chatterjee、日期：2026-07-06</div>

**技术总结**：这篇重新审视 enzyme–substrate / enzyme–reaction prediction 的 benchmark 是否真正贴近 discovery 场景。作者发现，若任务要求在多个相似候选中找出真正 compatible enzyme/substrate，部分现有模型接近随机；他们进一步构建了目前最大的 CYP reaction dataset，包含 2,922 reactions、768 enzymes，并发现很多模型甚至不能稳定超过 BLAST baseline。最后，他们把 Boltz 的 residue–ligand pair embeddings 用作 supervised classifier，表现优于 BLAST。

**为什么与你相关**：这篇对你的 BDA 平台很关键。它说明“模型在普通 benchmark 上好”不等于“能在真实设计/筛选场景里选出正确候选”。你的甜味蛋白、蛋白药物、酶设计平台都需要这种 discovery-relevant ranking benchmark。

**强项**：问题定义非常实际；直接挑战虚高 benchmark；强调 interaction-aware representation，而不是只看序列相似性。

**限制**：对象是酶 specificity，不是甜味蛋白；CYP 场景和小型甜味蛋白/受体结合蛋白差异较大。

**具体后续实验**：给 BDA 加一个“hard negative ranking”层：对每个天然甜味蛋白或功能蛋白，构造相似但不应通过的 negative candidates，比较 ESM embedding、Boltz pair embedding、docking score、BLAST/similarity baseline 谁能真正把 positive 排到前面。

## 2. Spectral Diffusion for Protein Dynamics

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.04134" target="_blank" rel="noopener">2607.04134</a>、作者：Hew Phipps, Matteo Cagiada, Santiago D. Villalba, Charlotte M. Deane、日期：2026-07-05</div>

**技术总结**：这篇提出 DynaMode，用 spectral-domain diffusion 预测蛋白 dynamics。核心思路是用 Fourier transform 作为物理归纳偏置，把慢构象模式和快原子抖动分开；低频部分直接编码 residue-level flexibility。模型在 mdCATH 上训练，并在 held-out set 上达到 RMSF Pearson r = 0.844。

**为什么与你相关**：甜味蛋白设计不能只看静态 pLDDT。brazzein、monellin、thaumatin-like proteins 和 glycoprotein 候选的 loop flexibility、二硫键邻域、受体结合界面动态都可能影响活性、稳定性和表达。

**强项**：比显式 MD 更轻；比静态结构预测多出 dynamics/flexibility 层；很适合放入 BDA 的 structure-quality scoring。

**限制**：动态预测仍是近似；RMSF 高相关不等于能预测甜味或受体结合；对 de novo scaffold 的外推需要验证。

**具体后续实验**：把天然甜味蛋白和 AI 生成候选统一跑结构预测 + DynaMode，提取 global RMSF、interface-loop RMSF、disulfide-neighborhood flexibility，再与 docking score、pLDDT、表面电荷一起做综合排序。

## 3. OpenDDE: Folding, Reasoning, and Scaling with Open-source Drug Discovery Engine

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.03787" target="_blank" rel="noopener">2607.03787</a>、作者：Aureka AI OpenDDE project、日期：2026-07-04</div>

**技术总结**：OpenDDE 是一个开源 all-atom biomolecular foundation model，把 co-folding 作为 drug discovery engine 的入口，不把结构预测当终点，而是作为 sequence–structure–function reasoning layer。论文强调它支持 complex structure prediction，并为后续 de novo design、affinity estimation、structure-conditioned optimization 提供基础；同时释放 training code、inference pipeline、checkpoints 和 benchmarks。

**为什么与你相关**：你的 BDA 平台需要横评的不只是 ProtGPT2/ProGen 这种 sequence generator，还应包含 all-atom complex/co-folding 模型。甜味蛋白与 T1R2/T1R3 受体、糖蛋白与结合伙伴、蛋白药物与靶点都需要 complex-level reasoning。

**强项**：开源；all-atom；面向 complex；适合放进平台作为 structure/affinity oracle。

**限制**：摘要层面尚难判断真实可用性；OpenDDE 是否稳定优于 Boltz/AF3 类模型需要独立测试；对甜味受体这种复杂 GPCR 体系可能仍不稳。

**具体后续实验**：把 OpenDDE、Boltz、AF3/可用替代模型作为 BDA 的 co-folding oracle，测试 brazzein/monellin/thaumatin 与 T1R2/T1R3 extracellular domain 的复合物预测一致性，并记录 interface residue、confidence、构象稳定性。

## 4. Causal ASCEND: Scalable Two-tier Causal Discovery on High Dimensional Multi-omics Data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.04527" target="_blank" rel="noopener">2607.04527</a>、作者：Stephen Asiedu, David Watson、日期：2026-07-05</div>

**技术总结**：ASCEND 是面向高维 multi-omics 的 two-tier causal discovery 框架。它利用 biological hierarchy，即 upstream regulators 到 downstream responses 的已知方向结构，通过 divide-and-conquer 和动态 ancestral conditioning sets 大幅减少 conditional independence tests，使 genome-scale causal discovery 从传统指数复杂度变成更可扩展的多项式复杂度。作者强调它适合整合 SNP/methylation 等 upstream regulators 与 gene expression 等 downstream responses。

**为什么与你相关**：你的 RAG/ATAC 项目天然是 two-tier：motif/accessibility/enhancer/TF activity 是上游，RAG gene expression / injury-state 是下游。它可以作为 MERLIN/scMTNI 之外的 causality-oriented GRN 工具。

**强项**：显式利用 upstream–downstream 层级；强调方向性；比普通相关网络更适合解释 enhancer/TF/gene 因果假说。

**限制**：需要合理定义 tier；scATAC peak、TF motif、gene expression 之间并非简单二层结构；条件独立假设在单细胞稀疏数据中可能脆弱。

**具体后续实验**：构建 RAG-ASCEND ：upstream tier = ATF3/SOX11/KLF6 motifs、ChromBPNet Δlogcount、ATAC peak accessibility、TF module activity；downstream tier = RAG score、Sprr1a/Gap43/Bdnf/Tnfrsf12a expression。比较 Mus 3dpi、Mus 7dpi、Aco 28dpi 的祖先关系是否不同。

## 5. Smooth %MinMax: A Differentiable Relaxation for Codon Harmonization

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.03881" target="_blank" rel="noopener">2607.03881</a>、作者：Yoonho Jeong, Hyunwoo Choi, Ryan Fernandez Medina Hariri, Eok Kyun Lee, Seung Seo Lee, Insung S. Choi、日期：2026-07-04</div>

**技术总结**：这篇把传统 codon harmonization 指标 %MinMax 改造成可微版本 Smooth %MinMax。传统 %MinMax 是离散 codon sequence 上的 hard metric，不适合 gradient-based neural codon design；作者用 probability-weighted synonymous-codon usage 替代离散 codon usage，并用 sigmoid-gated interpolation 替代 hard branch，使它可以在 synonymous-codon probability space 中优化。

**为什么与你相关**：甜味蛋白/糖蛋白最后一定要表达。BDA 平台如果只生成氨基酸序列而不考虑 heterologous expression，会漏掉大量实际失败点。这个方法适合作为“设计序列 → 宿主表达优化”的可微后端。

**强项**：直接连接 neural sequence design 与 codon harmonization；保留 %MinMax 的 signed interpretation；适合 E. coli / yeast / mammalian expression 的后处理模块。

**限制**：codon harmonization 只是表达的一部分；不能保证折叠、分泌、糖基化、溶解性或低毒性；目前例子是 human-to-E. coli。

**具体后续实验**：对 BDA 生成的 sweet protein candidates 同时做两套 DNA 设计：普通 codon optimization vs Smooth %MinMax harmonization；在 E. coli/yeast/HEK 表达路线中比较表达量、solubility、folding quality 和活性保留。 总体判断：今天最值得优先看的两篇是 Rethinking Benchmarks and Models for Enzyme Specificity Prediction 和 Spectral Diffusion for Protein Dynamics 。前者会直接影响你 BDA 平台如何设计“真实有用的 benchmark”，后者补上目前甜味蛋白设计中很容易忽略的 dynamics/flexibility 层。 7月9日周四 8:09 ChatGPT 说：
