---
title: "arXiv 论文日报 · 2026-07-14"
date: "2026-07-14"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "genomics"
  - "neuro"
  - "ai-methods"
description: "截至 2026 年 7 月 14 日早晨 ，arXiv q-bio 最新公开批次为 7 月 13 日 。该批次中最贴合你方向的是一篇可变长度蛋白生成论文；。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 14 日早晨 ，arXiv q-bio 最新公开批次为 7 月 13 日 。该批次中最贴合你方向的是一篇可变长度蛋白生成论文；最近几天仍没有直接针对 spinal cord injury、RAG neurons、ChromBPNet 或 enhancer grammar 的新稿，因此其余名额优先选择 7 月 8–10 日提交或修订、可直接迁移到你现有项目的方法论文。 +2 +2

## 1. Variable-Length Generative Protein Design via Generalized Poisson Flow

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.09039" target="_blank" rel="noopener">2607.09039</a>、作者：Chaoran Cheng, Zhanghan Ni, Yanru Qu, Yuxin Chen, Ruihan Guo, Jiajun Fan, Ge Liu、日期：2026-07-10 提交；7 月 13 日进入最新列表</div>

**技术总结**：这篇提出 Generalized Poisson Flow（GPFlow），解决现有 diffusion/flow 蛋白生成模型通常必须在采样前指定长度的问题。GPFlow 将蛋白长度变化建模为非齐次广义 Poisson process，通过学习 rate function 联合生成长度和分子表示，并给出联合多模态分布恢复与 KL divergence 上界。作者在蛋白结构生成、序列生成、motif scaffolding 和 peptide co-design 上进行测试，覆盖欧氏、离散和黎曼空间；结果显示其不仅能恢复真实长度分布，在无条件结构设计、序列分布拟合和若干 motif scaffolding 任务上也优于对应的固定长度基线。

**为什么与你相关**：这篇最适合直接加入 BDA 蛋白生成横评。甜味蛋白设计目前往往从 brazzein、monellin、thaumatin 等天然长度出发，但真正的最优 scaffold 长度未必已知。GPFlow 允许长度、骨架和功能约束共同探索，可避免人为固定长度导致设计空间过早收缩。

**强项**：同时覆盖 sequence、structure、motif scaffolding 和 peptide co-design；长度不是外部 oracle；有明确概率建模与理论保证；适合测试新骨架和插入/缺失型设计。

**限制**：计算指标中的 designability 不等于甜味或表达成功；长度自由度可能增加无效候选比例；摘要尚未显示其是否在湿实验中验证；甜味蛋白的小型、富二硫键 scaffold 可能超出训练分布。

**具体后续实验**：建立 Sweet-GPFlow benchmark：分别以 brazzein、monellin 和 thaumatin 的关键二硫键、表面正电区域或候选受体接触 motif 为条件，允许模型自动选择长度。与固定长度 RFdiffusion/sequence-flow baseline 比较 unique designable hits、二硫键几何保持率、表面电荷、Boltz/ESMFold confidence、聚集风险和 T1R2/T1R3 界面评分。

## 2. Causal ASCEND: Scalable Two-tier Causal Discovery on High Dimensional Multi-omics Data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.04527" target="_blank" rel="noopener">2607.04527</a>、作者：Stephen Asiedu, David Watson、日期：2026-07-05 首次提交； 2026-07-10 更新至 v2</div>

**技术总结**：ASCEND 是面向高维 multi-omics 的两层因果发现框架。它利用生物系统中“上游调控变量 → 下游响应变量”的已知层级，不再对所有变量进行无差别条件独立检验。其 divide-and-conquer 策略为每个下游变量动态维护 ancestral conditioning set，从而把传统方法容易出现的指数级组合爆炸降为多项式复杂度。作者在模拟和真实生物数据中报告，ASCEND 在祖先关系方向识别、因果精度和运算效率方面优于若干 GRN inference 方法。

