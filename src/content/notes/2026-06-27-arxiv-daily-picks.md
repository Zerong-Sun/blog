---
title: "arXiv 论文日报 · 2026-06-27"
date: "2026-06-27"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "以下是今天筛出来的 5 篇，按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实用价值”排序。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

以下是今天筛出来的 5 篇，按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实用价值”排序。arXiv q-bio 最新列表显示 2026-06-26 有 12 篇 new submissions，其中真正高度贴合你方向的是 single-cell/ATAC benchmark、perturbation response、ATAC peak ranking；蛋白设计方向这几天没有特别新的 q-bio 正投，所以我补入 6 月中旬的新 protein-generation 论文。

## 1. scBench-Long: Verifiable Benchmarking of Long-Horizon Single-Cell Biology

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.26563" target="_blank" rel="noopener">2606.26563</a>、作者：Ian Diks, Zhen Yang, Arjun Banerjee, Tim Proctor, Kenny Workman、日期：2026-06-25</div>

**技术总结**：这篇提出 scBench-Long，用来评估 AI agent 是否能从 raw/near-raw single-cell 数据走完整分析流程，并恢复可验证的 biological claims。它包含 21 个评测任务，覆盖 CD8 RNA+ATAC regulatory inference、human–monkey chimera development、cross-species transcriptomics、snRNA-seq、ligand–receptor resources、ortholog maps 等；最强模型组合在 1,068 条 trajectory 中只通过 16/63 runs，说明现在 agent 做复杂 single-cell 科学推断还很弱。

**为什么与你相关**：这几乎直接对应你想做的 BDA 横评思路，只不过它是 single-cell biology benchmark。你的 RAG neuron / multiome / ATAC / ortholog projection 项目可以仿照它做一个“脊髓损伤跨物种调控基因组学 benchmark”。

**强项**：评测对象不是局部工具，而是长链路 scientific reasoning；包含 RNA+ATAC、跨物种、ortholog、regulatory inference，非常贴你的数据类型。

**限制**：任务偏免疫/肿瘤/发育，不是神经损伤；它评的是 agent workflow，不是特定生物模型性能；对你的 ChromBPNet motif perturbation 需要自己设计新任务。

**具体后续实验**：做一个小型 RAGBench ：输入 Acomys/Mus multiome、ATAC peaks、DAR、ortholog map、motif hits，让模型回答“哪些 enhancer/TF 最可能解释 Acomys 28dpi RAG neuron persistence”，并用你已有 ChromBPNet perturbation、nearest/link gene 和 image quantification 作为标准答案。

## 2. Stable-Shift: Biologically Structured Prediction of Transcriptional Responses to Unseen Gene Perturbations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.24940" target="_blank" rel="noopener">2606.24940</a>、作者：Sajib Acharjee Dip, Liqing Zhang、日期：2026-06-22</div>

**技术总结**：Stable-Shift 解决的是 unseen-gene perturbation response prediction。它先把 single-cell perturbation 数据聚合成 perturbation-level expression shifts，再学习低秩 response basis；对没见过的基因，用 STRING network、control-cell expression statistics、GO annotation 和 graph convolution 预测该基因在 response basis 里的坐标。K562 Perturb-seq benchmark 上 cosine similarity 0.592，高于 GEARS 的 0.569。

**为什么与你相关**：你现在最核心的问题之一是 injury-response TF 和 RAG genes 的功能优先级：ATF3、SOX11、KLF6、SPRR1A、BDNF、ADCYAP1 等到底谁驱动 regeneration-like state。这个框架可以直接改成“预测 TF perturbation 对 injury-state transcriptome 的影响”。

**强项**：比纯 expression embedding 更生物结构化；适合 unseen gene extrapolation；适合给 Perturb-seq / CRISPRi / overexpression 实验排序。

**限制**：主要 benchmark 是 K562，不是 neuron；STRING/GO 对神经损伤专用程序不一定充分；gene-space accuracy 和 sparse graph neighborhood 是作者自己承认的限制。

**具体后续实验**：用公开 neuronal injury scRNA 或你自己的 Mus/Acomys RAG signature，构造 Atf3/Sox11/Klf6/Tnfrsf12a/Bdnf 的 in silico perturbation ranking；优先做 predicted RAG-score 提升最大的 TF combination。

## 3. Be Your Own Teacher: Steering Protein Language Models via Unsupervised Reward Optimization

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.18961" target="_blank" rel="noopener">2606.18961</a>、作者：Lanqing Li, Shentong Mo, Yang Yu, Pheng-Ann Heng、日期：2026-06-17</div>

**技术总结**：这篇针对 protein language model 的可控生成问题，提出不用 wet-lab label 或 curated preference data 的 unsupervised reward optimization。核心是构造 task-agnostic reward：结合模型自身不确定性和 protein representation model 给出的 semantic consistency，然后用 Soft Reward Optimization 和 Binarized Reward Optimization 做离线优化。作者称该方法在 compositional OOD prompts 上超过 DPO/KTO，并提高 pass@k coverage。

