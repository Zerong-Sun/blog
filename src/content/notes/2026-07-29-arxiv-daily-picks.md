---
title: "arXiv 论文日报 · 2026-07-29"
date: "2026-07-29"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 29 日上午 ，arXiv q-bio 最新完整批次是 7 月 28 日，共 28 条记录 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 29 日上午 ，arXiv q-bio 最新完整批次是 7 月 28 日，共 28 条记录 。过去几天没有直接针对脊髓损伤、轴突再生、RAG neurons、ATAC-seq 或 ChromBPNet 的新专稿；本轮最强匹配集中于 跨状态蛋白结合体设计、单细胞扰动因果网络、RAG 靶基因筛选、跨研究细胞状态对齐，以及调控网络动力学建模 。

## 1. Chamaileon: Cross-Context Binder Design with Contextualized Modeling and Mixed Sampling

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.23518" target="_blank" rel="noopener">2607.23518</a>、作者：Hengyuan Cao、Shizhuo Cheng、Mingxuan Liu、Weicheng Huang、Yunhong Lu、Chenxi Cai、Yan Zhang、Min Zhang、日期：2026-07-26</div>

**技术总结**：Chamaileon 将传统的“单靶点、单构象”蛋白 binder design 扩展为跨多个靶点或多个构象状态的联合设计。模型以 In-Context Complex Co-Design（I3CD） 同时建模目标环境、蛋白序列和复合物结构，并在推理时采用 Mixture-of-Paths Sampling（MoPS） ，使同一条候选序列能够沿多个上下文采样路径优化。作者还建立了 CROSS benchmark，用于评价设计序列是否能适应不同靶点或同一靶点的不同构象景观；代码已公开。

**为什么与你相关**：这是本轮对 BDA 和甜味蛋白设计最直接的论文。甜味受体 T1R2/T1R3 可能存在不同构象状态，天然甜味蛋白也可能通过不同表面区域或结合模式激活受体。Chamaileon 的核心思想可把设计目标从“对一个静态受体结构生成 binder”推进到“设计能兼容多个受体模型、糖基化状态或构象状态的序列”。

**强项**：明确处理多状态与多靶点设计；联合生成序列和结构；MoPS 在缺乏高质量多构象配对数据时仍可运行；具有专门的跨上下文 benchmark，而不是只报告单一 docking 或结构置信度。

**限制**：目前主要是计算 benchmark，摘要没有证明多状态优势能转化为更高湿实验成功率；同一序列兼容多个上下文可能降低对任一单独状态的最优亲和力；甜味蛋白与典型短 binder 的尺寸、糖基化和激活机制存在差异；结果高度依赖所提供目标构象的可靠性。

**具体后续实验**：建立 Sweet-CROSS ：输入 T1R2/T1R3 的多个 AlphaFold/Boltz 构象、不同物种受体和可选糖基化状态；比较单构象 RFdiffusion 类设计、简单多构象平均打分和 Chamaileon-style mixed sampling。评价跨构象 interface contacts、序列可设计性、表达风险、候选多样性，以及某个候选是否只是过度适配单一受体模型。

## 2. Amortized Bayesian Causal Discovery of Extended Factor Graphs

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.22934" target="_blank" rel="noopener">2607.22934</a>、作者：Yichen Gu、Yuxuan Song、Weizhou Qian、Yixin Wang、Joshua Welch、日期：2026-07-24</div>

**技术总结**：作者提出 ABCDEFG ，一个面向大规模干预数据的摊销贝叶斯因果发现框架。它能够扩展到数千个节点，保证推断图严格无环，并允许部分干预靶点未知；模型输出的不是单一网络，而是经过校准的图后验分布。理论上，其最大后验估计可识别真实因果图所属的等价类；模拟数据中优于多种 score-based 和近似贝叶斯方法，应用于大规模单细胞扰动数据后，还恢复了已知并提出新的生长因子靶基因。

**为什么与你相关**：你的 ATF3–SOX11–KLF6 项目最终需要回答方向性问题：TF 是否驱动 enhancer accessibility、enhancer 是否驱动 RAG gene expression，以及不同物种中哪些边发生变化。ABCDEFG 比普通相关 GRN 或单一最优图更适合，因为它能够利用未来的 TF perturbation 数据，并明确输出每条调控边的不确定性。

