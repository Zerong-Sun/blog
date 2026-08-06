---
title: "arXiv 论文日报 · 2026-08-03"
date: "2026-08-03"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "neuro"
  - "ai-methods"
description: "截至 2026 年 8 月 3 日上午 ，周末没有新的 常规发布，因此最新完整批次仍是 2026 年 7 月 31 日 。该批次的 q-bio 论文与核心方向匹配度较低，但 cs.。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 8 月 3 日上午 ，周末没有新的 常规发布，因此最新完整批次仍是 2026 年 7 月 31 日 。该批次的 q-bio 论文与核心方向匹配度较低，但 cs.LG 中出现了几篇可直接迁移到蛋白生成、候选筛选、分子性质学习和 BDA 工作流的新论文。以下五篇均于 7 月 30 日提交、7 月 31 日进入 recent 列表 ，并按对你当前工作的实际价值排序。 +1

## 1. APO: Unsupervised Atomic Policy Optimization for 3D Structure Prediction of Atomic Systems

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28553" target="_blank" rel="noopener">2607.28553</a>、作者：Shentong Mo、Yatao Bian、日期：2026-07-30</div>

**技术总结**：APO 将三维原子结构预测重新定义为无监督策略优化问题。传统 flow-matching 或 preference-optimization 方法通常需要实验结构坐标作为监督信号，而 APO 不依赖真实参考结构，而是在同一输入下生成一组候选构象，再使用双重奖励进行组内相对优化：一个基于候选相似性矩阵特征分解的结构模式奖励，用于强化生成分布中的主导、可重复结构模式；另一个是热力学稳定性奖励，用来排除物理上不合理的候选。作者报告其在晶体与抗体结构预测 benchmark 上超过若干监督基线，并通过“拉直”概率流路径减少推理步骤。

**为什么与你相关**：这是本轮最接近你的蛋白设计方向的论文。甜味蛋白、结合蛋白和人工纳米结构候选通常缺少真实目标结构或实验偏好标签，APO 的思路允许利用结构模型自身产生的候选集合和物理评价器进行自校正。它也可作为 BDA 中“生成模型后训练”的独立模块，而不必重新训练整个 backbone。

**强项**：不需要新蛋白的实验坐标标签；可将结构一致性和物理稳定性同时作为奖励；方法原则上能附加到不同 flow-based 结构模型；在抗体数据上的结果说明它至少覆盖了复杂蛋白结构，而不只是小分子晶体。

**限制**：“组内主导结构模式”不一定是真实构象，也可能只是模型共有偏差；热力学奖励的可靠性取决于能量模型；抗体结构预测不同于 de novo binder generation；摘要没有展示湿实验验证，也没有证明对糖基化、柔性 loop 或多构象蛋白有效。

**具体后续实验**：在 BDA 中选取 brazzein、monellin 或一个小型结合蛋白 scaffold，针对同一序列生成 16–64 个候选结构。比较原始 flow model、仅稳定性奖励、仅结构模式奖励和 APO 双奖励版本。评价指标包括自洽性、AlphaFold/Boltz 回折一致性、Rosetta 能量、二硫键几何、构象多样性和已知突变体排序。尤其需要加入“错误但高度一致”的 decoy，检验 APO 是否会强化模型共识错误。

## 2. Oracle-Budgeted Molecular Optimization with Short-Term Graph Memory

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28437" target="_blank" rel="noopener">2607.28437</a>、作者：Jiannan Yang、Veronika Thost、Xiang Ling、Tengfei Ma、日期：2026-07-30</div>

**技术总结**：该论文研究昂贵 oracle 调用次数受限时，如何决定“哪些候选值得真正评价”。作者提出短期图记忆模块：每轮生成器提出候选后，一个在线更新的图神经网络 surrogate 根据此前已评价分子预测候选效用，只把最有希望的子集送入真实 oracle。该模块不改变原生成器架构或原有更新规则，只负责分配查询预算。在标准分子优化 benchmark 中，它在不增加 oracle 次数的情况下提高 top-10 得分，并在 1,000 次调用的紧预算下对四种生成器均有收益。

**为什么与你相关**：这与 BDA 的实际计算瓶颈高度一致。蛋白序列生成本身便宜，但 Boltz/AlphaFold multimer、Rosetta relax、docking、MD 和实验表达评估都很昂贵。相比让每个生成器独立且盲目地调用 oracle，短期 surrogate memory 可以跨轮次学习“哪些候选在当前设计任务上值得继续计算”。