**为什么与你相关**：你想在 BDA 平台横评 text-to-protein / controllable protein design 模型，这篇很适合变成一个“模型自举优化模块”。尤其是甜味蛋白这种实验标签少的方向，不能指望有大量 preference data。

**强项**：解决 label 稀缺；和 ProGen/ProtGPT/ProLLaMA 类 PLM 兼容；可以做 property-conditioned generation 的后训练。

**限制**：reward 仍是 proxy reward，不等于真实甜味、表达量或稳定性；semantic consistency 可能鼓励“像训练分布”，不一定产生真正新骨架；需要小心 reward hacking。

**具体后续实验**：在甜味蛋白候选上定义无监督 reward：family semantic similarity + novelty + pI/charge window + cysteine/disulfide pattern + ESMFold pLDDT + allergen/toxin filter，然后用它微调一个小型 PLM，看候选通过率是否高于 base model。

## 4. Emyx: Fast and efficient all-atom protein generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.19377" target="_blank" rel="noopener">2606.19377</a>、作者：Nicholas J. Williams, Ward Haddadin, Matteo P. Ferla, Constantin Schneider, Nicholas B. Woodall, Ruby Sedgwick, Christian D. Madsen, Andrew L. Hopkins, Edward O. Pyzer-Knapp、日期：2026-06-12</div>

**技术总结**：Emyx 是 140M 参数 conditional flow matching all-atom protein generator，目标是生成能 scaffold catalytic residues 和 ligands 的蛋白。作者认为当前 all-atom generator 过度继承 structure prediction 的重架构，而生成任务只需要 sparse geometric constraints；因此 Emyx 用轻量条件表示、sparse connectivity 和 standard transformer blocks，并把 flow matching interpolant 重参数化到 EDM noise-level framework。作者报告其在 AME enzyme design benchmark 上超过 Proteína-Complexa 和 RFdiffusion3，训练成本约 682 GPU-hours。

**为什么与你相关**：对你的 BDA 平台来说，这类模型应该和 text-to-sequence 模型分开横评：它属于 structure/geometric constraint generation。对甜味蛋白尤其重要，因为很多甜味蛋白依赖表面电荷、二硫键、受体结合界面，而不是单纯序列语言模型能解决。

**强项**：小模型、全原子、快；适合部署进平台；能测试“给定关键残基/几何约束生成 scaffold”的路线。

**限制**：benchmark 是 enzyme catalytic geometry，不是 taste receptor binding；需要先定义甜味蛋白的有效几何约束；不直接处理自然语言 prompt。

**具体后续实验**：把 brazzein/monellin/thaumatin 的候选 interface residues 或 conserved disulfide geometry 作为 sparse constraints，比较 Emyx、RFdiffusion、ProteinMPNN 生成序列的 pLDDT、novelty、表面电荷分布和 T1R2/T1R3 docking score。

## 5. PyPeakRankR: Reproducible Peak-Level Feature Extraction for Regulatory Element Ranking

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.18179" target="_blank" rel="noopener">2606.18179</a>、作者：Saroja Somasundaram, Nelson J. Johansen, Trygve E. Bakken, Jeremy A. Miller、日期：2026-06-16</div>

**技术总结**：PyPeakRankR 是一个用于 ATAC-seq / chromatin accessibility peak ranking 的 Python 工具。它把 BigWig signal summaries、GC content、PhyloP conservation、峰形分布特征、cell-type specificity ranking 等整合成 peak-by-feature matrix，并把 deterministic feature extraction 和 downstream ranking 分开。它支持 CLI/Python API、liftOver 跨 assembly 评分，并在 BICCN enhancer prediction challenge 和 Cross-species Enhancer Ranking Pipeline 中验证过。

**为什么与你相关**：你现在有 Acomys/Mus DAR、motif hits、nearest/link gene、ChromBPNet predictions 和 IG contribution。PyPeakRankR 可以作为你的 enhancer candidate prioritization 的标准化 feature extraction 层。

**强项**：工程实用性强；支持跨 assembly；特征矩阵透明，方便接入 ChromBPNet logcount、motif score、IG delta、cross-species conservation。

**限制**：本身不是深度模型；不解决 enhancer grammar；ranking 仍需要你定义目标函数和 ground truth。

**具体后续实验**：把你的 Acomys native DAR 和 Mus→Acomys projected DAR 做成统一 peak feature matrix：ATAC signal、GC、PhyloP、motif class、ChromBPNet WT logcount、scramble Δlogcount、nearest RAG gene distance、cross-species conservation，然后训练/手工构造一个 RAG-enhancer priority score，输出前 20 个候选用于报告和验证。

## 本轮小结

**本轮结论**：今天最值得立刻读的是 scBench-Long 和 Stable-Shift 。前者可以直接启发你的 BDA/单细胞横评框架，后者可以转化成 RAG TF perturbation prioritization。蛋白设计方向这几天的新稿不算密集，但 Be Your Own Teacher 和 Emyx 分别对应“无监督 PLM 控制优化”和“全原子结构生成”，都适合纳入你的 BDA protein-design benchmark。 6月28日周日 8:47 ChatGPT 说：
