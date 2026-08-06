---
title: "arXiv 论文日报 · 2026-07-01"
date: "2026-07-01"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "今天最新可用批次是 q-bio 2026-06-30 new listing，共 46 条；下面按对你当前 BDA 蛋白设计 + RAG/ATAC/跨物种调控基因组学 的实用性排序。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天最新可用批次是 q-bio 2026-06-30 new listing，共 46 条；下面按对你当前 BDA 蛋白设计 + RAG/ATAC/跨物种调控基因组学 的实用性排序。

## 1. DNA Language Models: An Assessment of Pre-Training for Fine-Tuning Tasks

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.30140" target="_blank" rel="noopener">2606.30140</a>、作者：Romain Karpinsky, Julien Mozziconacci, Mickaël Delcey、日期：2026-06-29</div>

**技术总结**：这篇系统比较 DNA language model 在 downstream fine-tuning 任务中的真实收益，重点问三个问题：transformer 预训练是否真的比传统/卷积模型值，pretraining 本身贡献多大，以及 BPE tokenization 对 DNA 序列是否合理。它直接针对 DNABERT2 这类模型的核心假设，而不是只报告单一 benchmark 提升。

**为什么与你相关**：你现在做 ChromBPNet/BPNet-style sequence model、motif grammar、跨物种 enhancer 预测时，会面临“要不要上 DNA foundation model”的选择。这篇能帮你判断是否值得把 DNABERT2/HyenaDNA 类 embedding 加到 Acomys/Mus DAR 分类或 ChromBPNet residual model 里。

**强项**：问题很实际；直接拆解 pretraining 和 tokenization；适合指导你后续模型选择。

**限制**：摘要看起来偏 fine-tuning benchmark，不一定覆盖 ATAC-seq、ChromBPNet profile/logcount 或 cross-species enhancer transfer。

**具体后续实验**：用你的 Acomys/Mus 2114 bp DAR/non-DAR、ATF3-SOX11 composite motif-positive/negative peaks 做小 benchmark：one-hot CNN/ChromBPNet baseline vs DNABERT2 embedding vs BPE-free DNA model，比较跨物种 transfer 和 motif perturbation sensitivity。

## 2. PairSAE: Mechanistic Interpretability from Pair Representations in Protein Co-Folding

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27440" target="_blank" rel="noopener">2606.27440</a>、作者：Giosue Migliorini, Aristofanis Rontogiannis, Grigori Guitchounts, Nicholas Franklin, Axel Elaldi, Olivia Viessmann、日期：2026-06-25</div>

**技术总结**：PairSAE 解决结构生物学 foundation model 的 pair representation 难解释问题。普通 SAE 适合 sequence embedding，但 pairformer 的 pairwise tensor 会带来二次复杂度和概念混杂。作者用 N-mode SVD 把 pairwise tensor 压缩成 token-wise interaction roles，再训练 sparse autoencoder，让共享 token features 同时 decode sequence 和 pair representation；在 Boltz-2 / PLINDER protein-ligand complex 上，特征能对齐 UniProt annotation 并预测 Boltz-2 affinity。

**为什么与你相关**：你做甜味蛋白/糖蛋白设计时，不能只看 ESMFold/Boltz 给出的结构或 docking 分数，还要知道模型为什么给高分。甜味蛋白尤其依赖表面电荷、二硫键、受体界面和局部 interaction geometry。

**强项**：直接解释 pair representation；比只看 attention map 更接近结构模型内部机制；可接入 BDA 的 structure-oracle 解释模块。

**限制**：目前验证在 Boltz-2 和 protein-ligand，不是 T1R2/T1R3 taste receptor，也不是小型甜味蛋白。

**具体后续实验**：把 brazzein、monellin、thaumatin 和 AI-generated candidates 输入 Boltz-2，抽取 pair features，测试哪些 PairSAE latent feature 与 predicted affinity、表面正电 patch、二硫键几何相关。

## 3. Two-Stage Fine-Tuning for Protein Sequence Generation with Targeted Amino-Acid Composition

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27939" target="_blank" rel="noopener">2606.27939</a>、作者：Violeta Basten-Romero, Rubén Muñoz-Tafalla, Anna María Díaz-Rovira, Bertran Miquel-Oliver, Isaac Filella-Merce, Víctor Guallar、日期：2026-06-26</div>

**技术总结**：这篇做 protein language model 的可控生成，目标是生成符合指定 amino-acid composition 的序列，同时保持合理序列统计和多样性。方法是 domain-adaptive fine-tuning 后，再用 anchored reward-weighted RL fine-tuning。作者报告 FT 能让平均组成接近目标，RL 进一步满足 FT 难以达到的具体组成约束，并且不明显损害 sequence quality。

