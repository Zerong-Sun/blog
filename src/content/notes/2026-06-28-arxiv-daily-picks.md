---
title: "arXiv 论文日报 · 2026-06-28"
date: "2026-06-28"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "今天筛到的 5 篇如下，按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实用价值”排序。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天筛到的 5 篇如下，按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实用价值”排序。arXiv q-bio 最新列表显示 2026-06-26 有 12 篇 new submissions、8 篇 cross submissions、6 篇 replacements；这批里最贴合的是 single-cell / ATAC / epigenomics benchmark，蛋白设计方向我补入 6 月中下旬最新相关稿。 +1

## 1. scBench-Long: Verifiable Benchmarking of Long-Horizon Single-Cell Biology

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.26563" target="_blank" rel="noopener">2606.26563</a>、作者：Ian Diks, Zhen Yang, Arjun Banerjee, Tim Proctor, Kenny Workman、日期：2026-06-26 listing</div>

**技术总结**：这篇提出 scBench-Long，用来评估 AI agent 是否能从 raw/near-raw single-cell 数据走完整分析链，并恢复可验证的 biological claims。它包含 21 个评测，覆盖 CD8 RNA+ATAC regulatory inference、human–monkey chimera development、cross-species transcriptomics、snRNA-seq、ortholog maps、ligand–receptor resources 等；最强 model–harness pair 在 1,068 条 trajectory 中只通过 16/63 runs，说明当前 AI agent 对复杂 single-cell scientific reasoning 仍然很弱。

**为什么与你相关**：这几乎正中你的 BDA 横评思路，只是对象从 protein design 换成 single-cell biology。你的 Acomys/Mus RAG neuron、multiome、ATAC、ortholog projection、motif/ChromBPNet 分析完全可以仿照它做一个“跨物种脊髓损伤调控基因组学 benchmark”。

**强项**：长链路、可验证、含 RNA+ATAC 和跨物种任务；比普通问答 benchmark 更接近真实科研流程。

**限制**：任务不是神经损伤；评估 agent workflow，不直接评估 ChromBPNet 或 enhancer grammar 模型。 后续 idea：做一个小型 RAGBench ：输入 Acomys/Mus multiome、DAR、motif hits、ortholog map、ChromBPNet perturbation，让模型回答“哪些 enhancer/TF 最可能解释 Acomys 28dpi RAG neuron persistence”，用你已有结果做标准答案。

## 2. Stable-Shift: Biologically Structured Prediction of Transcriptional Responses to Unseen Gene Perturbations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.24940" target="_blank" rel="noopener">2606.24940</a>、作者：Sajib Acharjee Dip, Liqing Zhang、日期：2026-06-22</div>

**技术总结**：Stable-Shift 做 unseen-gene perturbation response prediction。方法先把 single-cell perturbation 数据聚合成 perturbation-level expression shifts，再学习低秩 response basis；对训练中没扰动过的基因，用 STRING interactions、network structure、control-cell expression statistics 和 GO annotations，通过 graph convolution 预测它在 response basis 中的坐标。K562 Perturb-seq 上 cosine similarity 0.592，高于 GEARS 的 0.569。

**为什么与你相关**：你现在最核心的问题之一是 ATF3/SOX11/KLF6/SPRR1A/BDNF/ADCYAP1 等 injury-response TF/RAG genes 到底谁驱动 regeneration-like state。这篇可以直接改造成“预测某个 TF perturbation 后 injury-state transcriptome 会怎么变”。

**强项**：适合 unseen gene extrapolation；利用网络和 GO 先验；可以给 CRISPRi/overexpression/Perturb-seq 实验排序。

**限制**：主要 benchmark 是 K562，不是神经元；STRING/GO 对神经损伤特异 program 不一定够；作者也指出 gene-space accuracy 和 sparse graph neighborhood 仍有限。 后续 idea：用你的 Mus/Acomys RAG signature 构造 RAG-score，把 Atf3、Sox11、Klf6、Tnfrsf12a、Bdnf、Adcyap1 做 in silico perturbation ranking，挑 predicted RAG-score 提升最大的组合做验证。

## 3. Be Your Own Teacher: Steering Protein Language Models via Unsupervised Reward Optimization

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.18961" target="_blank" rel="noopener">2606.18961</a>、作者：Lanqing Li, Shentong Mo, Yang Yu, Pheng-Ann Heng、日期：2026-06-17</div>

**技术总结**：这篇针对 protein language model 的可控生成，提出不用 wet-lab label 或 curated preference data 的 unsupervised reward optimization。核心是构造 task-agnostic reward：结合模型自身不确定性和 protein representation model 给出的 semantic consistency，然后用 Soft Reward Optimization 和 Binarized Reward Optimization 做离线优化。作者称在 compositional OOD prompts 上优于 DPO/KTO，并提升 pass@k coverage。

