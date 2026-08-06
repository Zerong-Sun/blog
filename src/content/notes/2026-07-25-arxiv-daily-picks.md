---
title: "arXiv 论文日报 · 2026-07-25"
date: "2026-07-25"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 25 日上午 ，周末尚无新批次，因此最新完整批次是 7 月 24 日的 q-bio，共 19 条记录 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 25 日上午 ，周末尚无新批次，因此最新完整批次是 7 月 24 日的 q-bio，共 19 条记录 。本批次没有直接针对脊髓损伤、RAG neuron、ChromBPNet 或甜味蛋白的新稿；以下优先选择 7 月 21–23 日提交、此前未推荐过，并且最能直接改进你的 BDA 横评、蛋白候选评价和 Mus–Acomys 数据分析 的五篇。

## 1. Auditing pretraining contamination in single-cell foundation model benchmarks

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20572" target="_blank" rel="noopener">2607.20572</a>、作者：Sarwan Ali、日期：2026-07-21</div>

**技术总结**：这篇提出 scContam，用来检查 single-cell foundation model 的评测数据是否已经出现在预训练语料中。方法结合两种信号：一是用 MinHash 构造每个细胞的基因集合指纹，与明确记录的预训练数据进行匹配；二是使用基于模型损失的 membership-inference audit。作者在 Geneformer、scGPT 和 UCE 等模型及四个 scIB benchmark 上发现，PBMC 3k 和 CELLxGENE 人胰岛图谱存在很高的预训练重叠证据，而预训练截止日期之后发布的 AIDA v2 和 Tahoe-100M 没有检测到重叠。受污染细胞的 embedding 也比 donor-matched clean cells 更紧密，表明 contamination 可能虚增 zero-shot 表现。

**为什么与你相关**：这是本轮对你的 BDA/RAG benchmark 最重要的论文。你若用公开 Mus、Acomys、神经损伤或蛋白数据横评 foundation models，必须先判断评测序列或细胞是否已被模型见过。否则所谓“跨物种泛化”可能只是预训练记忆或分布重叠。

**强项**：区分 instance memorization 和 distribution-level contamination；提供每细胞审计；包含明确的 post-cutoff 阴性对照；直接证明污染会改变 embedding 几何。

**限制**：目前主要检查 gene-set-level 重叠，不能完全识别经过过滤、重注释或部分重合的数据；作者只有一人，工具需要独立复现；没有覆盖 scATAC/multiome 和蛋白模型。

**具体后续实验**：为 RAG-FM-Benchmark 增加数据来源审计。所有数据按动物、研究、发布日期和数据库来源记录；将 public datasets、你自己的 unpublished cells 和 post-cutoff datasets 分开评分。报告模型在“可能见过”“确认未见过”和“私有数据”三组上的性能差异，而不是只给一个总 AUROC。

## 2. Graph Learning on Ensembles of Cyclic Peptides: An Investigation of Molecular Ensemble Modeling

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.21561" target="_blank" rel="noopener">2607.21561</a>、作者：Aaron Feller、Kris Deibler、Maxim Secor、日期：2026-07-23</div>

**技术总结**：论文提出 EnsembleEGNN，用于从多个构象而非单一静态结构预测环肽性质。模型先使用共享的等变图神经网络分别编码各构象，再通过 Set Attention 汇总整个 conformational ensemble。预训练目标包括 masked token recovery、噪声坐标重建和原子对距离重建。在 CREMP-CycPeptMPDB 上，从零训练的 ensemble 模型几乎失效，但经过 ensemble 预训练后达到 R 2 = 0.477 ；与序列 BERT 联合训练后进一步达到 R 2 = 0.538 、Pearson r = 0.737 。

**为什么与你相关**：甜味蛋白、环肽及受体调节肽的功能常由构象分布决定，而不是某个最低能量构象。该工作说明 BDA 不应只保存一份 AlphaFold/Boltz 结构，而应支持“候选序列—构象 ensemble—性质预测”的独立赛道。

**强项**：显式编码热力学构象集合；sequence 和 ensemble structure 可以互补；预训练消融清楚地说明 ensemble 数据需要专门的表示学习。

**限制**：目前是短 workshop 论文；只在环肽数据上验证；构象集合的质量受采样方法影响；预测性质不等于甜味活性、表达量或受体结合。

**具体后续实验**：在 BDA 中选天然环肽、线性肽及候选甜味肽，分别构建 1、5、20 和 50 个构象的 ensemble。比较 sequence-only、single-conformer EGNN 和 EnsembleEGNN 对溶解性、稳定性、通透性及受体界面 proxy 的预测，并评估性能提升是否值得增加构象采样成本。

## 3. Foundation-model-guided radiogenomic discovery linking cancer genomes to cancer scans

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20583" target="_blank" rel="noopener">2607.20583</a>、作者：Frederik Hauke、Jeremias Krause、Patrick Wienholt 等、日期：2026-07-22</div>

**技术总结**：这篇将 Evo 2 对每个体细胞突变给出的 zero-shot severity score，与相同患者影像中提取的 radiomic phenotype 联系起来。在三个 TCGA 队列共 340 名患者中，作者先把突变严重度汇总到基因层面，再控制总突变负担，寻找基因分数与影像特征之间的关联。在透明细胞肾癌队列中，方法恢复了已知 driver，并得到 46 个通过 FDR 阈值、但不在常规癌症基因 panel 中的候选基因。