**强项**：不要求更换现有生成模型；严格在固定 oracle 预算下比较；分析了不同生成器的探索范围和原生反馈利用能力；适合做成平台级共享组件，而非某个模型专属功能。

**限制**：论文使用的是小分子图；蛋白序列和三维复合物的表示更复杂；在线 surrogate 容易在早期少量偏置样本上过拟合；过强预筛可能造成 mode collapse，淘汰结构新颖但预测不确定的候选；节省 oracle 次数不等于节省全部计算，因为 surrogate 仍需持续训练。

**具体后续实验**：构建 Protein Short-Term Memory ：每轮生成 500–1,000 条候选，只允许 20–50 条进入结构预测。surrogate 输入可组合 PLM embedding、长度、净电荷、二硫键数、低复杂度、快速 ESMFold 指标和生成模型来源。候选选择采用“预测均值 + 不确定性奖励”，保留至少 20% 探索配额。比较随机选择、静态 XGBoost、在线 surrogate 和多样性约束 surrogate 在相同 Boltz/AlphaFold 调用预算下的 top-k 成功率。

## 3. Semi-Supervised Learning for Molecular Graphs via Ensemble Consensus

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28304" target="_blank" rel="noopener">2607.28304</a>、作者：Rasmus Tirsgaard、Laurits Fredsgaard、Marisa Wodrich、Mikkel Jordahn、Mikkel N. Schmidt、日期：2026-07-30</div>

**技术总结**：作者提出一种不依赖分子数据增强的半监督学习方法。常见图像半监督方法依靠“增强后标签不变”，但分子中微小结构改变可能使性质显著变化，因此难以定义安全增强。该方法让多个模型分别处理未标注数据，并通过 ensemble consensus objective 约束预测一致性。作者在多种分子数据集、任务和 GNN 架构上发现，加入共识训练不仅提高预测准确率，还降低校准误差；经过这种训练的单个 ensemble 成员，在大多数测试中甚至超过传统监督训练的完整 ensemble。

**为什么与你相关**：甜味蛋白和糖蛋白的可靠实验标签很少，但无标签序列、结构和天然分泌蛋白数据很多。其核心思想可迁移为多模型共识式蛋白半监督学习：让 sequence model、structure model 和理化性质模型在无标签候选上建立可校准共识，而不是通过随机残基替换制造可能改变功能的“伪增强样本”。

**强项**：避免依赖难以保证标签不变的数据增强；适用于不同任务和 GNN backbone；同时改善准确率和 calibration；提示半监督共识可以将 ensemble 知识蒸馏到单模型，降低最终推理成本。

**限制**：多个模型可能共享同一种数据偏差，共识并不等于正确；小分子图上的结论不能直接迁移到蛋白；如果各模型在家族外数据上同时失效，共识损失可能加强错误伪标签；论文没有处理 assay provenance 或蛋白同源泄漏。

**具体后续实验**：对 SweetBench-MT 建立 sequence、structure 和理化性质三个分支，只使用少量有甜度、表达量或稳定性标签的蛋白监督训练，再对大量天然分泌蛋白和设计候选施加共识约束。测试时必须使用 family-held-out split。将候选划分为“高共识高置信”“高共识低置信”和“模型分歧”三类；模型分歧较大的候选应优先进入实验，而不是直接被排除，因为它们的信息增益可能最高。

## 4. TopoFormer: Topology Meets Attention for Graph Learning

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28259" target="_blank" rel="noopener">2607.28259</a>、作者：Md Joshem Uddin、Astrit Tola、Cuneyt Gurcan Akcora、Baris Coskunuzer、日期：2026-07-30</div>

**技术总结**：TopoFormer 通过 Topo-Scan 将图按照节点或边的 filtration 分解成较短的有序拓扑 token 序列，再交给 Transformer 建模。与传统 persistent homology 不同，它避免显式计算昂贵的 persistence diagrams，同时保留从局部 motif 到全局图结构的多尺度模式。作者给出了拓扑编码稳定性的理论保证，并报告其在图分类和分子性质预测任务上达到或超过多种 GNN 与拓扑方法，同时保持可预测、可并行的计算开销。

**为什么与你相关**：这篇可以同时迁移到两个项目。蛋白方向可将残基接触图或蛋白–受体界面转换成多尺度拓扑 token；调控组学方向则可用于 TF–motif–peak–gene 异构网络，识别跨物种保留的局部调控 motif 和全局网络组织。它比简单 GNN 更适合表达“局部复合 motif + 远程 enhancer–gene 连接”的组合结构。