**为什么与你相关**：甜味蛋白设计里 AA composition 不是终点，但 pI、charge density、Cys/disulfide pattern、疏水性、表达友好性都可以写成 reward。这个框架适合作为你 BDA 平台的 controllable generation baseline。

**强项**：方法简单、可复现；适合低标签设计任务；可以直接套到 ProtGPT2/ProGen2/ProLLaMA 类模型。

**限制**：composition 约束很弱，不能保证折叠、甜味、稳定性或受体结合。

**具体后续实验**：把 reward 改成 sweet-protein proxy：长度、pI、表面正电、Cys pattern、ESMFold pLDDT、低聚集风险、novelty、allergen/toxin filter。比较 base PLM、FT、FT+RL 三组候选通过率。

## 4. Modeling Protein Evolution with Generative Models: from Extant Sequence Data to Evolutionary Dynamics

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.29529" target="_blank" rel="noopener">2606.29529</a>、作者：Matteo Bisardi, Leonardo Di Bari, Saverio Rossi, Karol Buda, Francesco Zamponi, Martin Weigt、日期：2026-06-28</div>

**技术总结**：这是一篇 review，讨论如何用同源蛋白家族训练的生成模型来描述蛋白进化 landscape。重点包括 Direct Coupling Analysis、epistasis、mutation-effect prediction、population-genetic dynamics、substitution models、historical contingency、entrenchment 和长期 sequence-space exploration。

**为什么与你相关**：甜味蛋白/糖蛋白设计标签少，但家族进化约束很有价值。对 brazzein-like、thaumatin-like、monellin-like scaffold，可以用 DCA/生成式 landscape 识别保守耦合、稳定化突变和可变表面。

**强项**：把 protein design、mutation effect 和进化动力学放在同一框架；适合指导小家族蛋白的稳定化/新骨架设计。

**限制**：review 不是新算法；依赖高质量 MSA；小型甜味蛋白家族可能序列深度不足。

**具体后续实验**：对 thaumatin-like 或 brazzein-like family 做 MSA + DCA，筛出 coevolving residue pairs；再和 AlphaFold/Boltz 结构、表面电荷、甜味相关位点叠加，设计“保留耦合核心、重塑表面功能”的候选。

## 5. scKDGM: KAN-guided Dynamic Graph Masked Learning for Single-Cell RNA-seq Clustering

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.28459" target="_blank" rel="noopener">2606.28459</a>、作者：Jun Tang, Pengwei Hu, Sicong Gao, Jie Guo, Lun Hu, Xin Luo、日期：2026-06-26</div>

**技术总结**：scKDGM 是 single-cell RNA-seq clustering 方法。它用 graph-aware distribution preserving gene masking 扰动 cell identity，用 KAN-based TAKGCN encoder 学 masked-view representation，再用 mask-guided expression recovery 动态更新 cell graph，并用 cross-view contrastive learning 把恢复信号传回 topology；ZINB loss 处理 dropout/overdispersion。作者在 12 个 scRNA 数据集上报告平均 NMI/ARI 超过 10 个 baseline。

**为什么与你相关**：你现在在 Mus/Acomys RAG neuron 里想把 RAG 进一步分成两群，普通 Seurat clustering 已经不太清楚。动态 graph + masked learning 这种路线可以作为备选，尤其适合稀疏 scRNA/multiome 数据。

**强项**：针对 dropout、固定 KNN graph 和表达恢复脱节的问题；动态 graph 思路适合 injury-state continuum。

**限制**：只看 scRNA，不直接整合 ATAC；是否能分出 biologically meaningful RAG subclusters 需要 marker 和时间点验证。

**具体后续实验**：把 Mus/Acomys RAG-only cells 单独拿出来，用 scKDGM 或类似 masked graph representation 做 embedding；然后检查两群是否对应 Atf3-high early injury、Sox11/Klf6/Sprr1a-high regenerative persistence，及其 ATAC motif accessibility 差异。 总体判断：今天最值得先看的两篇是 DNA Language Models 和 PairSAE 。前者直接影响你是否把 DNA foundation model 纳入 ChromBPNet/ATAC 横评；后者适合 BDA 平台的结构模型解释层。蛋白设计方向最可操作的是 Two-Stage Fine-Tuning ，可以直接改成 sweet-protein controllable generation pipeline。 I noticed you haven’t viewed this scheduled task in a while. Would you like me to keep it running? 7月2日周四 8:34 ChatGPT 说：
