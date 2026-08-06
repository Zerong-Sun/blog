---
title: "arXiv 论文日报 · 2026-07-22"
date: "2026-07-22"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 22 日 ，arXiv q-bio 最新完整批次为 7 月 21 日，共 23 条记录 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 22 日 ，arXiv q-bio 最新完整批次为 7 月 21 日，共 23 条记录 。本批次没有直接针对 spinal cord injury、axon regeneration、RAG neuron、ChromBPNet 或甜味蛋白的专门新稿；最贴合的新工作集中在 single-cell foundation model 横评、DNA–TF 结合能建模、蛋白表达可开发性、跨队列转录组可靠性和 GRN 动态稳定性 。

## 1. Harmonised benchmarking of foundation models for single-cell and spatial transcriptomics reveals context-dependent generalisation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.17227" target="_blank" rel="noopener">2607.17227</a>、作者：Sally Chen, Roxana Zahedi, Lucy Chhuo, Ricky Nguyen, Marjan BaghGolshani, Amin Beheshti, Mark Grosser, Min Yang, Nona Farbehi, Nigel Lovell, Ahmadreza Argha, Fatemeh Vafaee, Youqiong Ye, Hamid Alinejad-Rokny、日期：2026-07-19</div>

**技术总结**：这篇在统一框架下横评六种 single-cell / spatial foundation models：Nicheformer、CellPLM、scGPT-spatial、GenePT、scELMo 和 Novae，覆盖 scRNA-seq、空间转录组和 Perturb-seq。评测任务包括零样本与持续预训练后的聚类、监督注释、marker-gene concordance 和 perturbation prediction。结果显示不存在全任务占优的模型：expression-trained cell transformer 更擅长细胞身份任务，空间/图模型更好保留组织结构，语言衍生的 gene embeddings 在部分 perturbation-response 指标上有竞争力；模型排名还会随模态、预处理、tokenization、先验、domain shift 和指标变化。

**为什么与你相关**：这篇几乎就是你 BDA 横评思想在 single-cell 领域的正式实现。它直接提醒你：不能只比较一个数据集上的 ARI 或准确率，而应分别测试 Mus→Acomys、早期→晚期 dpi、RNA→ATAC、未见 neuron subtype 和 perturbation-response 泛化。

**强项**：横跨多个模态和任务；明确区分 zero-shot、continued pretraining 和 supervised evaluation；结论强调 biological generalisation，而不是只看模型规模或单一 leaderboard。

**限制**：摘要未显示专门的神经损伤或跨物种 benchmark；细胞类型注释能力不一定等同于稀有 RAG-state 识别；不同模型的输入预处理和 tokenization 很难做到完全等价。

**具体后续实验**：建立 RAG-FM-Benchmark ，比较 scGPT、Geneformer/scFoundation 类模型、scVI、Seurat PCA/WNN 和简单监督模型。至少设置四类严格 split：跨动物、跨 dpi、Mus→Acomys、跨 neuron subtype；任务包括 RAG classification、RAG module recovery、future-timepoint prediction 和 RNA→ATAC gene-activity prediction。

## 2. The energy landscape of DNA-binding proteins along the genome

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.17753" target="_blank" rel="noopener">2607.17753</a>、作者：Alessandro Pandolfi, Riccardo Beccaria, Guido Tiana、日期：2026-07-20</div>

**技术总结**：作者建立了包含蛋白结构、DNA 结合位点和结合能的数据集，训练一个模型分别学习蛋白–DNA 界面的 invariant latent representation 与 DNA sequence representation，再组合预测结合自由能。模型验证后被用于计算 PU.1 沿哺乳动物染色体滑动时的 energy profile，从而预测稳定结合区，并分析结合位点的稳定性与动力学可达性。