**为什么与你相关**：你的 RAG 调控项目天然存在层级：ATAC peak、motif、ChromBPNet perturbation 和 TF activity 属于相对上游；Sprr1a、Gap43、Bdnf、Adcyap1 等表达与 RAG-state 属于下游。ASCEND 比普通相关网络或单纯 peak–gene correlation 更适合检验“哪些调控特征可能是祖先原因”。

**强项**：强调方向性而非相关性；适合高维 multi-omics；能利用已知生物层级减少搜索空间；v2 刚于 7 月 10 日更新。

**限制**：两层结构可能过于简化，真实 enhancer–TF–gene 系统常有反馈和中介变量；条件独立检验对单细胞稀疏性、批次效应和样本量敏感；推断出的方向仍不能替代 CRISPR 或 enhancer perturbation。

**具体后续实验**：构建 RAG-ASCEND ：上游层放入 ATF3/SOX11/KLF6 motif、peak accessibility、ChromBPNet WT logcount、scramble Δlogcount、TF module activity；下游层放入 RAG score 和各 RAG genes。分别在 Mus 3/7 dpi 与 Acomys 3/7/28 dpi 运行，重点检查 Acomys 28 dpi 中哪些上游变量仍被推断为 Sprr1a/Gap43 module 的祖先。

## 3. UMA-Inverse: Ligand-Conditioned Protein Inverse Folding with a Distogram-Supervised Dense Pair Encoder

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07866" target="_blank" rel="noopener">2607.07866</a>、作者：William Sobolewski、日期：2026-07-08</div>

**技术总结**：UMA-Inverse 是 ligand-conditioned inverse-folding 模型，在给定蛋白骨架和完整配体几何的条件下生成序列。它用六层 PairMixer 和 triangle multiplication 维护 dense residue–residue、residue–ligand pair representation，并通过 distogram 辅助任务监督几何学习；自回归解码时再读取位置特异的 pair tensor。模型约 330 万参数，在小分子、金属和核苷酸界面的 sequence recovery 分别达到 56.1%、55.1% 和 35.3%。绝对恢复率低于统一协议重跑的 LigandMPNN，但其配体身份信息能够传播到远离直接结合位点的残基。

**为什么与你相关**：对你的 BDA 平台而言，它是一个很合适的 ligand/interface-conditioned inverse-folding baseline。虽然甜味蛋白–T1R2/T1R3 是蛋白–蛋白界面而不是标准小分子口袋，但 dense pair encoder 的思想适合研究界面条件如何影响远程稳定化残基和整体序列。

**强项**：模型小；开放代码、权重和演示；统一重跑 LigandMPNN，比较较为透明；适合分析 ligand information 在蛋白内部的远程传播。

**限制**：整体准确度仍低于 LigandMPNN；sequence recovery 不等于亲和力或功能；当前主要面向小分子、金属和核苷酸，而非大型蛋白–蛋白界面；Boltz-2 计算验证不能替代实验。

**具体后续实验**：在固定骨架条件下比较 UMA-Inverse、LigandMPNN 和 ProteinMPNN：一组使用真实小分子/金属口袋作为正控制，另一组截取甜味蛋白–受体预测复合物的局部界面作为探索任务。除 sequence recovery 外，增加 interface contact retention、远程残基变化、表面电荷和 co-folding confidence。

## 4. SHIFT: Survival Prediction from Incomplete and Heterogeneous Genomic Data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07725" target="_blank" rel="noopener">2607.07725</a>、作者：Muhammet Sami Yavuz, Ayhan Can Erdur, Sabri Mustafa Kahya, Benedikt Wiestler, Jana Lipkova、日期：2026-07-04；7 月 10 日 cross-list 至 q-bio.GN</div>

**技术总结**：SHIFT 针对跨队列 genomics 中不同测序 panel 造成的结构性特征缺失。它将每个 genomic feature 独立编码，通过 masked self-attention 和 feature-availability mask，只利用样本实际拥有的输入；训练时使用 variable-rate feature masking 模拟不同程度的 panel mismatch。作者在胶质母细胞瘤和肺鳞癌的多队列外部验证中发现，该方法可以用单一模型处理不同特征集合，并优于若干删减共有特征或测试时插补的方案。

