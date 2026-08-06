---
title: "arXiv 论文日报 · 2026-07-17"
date: "2026-07-17"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 17 日早晨 ，arXiv q-bio 最新完整批次是 2026 年 7 月 16 日，共 21 条：7 篇新投稿、5 篇 cross-list、9 篇更新稿 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 17 日早晨 ，arXiv q-bio 最新完整批次是 2026 年 7 月 16 日，共 21 条：7 篇新投稿、5 篇 cross-list、9 篇更新稿 。本批次没有直接命中甜味蛋白、脊髓损伤、RAG neuron、ATAC-seq 或 ChromBPNet 的专门论文，因此以下优先选择能够直接迁移到你的 Evo/DNA foundation model、损伤应答因果网络、跨物种神经数据预训练和 BDA 生物学 Agent 的工作，并避免重复前几轮已推荐的论文。 +1

## 1. Screening of Biosecurity Features in Metagenomic Data with Evo 2 Probes

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14070" target="_blank" rel="noopener">2607.14070</a>、作者：Jeremy Guntoro, Alexander Dack, Dylan Danno, Michaela Jančovičová, Križan Jurinović, Vanessa Smilansky、日期：2026-07-15 提交；7 月 16 日列入 q-bio</div>

**技术总结**：这篇研究冻结的 Evo 2 genomic foundation model 表征中，究竟有多少功能信号可以被非常轻量的下游模型读取。作者从 Evo 2 第 26 层提取激活，不微调主模型，仅训练线性 probe 或单头 attention probe。对抗菌药物耐药区域，mean-pooling 线性 probe 的 region-level ROC-AUC 为 0.888，attention probe 提升到 0.977；对细菌毒力的信号较弱但仍可解码，ROC-AUC 为 0.833。模型在模拟短 reads 上无需重新训练仍保持较强排序性能。作者还比较了 sparse autoencoder，发现其能提取部分可解释特征，但稳定性不及监督 probe。

**为什么与你相关**：这是今天最贴近你 ChromBPNet/调控序列项目的方法论文。它表明，与其直接大规模微调 DNA foundation model，可以先冻结 Evo 2，在你的 Mus/Acomys 2114 bp 序列上测试哪些 RAG、motif、物种和 enhancer-function 信号能够被轻量 probe 解码。这能低成本回答“Evo 2 是否真的为你的任务提供了超越 one-hot ChromBPNet 的信息”。

**强项**：计算成本低；不需微调大模型；同时测试线性可分性、attention pooling 和 SAE 可解释性；短 reads 测试说明表征对不完整输入有一定鲁棒性。

**限制**：AMR/毒力与神经 enhancer 调控相差很远；高分类 AUC 不代表模型学到了 motif grammar；attention probe 仍可能利用数据库或物种偏差；论文属于 hackathon 工作，数据切分和外部泛化需要更严格复核。

**具体后续实验**：建立 Evo2-RAG-Probe 。输入 Mus RAG DAR、Acomys native DAR、non-peak control 和 motif-scrambled sequences，冻结 Evo 2 后比较：mean-pool linear probe、attention probe、one-hot CNN 和 ChromBPNet hidden representation。任务包括物种分类、DAR/non-DAR、ATF3–SOX11 composite motif、linked/unlinked peak，以及 scramble 前后功能影响预测。尤其检查 probe 的 attribution 是否落在真实 motif，而不是背景序列组成。

## 2. Causal Discovery of Radiation Response Mechanisms in Human Cells

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.13994" target="_blank" rel="noopener">2607.13994</a>、作者：Ashka Shah, Rick Stevens、日期：2026-07-15</div>

**技术总结**：作者将辐射剂量率作为外部 perturbation，与 RNA-seq 基因表达共同建模，以 causal discovery 取代仅做单基因差异分析或 pathway enrichment。推断出的有向网络能够恢复已知 radiation-response pathways，并呈现出明显的结构特征：housekeeping genes 倾向具有较高入度，部分转录因子具有较高出度；网络还揭示了 stress response 与 triggered cell-death pathways 的层级组织。论文的核心不是提出新的测序技术，而是证明外部扰动变量可以帮助从转录组数据中区分方向关系与普通相关性。

