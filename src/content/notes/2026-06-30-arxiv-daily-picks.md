---
title: "arXiv 论文日报 · 2026-06-30"
date: "2026-06-30"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "neuro"
  - "ai-methods"
description: "今天最新批次主要是 2026-06-29 new listing；其中 q-bio 显示 9 篇 new、5 篇 cross-list、8 篇 replacement。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天最新批次主要是 2026-06-29 new listing；其中 q-bio 显示 9 篇 new、5 篇 cross-list、8 篇 replacement。真正贴合你方向的不是 SCI/axon regeneration 专稿，而是蛋白结构模型解释、蛋白生成、single-cell perturbation、蛋白进化/epistasis、gene-expression-to-phenotype 图学习。 +1

## 1. PairSAE: Mechanistic Interpretability from Pair Representations in Protein Co-Folding

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27440" target="_blank" rel="noopener">2606.27440</a>、作者：Giosue Migliorini, Aristofanis Rontogiannis, Grigori Guitchounts, Nicholas Franklin, Axel Elaldi, Olivia Viessmann、日期：2026-06-25</div>

**技术总结**：这篇针对 Boltz-2 这类 pairformer/结构生物学 foundation model 的可解释性问题。传统 sparse autoencoder 主要处理 token/sequence embedding，但 pair representation 是二维 pairwise tensor，直接做 SAE 会有二次复杂度和概念混杂。PairSAE 先用 N-mode SVD 把 pairwise tensor 压缩成 token-wise interaction roles，再训练 SAE，让同一组 token-level features 同时 decode sequence 和 pair representation。作者在 PLINDER protein-ligand complexes 的 Boltz-2 activation 上验证，得到的特征能对应 UniProt annotation，并能预测 Boltz-2 affinity。

**为什么与你相关**：你的 BDA 平台后续不能只“跑结构预测”，还需要判断结构模型为什么给某个候选高分。甜味蛋白/糖蛋白设计尤其依赖表面电荷、结合界面、二硫键和局部 interaction geometry；PairSAE 给的是解释 Boltz-2/类 AlphaFold 模型内部 pair representation 的工具路线。

**强项**：直接处理 pair representation，而不是硬套 sequence SAE；和 protein-ligand affinity、结构概念、UniProt annotation 有连接；对解释 docking/structure oracle 偏差有价值。

**限制**：目前只在 Boltz-2 activation 和 PLINDER protein-ligand 场景验证；不直接生成蛋白；解释出的 latent feature 是否稳定迁移到甜味受体 T1R2/T1R3 或小型甜味蛋白还未知。

**具体后续实验**：把 brazzein、monellin、thaumatin 以及 AI-generated sweet protein 候选输入 Boltz-2/类似结构模型，抽取 pair representation，用 PairSAE 思路看哪些 latent feature 对预测 affinity 或关键界面残基最敏感；再把这些 feature 加入 BDA 候选打分。

## 2. Two-Stage Fine-Tuning for Protein Sequence Generation with Targeted Amino-Acid Composition

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27939" target="_blank" rel="noopener">2606.27939</a>、作者：Violeta Basten-Romero, Rubén Muñoz-Tafalla, Anna María Díaz-Rovira, Bertran Miquel-Oliver, Isaac Filella-Merce, Víctor Guallar、日期：2026-06-26</div>

**技术总结**：这篇做的是可控 protein language model generation。目标不是直接设计某个功能，而是让生成序列匹配指定 amino-acid composition，同时保持合理序列统计和多样性。方法是两阶段：先在 in-domain protein dataset 上 domain-adaptive fine-tuning，再用 anchored reference model 做 reward-weighted RL fine-tuning。作者报告 FT 能把平均氨基酸组成拉近目标，而 RL 能进一步满足 FT 单独难以满足的具体组成约束，并且不明显损害 sequence quality。

**为什么与你相关**：甜味蛋白设计里，氨基酸组成不是最终目标，但 pI、带电残基比例、Cys pattern、疏水性、低免疫原性、表达友好性都属于“可控生成约束”。这篇可以直接转化成你 BDA 平台中的 controllable generation baseline。

**强项**：工程路线清楚；FT + reward-weighted RL 的框架容易复现；适合低标签场景下先控制 composition/property，再接结构和功能筛选。

**限制**：AA composition 是弱约束，不能保证折叠、甜味、受体结合或糖基化；synthetic feed protein 和甜味蛋白的目标函数差异很大。

**具体后续实验**：把目标从 AA composition 改成 sweet-protein profile：高 pI/表面正电窗口、Cys/disulfide pattern、长度区间、低疏水聚集风险、ESMFold pLDDT、novelty。先用小型 PLM 做 FT，再用 reward-weighted RL 生成一批候选，和 ProtGPT2/ProGen2 baseline 横评。

## 3. PerturbCellRL: Verifier-Guided Reinforcement Learning for Single-Cell Perturbation Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27752" target="_blank" rel="noopener">2606.27752</a>、作者：Dongxia Wu, Mingyu Li, Yuhui Zhang, Anurendra Kumar, Emma Lundberg, Serena Yeung-Levy, Emily B. Fox、日期：2026-06-26</div>