**为什么与你相关**：Mus–Acomys 跨物种比较同样存在结构性缺失：部分基因没有可靠 ortholog，部分 peaks 无法投射，部分 enhancer 只在一个物种中存在。SHIFT 提醒你不要只保留两物种共有特征，因为这样会系统性丢掉 Acomys-specific regulatory information。

**强项**：显式建模 feature availability；不依赖测试时 imputation；允许不同样本拥有不同特征集合；适合跨队列、跨 panel 和潜在的跨物种任务。

**限制**：原始任务是患者级 survival prediction，不是 single-cell 或 peak-level multiome；物种特异元素不是普通“缺失值”；数十万 ATAC peaks 会使标准 self-attention 成本过高；缺失模式可能与生物学标签高度相关，容易产生 shortcut。

**具体后续实验**：建一个 Mus/Acomys availability-aware 模型，每个 enhancer 特征除 accessibility、motif score 和 ChromBPNet score 外，再加入 mapped/unmapped 、orthology confidence 和 assembly quality。比较三种策略：仅取交集、缺失填零、SHIFT-style mask，观察谁能更稳健地预测 RAG persistence，同时保留 Acomys-specific enhancer 的贡献。

## 5. Bayesian Learning of Distance Metrics Beyond RMSD for Biomolecule Alignment, Clustering, and Domain Identification

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07352" target="_blank" rel="noopener">2607.07352</a>、作者：Saumyak Mukherjee, Gerhard Hummer、日期：2026-07-08</div>

**技术总结**：这篇提出 Bayes-optimal RMSD（BRMSD）。传统 RMSD 对全部原子等权，容易让 flexible loop 或无序区主导整体距离，而功能核心的差异被稀释。BRMSD 通过最大化 Bayesian posterior，联合优化 per-atom weights 和结构平均；参数 σ 控制从经典等权 RMSD 到聚焦刚性核心的连续过渡。作者将其实现为开源 Python 包，支持结构对齐、指定结构域对齐、轨迹平滑、soft K-means 构象聚类和刚性结构域识别，并在 SND3 和 adenylate kinase 的 MD 数据上测试。

**为什么与你相关**：BDA 中多个结构 oracle 或多构象模型输出不能只用全局 RMSD 比较。对甜味蛋白而言，更重要的往往是二硫键核心、受体结合表面和关键 loop 是否稳定，而不是所有残基平均差多少。

**强项**：直接解决全局 RMSD 被高柔性区域支配的问题；可用于 AF/Boltz 多构象、MD trajectory 和设计体 clustering；提供开源工具；功能区域权重可以更符合实际设计需求。

**限制**：它是分析指标，不是生成或性质预测模型；Bayesian 学到的刚性核心未必就是功能核心；目前只在两个 MD 系统上展示；需要已有结构 ensemble 才能使用。

**具体后续实验**：对天然甜味蛋白和 AI 候选生成多构象 ensemble，分别计算全局 RMSD、自动 BRMSD、受体界面限定 BRMSD 和二硫键邻域 BRMSD。将这些指标与 DynaMode/RMSF、pLDDT 和 docking score 联合，区分“整体柔性但功能核心稳定”与“关键界面本身不稳定”的候选。

## 本轮小结

**本轮结论**：判断 最值得立即阅读的是 GPFlow 和 Causal ASCEND 。GPFlow 是这几天真正新增、且能直接扩展 BDA 生成模型覆盖面的工作；ASCEND 则可以把你现有的 ATAC、motif、ChromBPNet 和 RAG expression 从相关性分析推进到层级化因果假说。 本批次没有直接命中 spinal cord injury、axon regeneration 或 ChromBPNet 的新论文。与神经项目最实际的切入点是先用 ASCEND 处理 enhancer/TF→RAG gene 的方向关系，再用 SHIFT-style availability modeling 处理 Mus–Acomys 不完整映射。 7月15日周三 9:01 ChatGPT 说：