**为什么与你相关**：你目前的 FIMO 和 ChromBPNet 主要回答“motif 是否存在”“序列是否支持可及性 profile”，但未直接建模 TF–DNA binding free energy。这篇提供了一个从 motif occurrence 进一步走向“同一个 motif 在不同序列背景中为何结合强弱不同”的路线，对 ATF3–SOX11 composite motif 和 enhancer grammar 很有价值。

**强项**：同时使用蛋白界面结构和 DNA 序列；输出连续能量景观，而不是简单二分类；能够区分稳定性与 kinetic accessibility。

**限制**：当前示例是单个 TF PU.1；ATF3–SOX11 属于潜在复合结合体系，蛋白–蛋白协同会增加复杂度；预测自由能不等于细胞内 occupancy，因为还受染色质、竞争因子和共因子影响。

**具体后续实验**：对 ATF3、SOX11 以及候选复合界面分别建立结构条件的 sequence-energy model。先在你已有的 660 个 composite hits 上计算能量，再比较 ChromBPNet WT logcount、motif-scramble Δlogcount、ATAC accessibility 和跨物种保留率。重点寻找“FIMO 分数相近，但预测结合能和 ChromBPNet effect 差异很大”的 peaks，这些最可能体现真实 sequence context / enhancer grammar。

## 3. Preference-based Antibody Expression Ranking: Scaling with Large-scale Weak Supervision

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.16263" target="_blank" rel="noopener">2607.16263</a>、作者：Josh Qixuan Sun, Morteza Babaie, Wenyang Hou, Mark Crowley, David Young、日期：2026-06-29 首次提交；2026-07-21 列入 q-bio recent；已接收 ICML 2026</div>

**技术总结**：这篇针对蛋白表达标签稀缺的问题，将少量定量 expression data 与大规模弱正监督结合。作者把 DPO 适配到 protein language model，引入 union-masked log-likelihood approximation 和基于 IMGT 的 alignment，以处理可变长度抗体序列；训练数据包括 1,254 条有定量标签序列和约 400 万条 camelid-derived 弱监督序列，方法在多数表达排序指标上超过基线。

**为什么与你相关**：甜味蛋白设计同样存在“功能序列少、真正表达量标签更少”的问题。该工作说明可以把少量表达实验与大量弱标签结合，而不必等待几千条精确表达数据。对你的 BDA 平台，expressibility 应作为独立目标，而不是生成后才临时检查。

**强项**：面向 ranking 而非绝对回归，更符合候选筛选；能利用数量极大的弱监督数据；处理可变长度序列；已通过 ICML 2026 接收。

**限制**：抗体的序列结构、IMGT 对齐和表达规律具有强领域特异性；“来自免疫反应的序列”只是弱正标签，不等于高表达；甜味蛋白跨多个不相关家族，难以直接使用统一 alignment。

**具体后续实验**：建立 SweetExpr-Rank ：精确标签使用你未来测得的可溶表达量和纯化回收率；弱监督可来自天然分泌蛋白、PDB 中成功表达的小型二硫键蛋白、已有 recombinant sweet proteins，以及文献中明确表达成功的突变体。比较 pairwise preference learning、普通回归、ESM embedding + XGBoost 和简单理化规则，采用 protein-family-held-out split 防止序列泄漏。

## 4. Evaluating Conformal Reliability of Pathway-Level Transcriptomic Signatures Under Cross-Cohort Shift in Sepsis Mortality Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.17405" target="_blank" rel="noopener">2607.17405</a>、作者：Pratyush Kumar Shukla, Manveer Singh Tib, Siddhant Garg、日期：2026-07-19</div>

**技术总结**：作者整合四个独立 whole-blood transcriptomic cohorts，共 936 名患者和 248 个死亡事件，在 leave-one-cohort-out 设置中比较 gene-level、pathway-level 和 hybrid representations，并使用 logistic regression、随机森林、XGBoost 和 LightGBM。除 AUROC/AUPRC 外，还评估 conformal prediction、校准、selective prediction 和 Pathway Stability Index。结果显示 gene/hybrid features 通常判别能力更强，但 pathway-level representation 在跨 cohort 转移、置信度可靠性和生物学稳定性方面更稳。