**技术总结**：PerturbCellRL 把 single-cell perturbation prediction 看成 verifier-guided generative alignment。它不是只让生成细胞在 population-level distribution 上像真实扰动，而是用四类 cell-level verifier 做 reward：Pearson top-k similarity、RMSE top-k proximity、DE Spearman、Pathway activity。作者在 genetic 和 chemical perturbation benchmark 上显示，RL post-training 能提高 reward-aligned metrics 和 held-out metric，同时 population-level 表现仍接近 SOTA。

**为什么与你相关**：你的 RAG neuron 项目最终会走向“ATF3/SOX11/KLF6 等 TF perturbation 是否能诱导 regeneration-like state”。这篇的价值在于它把 perturbation prediction 从“表达分布拟合”推进到“由生物 verifier 检查的可控预测”，非常适合构造 RAG-score / pathway-score。

**强项**：reward 设计比单纯 MSE 更接近生物问题；能加入 pathway activity；适合 CRISPRi/OE 实验前的 in silico prioritization。

**限制**：依赖已有 perturbation generator 和高质量 benchmark；pathway verifier 的质量决定结果；没有直接解决 chromatin accessibility 或 enhancer perturbation。

**具体后续实验**：定义 RAG-verifier：RAG gene module score、Atf3/Sox11/Klf6 target enrichment、axon-regeneration pathway activity、cell-type identity preservation、stress/apoptosis penalty。用 Mus/Acomys injury scRNA/multiome 训练或评估一个 perturbation generator，排序 Atf3/Sox11/Klf6 单独和组合扰动。

## 4. Towards coevolution-aware ancestral sequence reconstruction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27942" target="_blank" rel="noopener">2606.27942</a>、作者：Alya Zeinaty, Leonardo di Bari, Saverio Rossi, Pierre Barrat-Charlaix, Francesco Zamponi, Martin Weigt、日期：2026-06-26</div>

**技术总结**：这篇改进 ancestral sequence reconstruction。传统 ASR 常假设位点独立，容易忽略决定蛋白结构、稳定性和功能的 epistatic constraints。作者把标准 phylogenetic inference 和 Direct Coupling Analysis 结合，保留逐位点祖先不确定性，同时用 extant protein families 学到的 residue-residue coupling 约束候选祖先序列。它还用 DCA evolutionary sampler 建 forward-evolution benchmark，并在 beta-lactamase 和 DNA-binding domain 上展示 coevolution-aware ASR 能给出更符合系统发育且统计上更像天然蛋白家族的候选 ensemble。

**为什么与你相关**：甜味蛋白/糖蛋白设计常常缺少大规模功能标签，但同源家族和进化约束仍可利用。对 monellin、thaumatin-like proteins、brazzein-like scaffolds 这类小家族，ASR + DCA 可以帮助找“更稳定、更表达友好、更接近功能祖先状态”的候选。

**强项**：把 phylogeny 和 coevolution/epistasis 合并；输出 ensemble 而不是单一 MAP；适合做稳定化和功能保守性分析。

**限制**：需要足够深和干净的 MSA；DCA 对小家族/强偏倚序列会不稳；不能直接预测甜味强度。

**具体后续实验**：对 thaumatin-like 或 brazzein-like protein family 做 MSA + ASR，比较普通 MAP-ASR、posterior sampling、DCA-constrained ensemble 的 ESMFold pLDDT、二硫键几何、表面电荷和表达风险；挑稳定性最好的祖先/半祖先序列做改造模板。

## 5. GRAFT: Biological Graph and Hypergraph Benchmarks for Linked Gene Expression and Phenotypic Trait Prediction in Arabidopsis thaliana

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.27413" target="_blank" rel="noopener">2606.27413</a>、作者：Manuel Serna-Aguilera, Vanshika Jindal, Fiona L. Goggin, Jiamei Li, Aranyak Goswami, Alexander Bucksch, Suxing Liu, Khoa Luu、日期：2026-06-25</div>

**技术总结**：GRAFT 是一个 Arabidopsis 的 gene-expression-to-phenotype benchmark，把 gene expression profile 和 phenotypic trait measurements 连接起来，用于 phenotype prediction 和 interpretable graph learning。作者强调现有数据集很少把同一批样本的表达和多类型表型系统链接起来；GRAFT 提供 multimodal gene information、heterogeneous trait data，并包含 biologically informed hypergraph baseline 来验证 gene-trait association。

**为什么与你相关**：虽然是植物，不是神经损伤，但任务形式非常贴合你现在的问题：从 expression / regulatory features / graph structure 推断 phenotype。你的 Acomys vs Mus 项目本质上也需要把 RAG program、ATAC accessibility、motif grammar、ortholog conservation 和功能恢复表型连接起来。

**强项**：强调 gene-trait linkage 和 interpretable graph/hypergraph；适合作为你构建 RAG phenotype benchmark 的模板；比纯 DE analysis 更接近机制模型。

**限制**：物种和组织不相关；目前不是 single-cell/multiome；也不含 ATAC motif grammar。

**具体后续实验**：仿照 GRAFT 做 RAG-GRAFT ：节点为 genes、enhancers、TF motifs、cell states、timepoints、species；边为 nearest/link gene、motif occurrence、orthology、co-accessibility、ChromBPNet perturbation effect。目标预测 Acomys-like regeneration score 或 RAG persistence score，输出可解释的 TF-enhancer-gene 组合。 7月1日周三 8:52 ChatGPT 说：