**为什么与你相关**：甜味蛋白/糖蛋白设计最大问题就是标签少、实验慢、真实 reward 稀缺。这篇很适合变成你的 BDA 平台里的“模型自举优化模块”。

**强项**：不依赖大量 wet-lab feedback；适合 ProGen/ProtGPT/ProLLaMA 类 PLM 后训练；和你的横评平台天然兼容。

**限制**：reward 仍是 proxy，不等于甜味、表达量、稳定性或受体结合；semantic consistency 可能鼓励“像已有蛋白”，不一定产生新骨架。 后续 idea：定义 sweet-protein proxy reward：family semantic similarity + novelty + pI/charge window + cysteine/disulfide pattern + ESMFold pLDDT + allergen/toxin filter，用小 PLM 做 SRO/BRO 微调，看候选通过率是否高于 base model。

## 4. PyPeakRankR: Reproducible Peak-Level Feature Extraction for Regulatory Element Ranking

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.18179" target="_blank" rel="noopener">2606.18179</a>、作者：Saroja Somasundaram, Nelson J. Johansen, Trygve E. Bakken, Jeremy A. Miller、日期：2026-06-16</div>

**技术总结**：PyPeakRankR 是一个 ATAC-seq/chromatin-accessibility peak ranking 的 Python 工具。它把 BigWig signal summaries、GC content、PhyloP conservation、峰形分布特征、cell-type specificity ranking 等整合成 peak-by-feature matrix；同时把 deterministic feature extraction 和 downstream ranking 分开。它支持 CLI/Python API、liftOver 跨 assembly 评分，并在 BICCN enhancer prediction challenge 和 cross-species enhancer-AAV design 场景中验证过。

**为什么与你相关**：你现在有 Acomys/Mus DAR、motif hits、nearest/link gene、ChromBPNet WT prediction、IG contribution、scramble Δlogcount。PyPeakRankR 可以成为你 enhancer candidate prioritization 的标准化 feature extraction 层。

**强项**：工程实用；特征透明；支持跨 assembly；非常适合和 ChromBPNet 分数、motif score、cross-species conservation 合并。

**限制**：本身不是深度模型；不解决 enhancer grammar；ranking 质量取决于你定义的目标函数。 后续 idea：把 Acomys native DAR 和 Mus→Acomys projected DAR 做统一 peak feature matrix：ATAC signal、GC、PhyloP、motif class、ChromBPNet logcount、scramble Δlogcount、nearest RAG gene distance、ortholog conservation，然后输出 top RAG-enhancer candidates。

## 5. Emyx: Fast and efficient all-atom protein generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.19377" target="_blank" rel="noopener">2606.19377</a>、作者：Nicholas J. Williams, Ward Haddadin, Matteo P. Ferla, Constantin Schneider, Nicholas B. Woodall, Ruby Sedgwick, Christian D. Madsen, Andrew L. Hopkins, Edward O. Pyzer-Knapp、日期：2026-06-11</div>

**技术总结**：Emyx 是 all-atom protein structure generator，用 conditional flow matching over Cartesian coordinates 做生成，目标是为 catalytic residues 和 ligands 生成合适 scaffold。作者强调当前 all-atom generator 过度继承 structure prediction 的重架构，导致训练成本高、sample diversity 受限；Emyx 用更轻量的条件表示和稀疏几何约束来提升速度和多样性。 +1

**为什么与你相关**：你的 BDA 平台不能只横评 text-to-sequence；还应加入 structure/geometric constraint generation。对甜味蛋白尤其关键，因为很多甜味蛋白依赖表面电荷、二硫键和受体结合界面，而不是一句自然语言 prompt 就能解决。

**强项**：全原子、相对轻量、适合几何约束生成；适合和 RFdiffusion/ProteinMPNN 类路线做横评。

**限制**：主 benchmark 是 enzyme catalytic geometry，不是 taste receptor binding；需要先定义甜味蛋白有效几何约束；不直接处理自然语言。 后续 idea：把 brazzein/monellin/thaumatin 的关键表面残基、二硫键几何或 T1R2/T1R3 interface 作为 sparse constraints，比较 Emyx、RFdiffusion、ProteinMPNN 生成候选的 pLDDT、novelty、表面电荷分布和 docking score。 总体判断：今天最值得马上看的两篇是 scBench-Long 和 Stable-Shift ，分别对应你的“科研流程横评平台”和“RAG TF perturbation prioritization”。蛋白设计方向这几天没有特别新的甜味蛋白专稿，但 Be Your Own Teacher 和 Emyx 分别对应“低标签可控 PLM 优化”和“全原子结构生成”，都适合纳入 BDA protein-design benchmark。 6月29日周一 8:24 ChatGPT 说：