**强项**：同时捕获局部与全局拓扑；比完整 persistent-homology pipeline 更易并行；可直接接入 Transformer；既有理论稳定性分析，也有分子性质 benchmark。

**限制**：filtration 的定义会强烈影响结果；图拓扑保留不代表生物功能保留；静态图无法自然表示 dpi、细胞状态或构象动态；摘要中的分子 benchmark 不能证明其能处理大型蛋白图或异构调控网络。

**具体后续实验**：在 Mus 和 Acomys 中分别建立 TF–peak–gene 图，边权包括 motif score、ATAC accessibility、ChromBPNet scramble effect 和 peak–gene linkage。按边权阈值形成 filtration，并用 Topo-Scan 生成网络 token。任务设置为预测某个 peak 是否属于 RAG-associated regulatory module，以及 Mus 模块能否在 Acomys 中匹配。与普通 GNN、motif-count baseline 和 sequence-only ChromBPNet embedding 比较。

## 5. LEDGERMIND: Provenance-Constrained Multimodal Agentic Reasoning with a Structured Evidence Ledger

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28374" target="_blank" rel="noopener">2607.28374</a>、作者：Enjun Du、Hange Zhou、Chenxu Du、Siyi Liu、Zirong Chen、Ziyu Zheng、Yongqi Zhang、日期：2026-07-30</div>

**技术总结**：LedgerMind 不再只用最终答案准确率评价多模态 Agent，而是把整个推理轨迹表示成由证据约束的状态机。工具输出首先被规范化到 Structured Evidence Ledger；后续结论只能引用仍处于 active 状态的 ledger entries；实体和数值需分别验证；修复操作被限制为有类型的状态转移，不能凭空加入工具未返回的内容。系统还使用三层 grounding protocol、按问题复杂度分配推理路径的 dispatcher，以及事件触发的验证与修复机制。作者报告它可减少无证据中间推理、表面有引用但实体不匹配的“phantom grounding”、简单问题上的过度推理，以及修复阶段的错误放大。

**为什么与你相关**：这是对 BDA 科研 Agent 最直接的架构参考。你的平台需要整合生成模型、结构预测、motif、ChromBPNet、单细胞表达、peak–gene link 和文献；如果 Agent 只输出一个候选排名，无法知道结论来自哪个模型、哪个版本或哪个实际结果。结构化 evidence ledger 可以让每条“ATF3–SOX11 enhancer 调控某基因”或“某甜味蛋白候选值得合成”的结论绑定到具体证据。

**强项**：将证据来源限制写入推理状态，而不是只在输出后检查引用；可以定位中间步骤错误；特别关注数字、实体和修复过程中的错误传播；适合多工具科研工作流。

**限制**：原论文是通用多模态问答，而非科学发现；“证据来自工具”不代表工具输出本身正确；ledger 可能使流程过度保守，不利于提出真正新颖的机制假说；它解决 provenance 和 faithfulness，但不解决统计显著性、因果性或数据质量。

**具体后续实验**：为 BDA 定义统一证据对象，包括 model_version 、 input_id 、 seed 、 metric 、 value 、 uncertainty 、 dataset_split 和 source_file 。任何候选推荐必须引用至少一条生成证据、一条结构/功能证据和一条风险或反证证据。对 RAG 候选则要求绑定 peak ID、motif hit、ChromBPNet WT/scramble、RNA effect、peak–gene link 和物种映射。随后人为植入错误实体、错位数值和失效模型版本，测试 ledger 是否真正阻止错误结论传播。

## 本轮小结

**本轮结论**：本轮优先级如下： APO ：最直接涉及无实验结构标签条件下的蛋白三维模型优化。 Short-Term Graph Memory ：最适合降低 BDA 中昂贵结构和功能 oracle 的调用成本。 Ensemble Consensus ：适合甜味蛋白“小标签、大量无标签数据”的现实条件。 TopoFormer ：可用于蛋白界面图，也可迁移到跨物种 TF–peak–gene 网络。 LedgerMind ：适合建设可审计、证据可追踪的科研 Agent 层。 最新批次仍没有直接针对 脊髓损伤、轴突再生、RAG neurons、单细胞 multiome、ATAC-seq、ChromBPNet 或 enhancer grammar 的新稿。因此本轮的主要新增价值来自蛋白设计平台侧： 无监督物理对齐、有限 oracle 预算分配、无标签数据利用和可审计证据链 。 I noticed you haven’t viewed this scheduled task in a while. Would you like me to keep it running? 星期二 8:15 ChatGPT 说：
