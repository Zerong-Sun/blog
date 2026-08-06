---
title: "arXiv 论文日报 · 2026-07-11"
date: "2026-07-11"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "genomics"
  - "neuro"
  - "ai-methods"
description: "截至 2026 年 7 月 11 日上午 ，arXiv q-bio 最新批次为 7 月 10 日 ，当天共有 8 条记录。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 11 日上午 ，arXiv q-bio 最新批次为 7 月 10 日 ，当天共有 8 条记录。最新一批没有直接针对 spinal cord injury、RAG neurons、ChromBPNet 或 enhancer grammar 的论文，因此本次优先选取过去约一周内与蛋白设计、跨队列组学、轨迹推断和机制建模最接近、且此前没有重复推荐的 5 篇。

## 1. UMA-Inverse: Ligand-Conditioned Protein Inverse Folding with a Distogram-Supervised Dense Pair Encoder

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07866" target="_blank" rel="noopener">2607.07866</a>、作者：William Sobolewski、日期：2026-07-08；7 月 10 日列入 q-bio</div>

**技术总结**：UMA-Inverse 是一个 ligand-conditioned inverse-folding 模型，目标是在给定蛋白骨架和完整配体几何的条件下生成适合该结合口袋的氨基酸序列。与 LigandMPNN 的稀疏图传播不同，它采用六层 PairMixer，通过 triangle multiplication 更新所有 residue–residue 和 residue–ligand atom pair，并增加 distogram 辅助监督；自回归解码器再通过位置特异的 pair-tensor readout 读取配体信息。模型仅约 330 万参数，在小分子、金属和核苷酸界面上的序列恢复率分别为 56.1%、55.1% 和 35.3%。绝对性能略低于作者按统一协议重跑的 LigandMPNN，但其配体信息可以传播到远离直接界面的残基，而 LigandMPNN 的配体信号会随图距离衰减。

**为什么与你相关**：这是本批次中最适合纳入 BDA 蛋白设计平台的新模型。甜味蛋白与 T1R2/T1R3 的作用并不一定等同于经典小分子口袋结合，但 UMA-Inverse 的 dense pair representation 为“受体界面条件下的序列设计”提供了清晰基线。对 glycoprotein 或配体结合蛋白设计，它也比完全不看配体的 ProteinMPNN 更接近功能约束。

**强项**：模型紧凑；代码和权重开放；重新统一评测了 LigandMPNN，避免直接照搬原论文数字；dense all-pairs encoder 能研究远程配体条件信息如何影响序列。

**限制**：当前恢复率仍低于 LigandMPNN，尤其是 nucleotide interface；interface recovery 不是结合亲和力或实验功能；Boltz-2 co-folding 只是计算验证；对于大范围蛋白–蛋白界面和 GPCR extracellular domain，架构是否有效尚不明确。

**具体后续实验**：在 BDA 中建立 ligand-conditioned inverse folding 横评：对固定的小分子结合蛋白口袋、金属结合位点以及甜味蛋白–受体界面局部结构，比较 UMA-Inverse、LigandMPNN 和普通 ProteinMPNN。评价 sequence recovery、Boltz-2 co-folding confidence、界面接触保持率、表面电荷、序列多样性，并重点测试 UMA-Inverse 的远程残基是否出现与配体身份相关的可解释变化。

## 2. SHIFT: Survival Prediction from Incomplete and Heterogeneous Genomic Data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07725" target="_blank" rel="noopener">2607.07725</a>、作者：Muhammet Sami Yavuz, Ayhan Can Erdur, Sabri Mustafa Kahya, Benedikt Wiestler, Jana Lipkova、日期：2026-07-04；7 月 10 日 cross-listed 至 q-bio</div>

**技术总结**：SHIFT 针对跨机构 genomics 数据中常见的结构性缺失问题：不同队列使用不同测序 panel，导致模型部署时部分基因特征根本不存在。它不要求只保留共同基因，也不在测试时补值，而是将每个 genomic feature 单独编码，通过 masked self-attention 和 feature-availability mask，只基于实际观测到的特征做预测；训练时再施加 variable-rate feature masking，模拟不同程度的 panel mismatch。作者在胶质母细胞瘤和肺鳞癌多队列外部验证中报告了较强的跨队列泛化，并发现纳入不完整队列训练有时反而能改善外部表现。