**为什么与你相关**：你的 Mus/Acomys RAG 分析也有明显 domain shift。单个基因可能受注释、测序深度和物种影响，而 pathway/module-level representation 可能更容易跨物种迁移。这篇尤其提醒你：不要只报告分类准确率，还要报告跨物种校准和“不确定时是否知道自己不确定”。

**强项**：使用真实外部 cohort shift，而非随机 train/test split；同时评价 discrimination、calibration 和 uncertainty；直接比较 gene、pathway 和 hybrid representation。

**限制**：是 bulk blood transcriptomics，不是单细胞神经数据；pathway 聚合可能掩盖关键 TF 或 enhancer 的物种特异作用；GO/KEGG 等通路对 axon regeneration 的覆盖可能过于粗糙。

**具体后续实验**：建立三个 RAG predictor：single-gene、RAG/pathway module、hybrid。使用 Mus 训练、Acomys 测试，并做反向测试；除 AUROC 外，报告 calibration error、conformal coverage、abstention 后准确率和 module stability。模块应包括 RAG、axon growth、stress/apoptosis、neuronal identity 和 inflammatory response，防止模型把一般 stress 当作 regeneration。

## 5. Feedback-mediated circulation and persistence of stochastic fluctuations in gene regulatory circuits

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.17743" target="_blank" rel="noopener">2607.17743</a>、作者：Nashita Rahman, Mintu Nandi, Sudip Chattopadhyay, Suman K. Banik、日期：2026-07-20</div>

**技术总结**：这篇构建两节点 TF feedback motif 的理论框架，研究激活与抑制回路如何控制随机波动。在 linear noise approximation 下，作者定义了由 loop closure 特异产生的 cyclic noise ：它表示波动在调控回路中循环传播的部分，其符号与大小决定反馈是放大还是抑制单节点噪声。反馈还会改变稳态自相关的衰减，从而影响波动持续时间。

**为什么与你相关**：你的 ATF3–SOX11 研究目前重点是复合 motif 和平均表达，但两个 TF 的反馈结构可能影响的不只是均值，还包括细胞间异质性和 injury-state persistence。Acomys 的差异可能表现为相似平均表达、但更持久或更稳定的 TF-state 波动。

**强项**：明确区分噪声来源与反馈循环产生的噪声；同时分析 variance 和 temporal persistence；模型足够简洁，可用于形成可检验的机制假说。

**限制**：只有两节点且基于线性噪声近似；真实 RAG 网络包含更多 TF、共因子和染色质反馈；你的数据是离散时间点的不同细胞，不能直接观测单细胞时间自相关。

**具体后续实验**：先在 Mus/Acomys RAG cells 中比较 ATF3、SOX11、KLF6 module 的均值、方差、协方差和 dropout-corrected dispersion。再用两节点正/负反馈模型拟合 ATF3–SOX11 联合分布，判断 Acomys 28 dpi 是否更符合噪声衰减较慢或反馈放大的状态。若后续可做 live reporter 或重复短间隔采样，再直接检验 temporal persistence。

## 本轮小结

**本轮结论**：今天最值得立即阅读的是： Single-cell foundation model harmonised benchmark ：可直接指导你的 BDA/RAG 横评如何设计； DNA-binding protein energy landscape ：可能把 ATF3–SOX11 分析从 motif presence 推进到 sequence-context-dependent binding energy； Antibody expression ranking ：对小数据甜味蛋白表达预测有高度可迁移的方法价值。 本批次仍没有直接的 SCI、axon-regeneration 或 ChromBPNet 新论文，因此不建议为了凑齐“神经损伤专稿”而降低相关性标准。 7月23日周四 8:29 ChatGPT 说：