**强项**：可扩展至大规模网络；处理未知干预靶点；严格保证无环；提供后验概率而非过度确定的单一网络；与 Perturb-seq 类数据结构直接匹配。

**限制**：从真实单细胞横断面数据推断的因果方向仍依赖模型假设；无环约束可能不适合真实 TF feedback loops；RNA-only 应用不能自动识别 enhancer 或 motif 介导的调控；等价类可识别不代表所有边方向均能唯一确定。

**具体后续实验**：先构建一个缩小的 RAG-ABCDEFG ，节点包括 ATF3、SOX11、KLF6、JUN、STAT3、SPRR1A、GAP43，以及候选 enhancer accessibility。把 injury、dpi、species 和未来 TF 过表达作为干预变量，比较 Mus 与 Acomys 的边后验概率。对 ATF3→SPRR1A、SOX11→axon-growth module 等关键边，优先验证“高后验且跨 bootstrap 稳定”的结果，而不是只使用单个最优网络。

## 3. SCTA: An Agentic Framework for Stable and Interpretable Target Gene Discovery from Single-Cell RNA Sequencing

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.23821" target="_blank" rel="noopener">2607.23821</a>、作者：Shuyu Chen、Chen Zhu、Ye Zhang、Yang Li、Qiqi Xie、Haohan Wang、日期：2026-07-26</div>

**技术总结**：SCTA 是一个面向单细胞靶基因发现的多 Agent 工作流。作者认为，靶点筛选的不稳定性通常不是来自某个单独算法，而是来自预处理、细胞群选择、差异表达、证据整合和生物学解释等连续决策。SCTA 因此将这些决策拆分给专门 Agent，并用结构化生物证据约束后续推理。在遗传性慢性胰腺炎案例中，完整证据整合版本在重复运行间获得了最稳定的靶基因选择，并恢复了已有研究支持的疾病机制。

**为什么与你相关**：你已有 Mus/Acomys、多个 dpi、RNA、ATAC、motif、peak–gene link 和 ChromBPNet 证据。直接把这些数据交给通用 Agent，容易因某次 cluster selection 或 DEG threshold 改变而产生完全不同候选。SCTA 的 decision-centric 设计适合 BDA 神经组学模块，也适合整理你的 21 个 ATF3–SOX11 候选基因。

**强项**：把分析决策显式拆解；强调重复运行间的稳定性；要求候选与结构化证据绑定；较容易追踪候选为何进入或退出最终列表。

**限制**：目前验证仅是一个代表性疾病案例；“与既有文献一致”可能偏向已知靶点并压低真正新颖候选；Agent 稳定不等于统计结论正确；没有直接整合 scATAC、跨物种 orthology 或序列模型。

**具体后续实验**：建立 RAG-Target-Agent ，把流程固定为：神经元选择→动物级差异分析→RAG module→ATAC peak→motif→ChromBPNet perturbation→peak–gene linkage→文献。进行 50 次不同随机种子和合理参数扰动，记录每个候选的 selection frequency。最终将候选分为“高稳定高证据”“高稳定低文献”和“参数敏感”三组，防止新颖 Acomys-specific genes 因知识库稀疏被自动排除。

## 4. TCellAlign: Cross-study T-cell Populations Alignment with Nomenclature-Guided Multi-Agent Workflow

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.24093" target="_blank" rel="noopener">2607.24093</a>、作者：Pengyu Xie、Rongjia Zhou、Zhilin Ou、Junyuan Zhang、Xiang Zhou、Xiaobo Sun、Jiaying Lu、Wenjing Ma、日期：2026-07-27</div>

**技术总结**：TCellAlign 将跨单细胞研究的细胞群标签标准化定义为一个有证据支撑的 alignment 问题。其多 Agent 流程包括文献检索、信息提取、标准命名映射和证据裁决，同时保留原论文的原始标签及依据。作者人工整理了 44 项研究、超过 700 万个细胞，覆盖健康、癌症、感染和炎症四类背景；在该 benchmark 上，TCellAlign 比单纯 ontology mapping 获得更好的语义一致性，同时保持转录组层面的细胞群一致性。

