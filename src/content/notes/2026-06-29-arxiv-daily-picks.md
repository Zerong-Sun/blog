---
title: "arXiv 论文日报 · 2026-06-29"
date: "2026-06-29"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "以下是今天筛出的 5 篇，按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实际价值”排序。arXiv q-bio 最新列表目前显示最新批次为 2026-06-26；。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

以下是今天筛出的 5 篇，按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实际价值”排序。arXiv q-bio 最新列表目前显示最新批次为 2026-06-26；周末通常没有新批次，所以我优先选了 6 月 25–26 的 q-bio/AI 生物论文，并补入 6 月中下旬最相关的蛋白设计论文。 +1

## 1. scBench-Long: Verifiable Benchmarking of Long-Horizon Single-Cell Biology

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.26563" target="_blank" rel="noopener">2606.26563</a>、作者：Ian Diks, Zhen Yang, Arjun Banerjee, Tim Proctor, Kenny Workman、日期：2026-06-25</div>

**技术总结**：这篇提出 scBench-Long，用来评估 AI agent 是否能从 raw/near-raw single-cell 数据经过多步分析，恢复可验证 biological claims。它包含 21 个任务，覆盖 CD8 RNA+ATAC regulatory inference、human–monkey chimera、cross-species transcriptomics、snRNA-seq、ortholog maps、ligand–receptor resources 等；最强 model–harness pair 在 1,068 条 trajectory 中只通过 16/63 runs，说明现在 agent 做复杂 single-cell 科学推断还很弱。

**为什么与你相关**：这直接对应你的“BDA 横评平台”思路，只是对象从蛋白设计扩展到 single-cell/multiome。你的 Acomys/Mus RAG neuron、ATAC、ortholog projection、motif/ChromBPNet 分析完全可以仿照它做一个脊髓损伤跨物种调控基因组学 benchmark。

**强项**：任务长链路、可验证、含 RNA+ATAC 和跨物种；比普通问答 benchmark 更接近真实科研流程。

**限制**：不是神经损伤数据；评估的是 agent workflow，不是 ChromBPNet/BPNet 模型本身。

**具体后续实验**：做一个 RAGBench ：输入 Mus/Acomys multiome、DAR、motif hits、ortholog map、ChromBPNet perturbation，让模型回答“哪些 enhancer/TF 最可能解释 Acomys 28dpi RAG neuron persistence”，用你已有分析作为标准答案。

## 2. Stable-Shift: Biologically Structured Prediction of Transcriptional Responses to Unseen Gene Perturbations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.24940" target="_blank" rel="noopener">2606.24940</a>、作者：Sajib Acharjee Dip, Liqing Zhang、日期：2026-06-22</div>

**技术总结**：Stable-Shift 预测训练中没见过的基因扰动后的 transcriptional response。它先把 single-cell perturbation 数据聚合成 perturbation-level expression shifts，再学习低秩 response basis；对 unseen gene，用 STRING、network structure、control-cell expression statistics 和 GO annotation，通过 graph convolution 预测该基因在 response basis 中的位置。K562 Perturb-seq 上 cosine similarity 0.592，高于 GEARS 的 0.569。

**为什么与你相关**：你的 RAG 项目核心问题之一是 ATF3/SOX11/KLF6/SPRR1A/BDNF/ADCYAP1 等 injury-response genes 到底谁驱动 regeneration-like state。这篇可以转化为“预测 TF perturbation 对 injury-state transcriptome 的影响”。

**强项**：适合 unseen-gene extrapolation；有生物网络和 GO 先验；可以给 CRISPRi/overexpression/Perturb-seq 排优先级。

**限制**：benchmark 主要是 K562，不是 neuron；graph neighborhood 稀疏时表现受限；gene-space accuracy 仍有限。

**具体后续实验**：用你的 Mus/Acomys RAG signature 构造 RAG-score，对 Atf3、Sox11、Klf6、Tnfrsf12a、Bdnf、Adcyap1 做 in silico perturbation ranking，优先验证 predicted RAG-score 提升最大的组合。

## 3. Be Your Own Teacher: Steering Protein Language Models via Unsupervised Reward Optimization

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.18961" target="_blank" rel="noopener">2606.18961</a>、作者：Lanqing Li, Shentong Mo, Yang Yu, Pheng-Ann Heng、日期：2026-06-17</div>

**技术总结**：这篇做 protein language model 的可控生成后训练，但不依赖 wet-lab label 或人工 preference data。核心是构造 task-agnostic reward，把模型自身 uncertainty 和 protein representation model 给出的 semantic consistency 结合起来，再用 Soft Reward Optimization 和 Binarized Reward Optimization 优化 PLM。