**为什么与你相关**：这篇提供了一个很适合 Mus–Acomys 项目的跨尺度范式： foundation-model sequence score → gene/regulatory-element aggregation → 组织或功能表型 。你可以将 Evo 2/ChromBPNet 序列分数汇总到 enhancer–gene module，再与 RNAscope、神经元比例、损伤距离或功能恢复指标关联。

**强项**：不需要针对特定癌种微调 Evo 2；将基因组预测和独立影像表型结合；能够筛出低突变频率、传统频率法无法处理的候选。

**限制**：仍是相关性发现而非因果验证；样本总量有限；影像特征可能受肿瘤大小、组织组成等混杂；Evo 2 severity score 的生物含义并非完全透明。

**具体后续实验**：建立 RAG-regulomics-to-phenotype 分析：将 peak accessibility、ATF3–SOX11 motif、ChromBPNet WT/scramble effect 和跨物种保守性聚合到基因或 TF module；再与 Sprr1a⁺/NeuN⁺细胞比例、dpi、距损伤中心和物种关联。必须加入 GC、peak strength、cell number 和测序深度等协变量。

## 4. HierarchicalDAEW: Domain-Aware Edge-Weighted Graph Convolution with Evidential Uncertainty for Multi-Section Spatial Gene Expression Prediction from H&E Histology

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20896" target="_blank" rel="noopener">2607.20896</a>、作者：Kritanu Chattopadhyay、Soumya Chatterjee、Ondrej Krejcar、Debotosh Bhattacharjee、日期：2026-07-23</div>

**技术总结**：HierarchicalDAEW 用双层图结构从 H&E 预测空间基因表达。第一层 spot graph 将边区分为组织域内、组织域间和边界边，使模型显式处理组织异质性；第二层 gene graph 则融合 STRING 蛋白互作和组织特异共表达，将 landmark genes 的预测传播到更大的基因 panel。模型还使用 evidential uncertainty 输出置信区间。在六张人类 Visium 切片和十三种 baseline 上，作者报告更高的表达相关性，并用多随机种子和位置捷径负对照验证结果。

**为什么与你相关**：你未来若将 RNAscope、IF、组织位置和 multiome 联合分析，需要区分损伤核心、边界和远端组织，而不能假设所有空间邻居关系相同。该论文的 domain-aware edges 很适合表示 lesion core–boundary–intact tissue 的不同连接逻辑。

**强项**：显式建模组织边界；结合 gene-network prior；输出经过校准的不确定性；包含防止位置 shortcut 的负对照。

**限制**：原始任务是 H&E→Visium，而不是单细胞神经损伤；STRING prior 偏向研究充分的人类基因；不确定性校准可能无法覆盖跨物种 domain shift；空间邻近仍不等于调控或细胞通信。

**具体后续实验**：在你的 RNAscope/IF 切片上将区域分成 lesion core、边界和远端，并建立 domain-aware spatial graph。输入可包括 Sprr1a、ATF3、NeuN 信号和组织位置，目标预测其他 RAG genes 或 ATAC-derived module。必须比较普通距离图和 domain-aware graph，并检查模型是否在损伤边界处降低置信度。

## 5. Plausibility-Driven Prioritization of Candidate Biomedical Annotations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20163" target="_blank" rel="noopener">2607.20163</a>、作者：Emanuele Cavalleri、Miad Alavinezhad、Dario Malchiodi、Marco Mesiti、日期：2026-07-22</div>

**技术总结**：该论文研究如何在大量自动生成的 biomedical annotations 中优先选择最值得专家审查的候选。作者先基于知识图谱 embedding 训练 relation-specific binary classifiers，再用 community-based negative sampling 提高负例质量。最终的 plausibility score 不只使用分类置信度，还同时考虑分类器可靠度和同一实体对之间其他可能成立的语义关系。在五个大型 biomedical knowledge graphs 上，改进的负采样使 balanced accuracy 平均提高 5.8%，plausibility measures 也优于单纯 classifier confidence。

**为什么与你相关**：你目前有大量 motif-linked、nearest-gene 和 ChromBPNet high-impact 候选，但不可能逐一人工读文献。该框架可用于优先排序“ATF3/SOX11 motif → enhancer → gene → regeneration phenotype”这类候选关系，决定哪些值得首先人工核查和做实验。

**强项**：不把高模型概率直接等同于可信注释；使用关系特异 classifier；考虑同一实体对之间的多种合理关系；保留专家作为最终决策者。

**限制**：知识图谱中缺失或错误关系会传播到 plausibility score；研究较少的 Acomys genes 会系统性低分；社区负采样可能仍把未知真关系当作负例；不能代替 enhancer perturbation。

**具体后续实验**：构建一个小型 RAG-KG ：节点包括 TF、motif、peak、gene、pathway、物种和 injury phenotype；边来自 FIMO、ChromBPNet、peak–gene link、orthology 和文献。使用 plausibility ranking 对 top 100 候选排序，但保留“novelty channel”，避免所有缺少文献的 Acomys-specific 候选都被淘汰。

## 本轮小结

**本轮结论**：最值得立即处理的是： scContam ：直接决定你的 single-cell foundation model 横评是否可信； EnsembleEGNN ：适合扩展 BDA 的构象 ensemble 与环肽评价模块； Evo 2 radiogenomics ：提供从序列模型预测连接到组织表型的可迁移框架。 本轮仍没有直接的 SCI、axon-regeneration、RAG-neuron 或 ChromBPNet 新稿。与神经项目最实际的新增方向，是采用 contamination-aware benchmark、空间边界图模型和 sequence-score-to-phenotype aggregation ，而不是重复推荐较旧的泛 single-cell 方法。 7月26日周日 8:14 ChatGPT 说：