**为什么与你相关**：Mus 与 Acomys neuron labels 很可能并不一一对应；相同的 injury-responsive population 可能在不同物种、时间点或研究中被称为 injured neurons、RAG-high、stress-responsive 或 regenerative-like neurons。只依靠 label string 或 cluster marker 手工映射，容易把细胞类型与损伤状态混在一起。TCellAlign 提供了“原始标签—标准状态—证据”的三层设计。

**强项**：同时使用命名体系、文献和表达证据；保留原始研究语义；benchmark 规模较大且经过人工验证；适合跨研究 foundation-model 数据清理。

**限制**：当前只针对 T cells；神经元亚型具有复杂解剖、投射和状态标签，标准体系更不完整；表达一致性可能把趋同的 injury state 错当成同一基础亚型；LLM 裁决仍可能受到文献偏差影响。

**具体后续实验**：建立 RAG-NeuronAlign 表格，每个 cluster 同时记录原始 label、neuron subtype、injury state、dpi、species、marker、RAG score 和 ATAC motif evidence。首先不强迫 Mus/Acomys cluster 一一对应，而是分别计算“身份一致性”和“损伤状态一致性”，检验 Acomys RAG cells 是否与 Mus RAG cells 共享状态程序但来自不同基础 neuron subtype。

## 5. Continuous surrogates versus threshold Boolean networks for modeling Arabidopsis ISR gene regulation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.23289" target="_blank" rel="noopener">2607.23289</a>、作者：Gonzalo A. Ruz、日期：2026-07-25</div>

**技术总结**：论文在同一组九时间点、八个防御相关基因的数据上，比较连续模型与 threshold Boolean network。随机森林取得最佳单步连续数值误差，MLP 次之；但在二值状态和递归多步 rollout 中，Boolean network 能完全重现实验中的离散轨迹，MLP 也接近完美，而随机森林在长程滚动时明显累积误差。核心结论是：单步数值预测准确度与长期调控状态动力学的忠实度并不等价，连续 surrogate 和机制化离散网络应被视为互补工具。

**为什么与你相关**：你的 U、1、3、7、28 dpi 数据非常稀疏。用回归模型拟合表达量可能得到较低单步误差，却不能保证它能重现 RAG program 的启动、峰值和持续/退出过程。Boolean model 虽粗糙，但可能更适合比较 Mus 的短暂 RAG 与 Acomys 的持续状态。

**强项**：使用相同数据直接比较连续与离散模型；评价递归 rollout，而非只做一步预测；结果清楚展示局部准确度和全局轨迹忠实度之间的差异。

**限制**：只有八个植物防御基因和九个时间点；单作者研究，验证范围有限；二值化阈值会显著影响结果；植物 ISR 与神经损伤 RAG 网络并不具有直接生物学同源性。

**具体后续实验**：对 Mus/Acomys 分别建立三类模型：连续 ODE/MLP、三值网络（低/中/高）和 Boolean network。使用 leave-one-timepoint-out 与 recursive rollout，比较它们能否正确恢复 ATF3 早期激活、SPRR1A 延迟峰值和 28 dpi 状态。模型选择不能只看表达 RMSE，还应评价 RAG-state transition、峰值时间、状态持续时间和跨物种可迁移性。

## 本轮小结

**本轮结论**：本轮优先级非常明确： Chamaileon ：最接近你正在建设的多模型、目标条件蛋白设计平台，也能直接启发甜味受体多构象设计。 ABCDEFG ：最有潜力把 ATF3/SOX11/RAG 分析从相关网络推进到带不确定性的因果网络。 SCTA ：适合立即改造你现有的 RAG 候选基因筛选和 BDA Agent 工作流。 TCellAlign ：解决 Mus–Acomys 跨物种细胞身份与损伤状态混淆。 连续模型与 Boolean network 对比 ：适合你当前稀疏时间点的 RAG 动力学建模。 最新批次仍没有直接的 SCI、axon regeneration、ChromBPNet 或甜味蛋白专稿，因此本轮没有用低相关论文强行覆盖这些关键词。 星期四 8:40 ChatGPT 说：