**为什么与你相关**：甜味蛋白/糖蛋白设计最大问题是标签少、实验慢、真实 reward 稀缺。这篇可以作为你 BDA 平台里的“无监督自举优化模块”。

**强项**：不依赖大量实验反馈；适合 ProGen/ProtGPT/ProLLaMA 类 PLM；可以直接接入横评平台。

**限制**：proxy reward 不等于真实甜味、表达量、稳定性或受体结合；可能鼓励“像已有蛋白”，不一定产生真正新骨架。

**具体后续实验**：定义 sweet-protein proxy reward：family semantic similarity、novelty、pI/charge window、cysteine/disulfide pattern、ESMFold pLDDT、allergen/toxin filter，然后微调小型 PLM，看候选通过率是否高于 base model。

## 4. PyPeakRankR: Reproducible Peak-Level Feature Extraction for Regulatory Element Ranking

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.18179" target="_blank" rel="noopener">2606.18179</a>、作者：Saroja Somasundaram, Nelson J. Johansen, Trygve E. Bakken, Jeremy A. Miller、日期：2026-06-16</div>

**技术总结**：PyPeakRankR 是 ATAC-seq/chromatin accessibility peak ranking 的 Python 工具，用于把 BigWig signal summaries、GC content、PhyloP conservation、peak-shape features、cell-type specificity ranking 等整理成 peak-by-feature matrix，并把 feature extraction 和 downstream ranking 解耦。

**为什么与你相关**：你现在已有 Acomys/Mus DAR、motif hits、nearest/link gene、ChromBPNet prediction、IG contribution、scramble Δlogcount。这个工具可以作为 enhancer candidate prioritization 的标准化特征层。

**强项**：工程实用；特征透明；适合和 ChromBPNet logcount、motif score、cross-species conservation 合并。

**限制**：它本身不是 enhancer grammar 模型；ranking 质量取决于你定义的目标函数和验证集。

**具体后续实验**：把 Acomys native DAR 和 Mus→Acomys projected DAR 统一成 feature matrix：ATAC signal、GC、PhyloP、motif class、ChromBPNet WT logcount、scramble Δlogcount、nearest RAG gene distance、ortholog conservation，然后输出 top RAG-enhancer candidates。

## 5. Emyx: Fast and efficient all-atom protein generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.19377" target="_blank" rel="noopener">2606.19377</a>、作者：Nicholas J. Williams, Ward Haddadin, Matteo P. Ferla, Constantin Schneider, Nicholas B. Woodall, Ruby Sedgwick, Christian D. Madsen, Andrew L. Hopkins, Edward O. Pyzer-Knapp、日期：2026-06-12</div>

**技术总结**：Emyx 是 140M 参数 conditional flow matching all-atom protein generator，用于在给定 catalytic residues 和 ligands 的情况下生成 scaffold。作者认为很多 all-atom generator 过度继承 structure prediction 的重架构，而生成任务通常只需要 sparse geometric constraints；Emyx 用轻量条件表示、sparse connectivity 和 standard transformer blocks，在 AME enzyme design benchmark 上超过 Proteína-Complexa 和 RFdiffusion3，训练成本约 682 GPU-hours。

**为什么与你相关**：你的 BDA 平台不能只横评 text-to-sequence 模型，也需要横评 structure/geometric constraint generation。对甜味蛋白尤其重要，因为很多甜味蛋白依赖表面电荷、二硫键和受体结合界面。

**强项**：全原子、轻量、适合几何约束生成；适合部署到 BDA 平台做批量横评。

**限制**：主要 benchmark 是 enzyme catalytic geometry，不是 taste receptor binding；需要先定义甜味蛋白的有效几何约束。

**具体后续实验**：把 brazzein/monellin/thaumatin 的关键表面残基、二硫键几何或 T1R2/T1R3 interface 作为 sparse constraints，比较 Emyx、RFdiffusion、ProteinMPNN 生成候选的 pLDDT、novelty、表面电荷分布和 docking score。 总体判断：今天最值得马上读的是 scBench-Long 和 Stable-Shift 。前者可以直接启发你的 BDA/单细胞横评系统，后者适合转化成 RAG TF perturbation prioritization。蛋白设计方向这几天没有新的甜味蛋白专稿，但 Be Your Own Teacher 和 Emyx 分别对应“低标签可控 PLM 优化”和“全原子结构生成”，适合纳入你的 protein-design benchmark。 6月30日周二 8:54 ChatGPT 说：