**为什么与你相关**：你的 RAG 项目也具有明确外部 perturbation：损伤、时间点、物种，以及未来可能进行的 ATF3/SOX11/KLF6 过表达或 enhancer perturbation。该工作比纯相关 GRN 更接近你真正需要的问题：哪些 TF 或 enhancer 是 RAG program 的上游驱动因素，哪些只是损伤后的下游伴随变化。

**强项**：将明确扰动纳入因果图；关注 directed network；能够发现超出预定义 pathway 的多变量关系；stress-response 场景与 injury-response transcriptional program 有一定方法学相似性。

**限制**：主要输入是 bulk-like RNA expression，而不是 scRNA+scATAC multiome；因果方向高度依赖扰动设计和未测混杂假设；网络富集已知通路不等于每条边都可靠；辐射导致的细胞死亡网络与成熟神经元再生反应并不等同。

**具体后续实验**：构建 RAG-Causal ：外源变量设为 species、dpi 和 injury status；候选上游变量加入 TF activity、ATF3/SOX11/KLF6 motif burden、peak accessibility 与 ChromBPNet scramble Δlogcount；下游变量为 RAG module 和 individual RAG genes。先在 Mus 内部建立方向网络，再测试该网络能否预测 Acomys 28 dpi，避免把物种标签直接作为 shortcut。

## 3. TheBioCollection: Unified Pre-Training Scale LLM Corpus for Biology

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.08803" target="_blank" rel="noopener">2607.08803</a>、作者：Hyunjin Seo, Hyeon Hwang, Gyubok Lee, Jay Shin, Jimin Park, Taesoo Kim, Sanghoon Lee, Hongjoon Ahn, Sungjun Han, Sangwon Jung、日期：2026-07-09 首次提交； 2026-07-15 更新至 v2</div>

**技术总结**：TheBioCollection 将小分子、蛋白、基因组序列、细胞和 pathway 等异构生物数据库整理成统一的 526 亿 token 预训练语料，并为记录补充工具计算的生物性质和新的 instruction tasks。配套的 TheBioCollection-Eval 同时评估识别、生成、预测和跨域推理。在固定 Gravity-16B-A3B 架构下，使用该语料训练后，整体评测得分提高超过一倍，而且一般语言能力基本保留。其重点不是单一蛋白模型，而是使通用 LLM 能够跨 sequence、structure、cell 和 pathway 层级进行生物推理。

**为什么与你相关**：你的 BDA 平台目标不仅是调用蛋白模型，还需要 Agent 将文献、序列、结构、实验、表达系统和工艺信息连接起来。TheBioCollection 的数据组织和评测框架比直接使用普通网页语料更接近你需要的 biology-native research agent，也可作为设计 BDA benchmark 与数据 schema 的参考。

**强项**：跨蛋白、基因组、细胞和 pathway 多尺度整合；规模足以支持预训练；加入工具计算性质而非仅复制文本；有与语料匹配的跨域评测集。

**限制**：评测与训练语料同源，可能高估真实外部泛化；LLM 生物知识提升不等同于可靠的数值预测或蛋白生成；数据库错误、重复记录和物种偏倚会进入模型；是否完整开放数据及其许可需要进一步审查。

**具体后续实验**：不必重训 16B 模型。先借鉴它的 schema 建立 BDA-BioCollection-lite ，只覆盖甜味蛋白、蛋白结构模型、表达系统、糖基化、T1R2/T1R3 和实验数据。建立一套封闭评测：模型选择、候选排序依据、事实引用、跨模态证据一致性，以及面对未知候选时是否承认不确定性。

## 4. Leveraging unlabelled data for generalizable neural population decoding

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14086" target="_blank" rel="noopener">2607.14086</a>、作者：Ximeng Mao, Nanda H. Krishna, Avery Hee-Woon Ryoo, Matthew G. Perich, Guillaume Lajoie、日期：2026-07-15</div>

**技术总结**：论文提出 MOJO，将 spike-tokenizing neural model 的监督目标与 masked-autoencoder 自监督目标联合训练，使大量没有行为标签的神经活动数据也能参与预训练。作者在猴运动皮层、鼠多脑区神经记录和人类 ECoG 数据上测试，联合训练优于纯监督模型，提升在少标签和 few-shot 新 session 适配时尤其明显。自监督训练得到的 representation 还能更好地预测脑区和 spike statistics，显示模型没有只学习行为标签。