**为什么与你相关**：你在做 Mus 与 Acomys 的跨物种 multiome、ortholog projection 和不完整基因注释。虽然 SHIFT 的终点是肿瘤生存预测，但它处理的核心问题与你的数据高度相似：物种之间并不是所有 gene、peak、motif 和 ortholog 都能一一对应。它提示你不要简单丢弃所有不共有特征，而应显式建模 feature availability。

**强项**：不依赖测试时 imputation；允许不同样本拥有不同特征集合；适合多中心、多平台和跨 panel 数据；工程实现比强行构建统一完整矩阵更自然。

**限制**：论文是 patient-level genomic survival model，不是 single-cell/multiome；feature token 数目和峰级 ATAC 数据规模差异巨大；缺失机制在跨物种场景下不是随机的，未映射 enhancer 可能本身具有重要生物学意义。

**具体后续实验**：为 Mus/Acomys RAG 项目建立 availability-aware cross-species classifier。每个输入特征除 accessibility、motif score、ChromBPNet prediction 外，再加入 ortholog/peak successfully mapped 标记；比较三种方案：只用两物种共有特征、缺失值填零、SHIFT-style masked modeling。目标预测物种、dpi 或 RAG persistence state，并检查模型是否能利用 Acomys-specific regulatory elements，而不是被迫将它们全部删除。

## 3. Reliable mechanistic operator recovery with biologically-informed neural networks: principles for architecture and optimisation design

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07425" target="_blank" rel="noopener">2607.07425</a>、作者：Rebecca M. Crossley, Yuan Yin, Sarah L. Waters, Ruth E. Baker、日期：2026-07-08；7 月 9 日列入 q-bio</div>

**技术总结**：这篇系统研究 biologically informed neural networks，尤其是将微分方程约束嵌入神经网络、从稀疏噪声数据中恢复未知 constitutive operator 的可靠性。作者在一维 advection–diffusion–reaction PDE 上系统改变网络表达能力、学习率、data/PDE loss 权重和 batch size。结论不是“模型越大越好”：中等复杂度网络、适中的学习率、平衡的数据损失与方程损失，以及中等 batch size，通常更有利于稳定恢复真实机制。论文还提出在不知道 ground truth 时识别过拟合、优化不稳定和错误机制恢复的诊断方法。

**为什么与你相关**：你的 SCI/RAG 数据具有明确时间轴和空间轴，但目前分析主要是差异表达、轨迹和调控网络推断。BINN 思路可进一步用于学习 injury-response 的动态机制，例如 RAG-state activation、decay、细胞状态转移或沿 rostral–caudal 轴的信号扩散，而不是只拟合一条经验曲线。

**强项**：不是仅展示单个成功案例，而是系统分析失败模式；强调机制恢复与预测拟合不是一回事；对小样本、噪声生物数据尤其重要；给出可操作的优化原则。

**限制**：benchmark 是理想化的一维 PDE，不是 single-cell 数据；从 scRNA/multiome 推导连续动力学存在伪时间和采样偏差；错误的机制先验即使能拟合数据，也可能产生表面上合理的错误 operator。

**具体后续实验**：用你的 RNAscope/NeuN 定量数据构建简化的时空 RAG model：状态变量为 Sprr1a⁺/NeuN⁺比例或细胞数，输入为 dpi 和距损伤中心的位置，候选过程包括损伤诱导、时间衰减、空间扩散和物种特异 persistence。先在 bootstrap 数据上比较普通神经网络、预设参数 PDE 和 BINN，重点检查 Acomys 是否需要更慢的 decay operator，而不是单纯不同的初始激活幅度。

## 4. Trajectory Inference of Human Aging from Cross-Sectional DNA Methylation Data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.06583" target="_blank" rel="noopener">2607.06583</a>、作者：Chandan Gupta, Syed Haider, Pietro Liò、日期：2026-07-04；7 月 9 日列入 q-bio</div>

**技术总结**：这篇把跨年龄横断面 DNA methylation 数据转换为连续生成式轨迹。第一阶段使用 age-regularized VAE，将高维 CpG profile 压缩到按年龄有序的 latent manifold，同时保留可解码回 CpG 空间的生成桥梁；第二阶段用 regularized unbalanced optimal transport 建模 latent distribution 的连续运动，将 deterministic drift、随机扩散和非守恒质量变化整合起来。所谓质量变化可以容纳 survivorship bias、细胞流失和群体组成变化。模型在跨度 80 年的 pan-tissue 数据上进行插值，并从连续路径解码回具体 CpG 位点。

**为什么与你相关**：你的 Mus/Acomys 数据也是少数离散时间点的横断面取样，而不是同一个细胞被连续追踪。论文提供了一种比普通 pseudotime 更明确的框架：从 0、1、3、7、28 dpi 的状态分布学习连续动态，同时允许某些细胞状态扩增、消失或被选择性保留。

**强项**：显式区分 drift、diffusion 和 population mass change；可从 latent trajectory 解码回原始分子特征；适合只有离散时间截面的数据；对不平衡时间点和细胞数量变化有理论优势。

**限制**：chronological age 比 injury pseudotime 更接近单调过程；跨组织 methylation 数据与神经元 injury response 差异大；VAE latent space 中的连续路径不一定等同于真实 lineage；物种效应和 batch effect 可能被误解释为动力学。

**具体后续实验**：分别对 Mus 和 Acomys 的 RAG-only neurons 训练 time-regularized VAE，然后用 unbalanced OT 连接 U、1、3、7、28 dpi 分布。比较两物种的 drift speed、diffusion、RAG-state mass retention，并从路径解码 Atf3、Sox11、Klf6、Sprr1a、Gap43 及对应 ATAC gene activity，检验 Acomys 28 dpi 是持续沿 regeneration trajectory 前进，还是保留了较多早期 injury-state 细胞。

## 5. Collaborate to decorrelate in path space: Hamiltonian replica exchange transition interface sampling (HRETIS)

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07453" target="_blank" rel="noopener">2607.07453</a>、作者：Sina Safaei, Parham Rezaee, An Ghysels、日期：2026-07-08；7 月 9 日 cross-listed 至 q-bio</div>

**技术总结**：HRETIS 是面向复杂能量景观中稀有事件的路径采样方法。传统 transition interface sampling 容易被困在某一条路径，尤其当不同反应路径之间还存在与主反应坐标正交的能垒时。HRETIS 在 Hamiltonian replica-exchange 框架中引入 helper potential，并在多个 path ensemble 之间交换 Hamiltonian，从而提高连续路径样本之间的去相关和跨路径探索。作者在多个模型系统以及氨基酸穿越 DPPC 膜的粗粒化模拟中展示了更好的收敛和动力学估计。

**为什么与你相关**：对甜味蛋白–受体结合、蛋白药物结合和膜受体体系，仅靠静态 docking 或短 MD 很容易漏掉稀有的结合、解离和构象转换路径。HRETIS 更适合作为 BDA 平台中少数高优先级候选的高级验证层，而不是批量初筛工具。

**强项**：针对多路径和正交能垒；直接估计路径与动力学，而非只比较静态能量；可改善 path-space decorrelation；适合 drug binding/unbinding 和膜体系。

**限制**：计算成本和设置门槛远高于结构预测；需要合适的 interfaces、helper potential 和状态定义；目前示例不是蛋白–蛋白甜味受体体系；不适用于数千候选的高通量筛选。

**具体后续实验**：不建议一开始对完整 T1R2/T1R3 运行。先选一个结构较明确的小分子–蛋白或小型蛋白–受体局部模型，对常规 umbrella sampling、TIS 和 HRETIS 比较路径多样性与收敛。验证流程后，再挑 1–2 个天然甜味蛋白及最高优先级设计体，研究其界面接触形成/解离是否存在不同 pathway，而不是只比较 docking score。

## 本轮小结

**本轮结论**：最值得立即纳入现有工作的，是 UMA-Inverse 和 SHIFT 。前者可以直接加入 BDA 的 ligand/interface-conditioned inverse-folding 横评；后者为 Mus–Acomys 不完整 ortholog、peak 和基因集合提供了一种比“只取交集”更合理的建模思路。 神经损伤方向本批次没有直接的新 SCI/RAG 论文，但 BINN operator recovery 和 unbalanced-OT trajectory inference 分别可补你的机制动力学建模和离散时间点轨迹分析。 7月14日周二 8:38 ChatGPT 说：