**为什么与你相关**：虽然这是电生理而非 scRNA/multiome，但它对你的 Mus–Acomys 神经数据具有直接的训练策略启发：大量细胞只有物种、时间和分子数据，真正可靠的 RAG 标签有限。可以先用 masked modeling 学习所有细胞的通用 representation，再用少量 RAG annotation、RNAscope 或功能表型进行监督微调。

**强项**：有效利用未标注数据；跨 session、物种和神经模态测试；适合 few-shot transfer；自监督表征具有一定可解释的附加信息。

**限制**：spike token 与基因/peak token 的统计结构不同；跨物种泛化可能主要来自共享的神经活动模式，而分子组学存在严重 ortholog 和 feature-space 不一致；masked reconstruction 容易优先学习高丰度 housekeeping signal，而忽略稀有 RAG state。

**具体后续实验**：对 Mus/Acomys neurons 做 Masked Multiome Pretraining ：分别 mask RNA genes、ATAC peaks 和 gene-activity features，联合学习细胞表示；之后仅用高置信 RAG/non-RAG 标签微调。与 Seurat PCA/WNN、普通 autoencoder 和完全监督分类比较，重点评估 Acomys 28 dpi few-shot RAG detection，以及 representation 是否保留 Atf3/Sox11/Klf6/Sprr1a 程序。

## 5. Activity Regeneration from Silent States in Neuronal Networks with Transient Synaptic Memory

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.14000" target="_blank" rel="noopener">2607.14000</a>、作者：Mozhgan Khanjanianpak, Alireza Valiadeh、日期：2026-07-15</div>

**技术总结**：这篇建立了带有限寿命突触的最小神经网络模型，研究网络完全沉默后为何仍可能重新产生活动。作者发现，第一次进入 silent state 时残留的突触构型，已经足以预测网络是彻底终止，还是会自发再生一个或多个活动周期。他们提出 Latent Excitatory Recruitment capacity，以能够被再次招募的新兴奋性神经元累积数量量化隐藏状态，并报告该指标几乎可以完美预测后续多周期动力学，而无需继续模拟网络。

**为什么与你相关**：该论文不是 axon regeneration，也不研究 RAG neurons；这里的 “regeneration” 指神经网络活动恢复。但其“表面静默状态中仍保存决定未来反应的隐藏配置”对你的损伤研究有概念价值：Mus 或 Acomys 在某时间点可能表现出相似的低表达状态，却因残留 chromatin accessibility、enhancer priming 或 TF-cofactor configuration 不同而具有完全不同的后续再生潜力。

**强项**：提出可从单一 snapshot 预测未来动力学的隐藏状态指标；模型机制清晰；代码和代表性数据可用；适合启发“转录静默但染色质预备”的分析。

**限制**：网络模型高度理想化；突触记忆不等同于染色质记忆；没有真实损伤、再生或单细胞组学数据；近乎完美的预测可能依赖模型构造，在生物数据中很难复制。

**具体后续实验**：定义 Latent RAG Recruitment score：在 RNA 已下降的细胞中，综合 ATF3/SOX11/KLF6 motif accessibility、ChromBPNet predicted activity、RAG enhancer accessibility 和低水平 TF expression。检验 7 dpi 或 28 dpi 中 RNA 表型相近的 Mus/Acomys 细胞，是否因该潜在 score 不同而表现出不同的 RAG-state persistence。

## 本轮小结

**本轮结论**：今天最值得立即处理的是 Evo 2 Probes 和 Causal Discovery of Radiation Response 。前者可用很低成本检验 genomic foundation model 是否值得加入你的 ChromBPNet 横评；后者能把损伤时间、TF、enhancer 与 RAG expression 从相关关系推进到有方向的假设。 最新批次仍没有直接的甜味蛋白、蛋白生成、SCI 或 ChromBPNet 新稿。蛋白方向今天不建议为了凑数重复推荐较旧论文；更合理的新增工作是借鉴 TheBioCollection ，完善 BDA 的跨尺度语料、数据 schema 和可验证评测体系。 I noticed you haven’t viewed this scheduled task in a while. Would you like me to keep it running? 7月18日周六 8:29 ChatGPT 说：
