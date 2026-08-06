---
title: "arXiv 论文日报 · 2026-07-31"
date: "2026-07-31"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 31 日早晨（北京时间） ，arXiv 最新可核实的 q-bio 完整批次是 7 月 30 日，共 10 篇 ；。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 31 日早晨（北京时间） ，arXiv 最新可核实的 q-bio 完整批次是 7 月 30 日，共 10 篇 ；这一批没有直接命中 spinal cord injury、axon regeneration、RAG neuron、single-cell multiome、ATAC-seq、ChromBPNet、enhancer grammar 或甜味蛋白。下面因此采用“最近三天的新稿 + 对现有项目可迁移性”进行筛选，并避免重复昨日已经分析的论文。 +1

## 1. Q-Steer: Action-Value Guidance for Molecular Policy Optimization

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.26391" target="_blank" rel="noopener">2607.26391</a>、作者：Xinyu Wang、Jinbo Bi、Minghu Song、日期：2026-07-29</div>

**技术总结**：Q-Steer 针对分子生成强化学习中的延迟奖励问题：模型逐 token 生成 SMILES，但只有完整分子生成后才能调用性质 oracle 获得奖励，因此优化器很难判断哪些中间动作真正促成了高分结果。作者离线训练并冻结一个 prefix–action value scorer（PAVS-Q），估计在当前部分 SMILES 后选择某个候选 token 的预期最终收益，并在采样时将标准化 value bonus 加到生成 logits 上。Q-Steer 不改变原优化器和在线 oracle 预算；在 PMO23、两种分子语言模型和四种优化器的八组组合中，它均提高 valid-unique 综合得分，平均增益约为 0.033–0.049。打乱 action value 会降低性能，说明收益来自具体动作指导，而非简单的 prefix-level bias。

**为什么与你相关**：虽然实验对象是 SMILES 而非蛋白序列，但 delayed-reward 问题在蛋白设计中更严重：序列生成需要数百次 residue decision，而结构预测、结合评分、表达预测和 MD 等 oracle 只能在完整候选生成后执行。Q-Steer 提供了一条不重新训练整个生成模型、而是在推理时加入“局部动作长期价值”的路线，适合接入 BDA 平台中的蛋白序列生成器。

**强项**：与具体 policy optimizer 解耦；不增加在线 oracle 调用数；在多个 backbone–optimizer 组合中取得一致提升；包含 shuffled-action 和 prefix-broadcast 等机制对照，较好地证明了 action-specific guidance 的必要性。

**限制**：SMILES token 的局部语义与蛋白残基不同；离线 value scorer 的训练本身需要大量已评分轨迹；固定在线 oracle 数并不等于固定总计算量，因为 PAVS-Q 训练和候选 token 评分增加了额外成本；小分子 benchmark 的成功不能直接证明其能改善长蛋白、界面 binder 或甜味蛋白设计。

**具体后续实验**：建立 Protein-Q-Steer 原型。以一个现有 causal protein LM 为 policy，将部分蛋白序列及候选下一残基输入 value scorer，预测最终候选的综合 BDA 分数。第一阶段只用廉价 oracle：ESM likelihood、二级结构一致性、预测溶解性、聚集风险和 AlphaFold/ESMFold designability。比较普通采样、beam search、整序列 reward optimization 和 Q-Steer，在相同完整结构预测调用预算下评价有效候选率、多样性与 top-k 成功率。

## 2. Knowledge before Reasoning: EC-Reason-Bench, a Training-Free Diagnostic Benchmark for LLM Enzyme Classification

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.26397" target="_blank" rel="noopener">2607.26397</a>、作者：Linyu Li、Zhi Jin、Yichi Zhang、Dongming Jin、Yuanpeng He、Huanyao Zhang、Xuan Zhang、Gadeng Luosang、Nyima Tashi、日期：2026-07-29</div>

**技术总结**：EC-Reason-Bench 将完整 EC 编号预测拆成四个可单独诊断的因素：输出格式、外部知识、推理结构和推理稳健性。作者指出，通用 LLM 往往能判断 EC 一级大类，但在二至四级精细分类上接近失效。开放检索后性能大幅提高，说明外部知识必须先于推理；在证据已提供时，最佳 LLM 设置的平均得分与最近邻 EC 投票接近，但这一平均结果掩盖了两种相反现象：LLM 在存在误导性证据时更能裁决冲突，却在多功能酶上出现明显损失。作者还发现准确率高度受可用同源序列数量制约。

**为什么与你相关**：这篇直接适用于 BDA 平台的蛋白功能模型横评。对于自然语言控制的蛋白生成，不能只评价模型是否生成了“看起来合理”的功能说明；应分别检查模型拥有多少同源知识、能否正确使用序列/结构检索证据、是否能处理多功能蛋白，以及推理是否真正超过 nearest-neighbor baseline。

**强项**：将“知识不足”和“推理失败”分开；不需要重新训练被测模型；揭示单一平均 leaderboard 会掩盖 adversarial evidence 与 multifunctional enzyme 两类相反结果；明确指出同源可用性对表现的控制作用。

**限制**：任务主要是已有蛋白的分类，而不是 de novo 功能设计；EC 层级只覆盖酶功能，不能表示甜味、结合、稳定性或调控蛋白功能；nearest-neighbor retrieval 的质量高度依赖数据库覆盖；模型给出正确 EC 编号也不意味着活性、底物选择性或催化效率正确。

**具体后续实验**：在 BDA 中建立 Protein-Reason-Diagnostic 。对甜味蛋白、结合蛋白和酶分别设置四种条件：closed-book、仅序列近邻、序列+结构近邻、完整文献/数据库证据。把评测拆为功能分类、关键残基定位、机制解释、hard-negative 排除和多功能识别。所有 LLM 结果必须与简单的 nearest-neighbor voting、BLAST/embedding retrieval 和专用蛋白模型比较，避免把检索能力误认为生物学推理能力。

## 3. Hybrid SINDy-EnKF in Learning Chikungunya Dynamics from Incomplete, Noisy or Partially Observed Data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.27137" target="_blank" rel="noopener">2607.27137</a>、作者：Bernard Asamoah Afful、Changhong Mou、Luis Gordillo、日期：2026-07-29</div>

**技术总结**：该工作将 Sparse Identification of Nonlinear Dynamics（SINDy）与 Ensemble Kalman Filter（EnKF）结合，用于从噪声、缺失和部分观测数据中恢复动力系统。独立 SINDy 在无噪数据中可以恢复潜在方程，但在噪声存在时容易选择虚假的非线性项。混合方法先由 SINDy 给出稀疏动力学方程，再用 EnKF 连续吸收观测，修正预测状态并推断未观测变量。作者在基孔肯雅热传播模拟中报告，混合框架比独立 SINDy 更准确地重建隐藏轨迹和预测未来状态。

**为什么与你相关**：你的 RAG 数据只有 U、1、3、7、28 dpi，且 TF activity、enhancer priming、RAG 进入速率和细胞状态退出速率都不可直接观测。这正是部分可观测、采样稀疏且带噪的动力系统。SINDy-EnKF 可用于寻找最简状态方程，同时利用每个 dpi 的新数据更新隐藏状态。

**强项**：同时兼顾可解释稀疏方程与噪声过滤；可以重建未观测状态；比纯神经网络更容易检查每个动力学项；适用于连续加入新实验时间点的 sequential assimilation。

**限制**：原论文对象是流行病模型，不是单细胞调控网络；SINDy 对候选函数库、变量缩放和采样频率敏感；EnKF 通常以近似高斯状态分布为基础，可能不适合多峰细胞状态；横断面单细胞数据不能被直接视为同一细胞的纵向轨迹。

**具体后续实验**：将变量限制为 4–6 个可辨识模块：ATF3/AP-1、SOX11/KLF6、RAG effector、neuronal identity、stress/apoptosis 和 RAG-cell fraction。分别拟合 Mus 与 Acomys，并设置三个隐藏变量假说：enhancer priming、RAG state persistence、RAG-cell survival。使用 animal-level bootstrap 和 leave-one-timepoint-out 检验方程稳定性；若增加 2 dpi、5 dpi 或 14 dpi 中某个时间点能最大幅度缩小隐藏变量不确定性，则据此确定下一轮实验采样。

## 4. Environmental and cell-cell signaling shape developmental trajectories across morphogenetic landscapes

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.25897" target="_blank" rel="noopener">2607.25897</a>、作者：J. Hareesh、Sitabhra Sinha、日期：2026-07-28</div>

**技术总结**：作者从 Waddington epigenetic landscape 出发，建立细胞命运与组织图案形成模型，重点研究环境输入和细胞间 juxtacrine signaling 如何共同决定细胞身份。模型随后被系统 coarse-grain 到组织尺度，并映射为具有自由能景观的二元 spin model，使单细胞状态转变和组织级 patterning 可以在统一的能量景观中描述。结果强调，即使每个细胞内部存在调控变异，局部细胞接触信号仍可显著约束整体轨迹和组织模式。

**为什么与你相关**：Mus 与 Acomys 的损伤反应差异可能不完全来自神经元内在 TF 网络，也可能来自损伤边界附近的胶质细胞、免疫细胞、ECM 和接触依赖信号。该论文提供了一个将“细胞内 RAG landscape”和“局部组织环境”联合建模的概念框架，适合解释相似 TF 表达为何在不同物种中形成不同的长期状态。

**强项**：将单细胞命运和组织空间图案连接在同一数学框架中；明确建模局部细胞间接触而不仅是全局扩散信号；coarse-graining 便于把复杂细胞网络转成可分析的组织尺度状态。

**限制**：是抽象理论模型，没有真实 single-cell/multiome 或损伤组织验证；二元 spin 状态过度简化连续的 TF 和 chromatin activity；juxtacrine signaling 只是损伤环境中的一部分，不能代表炎症因子、机械力和轴突电活动；自由能景观不等同于真实生化能量。

**具体后续实验**：构建空间化 RAG-landscape ：神经元节点携带 RNA/ATAC RAG state，邻居节点表示 astrocyte、microglia、Schwann-like cells 和其他局部环境成分，边使用空间接近或配体–受体先验。比较仅使用 neuron-intrinsic features 与加入邻域状态后的 Mus/Acomys RAG persistence 预测；重点检验是否存在某类局部邻域，使相同 ATF3/SOX11 activation 更容易进入持续性 RAG attractor。

## 5. Construction of an Inducible TBCE Overexpression System to Probe Tubulin Cofactor-Mediated Microtubule Homeostasis

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.23898" target="_blank" rel="noopener">2607.23898</a>、作者：Faiza Hasib Khan、日期：2026-07-27</div>

**技术总结**：该研究围绕真菌 Aspergillus nidulans 中的微管稳态调控展开。既往遗传结果提示 wdA 与 tubulin-binding cofactor A（TBCA）可能在 tubulin homeostasis 中具有相反作用。作者构建了基于 alcA alcohol dehydrogenase promoter 的可诱导 TBCE 过表达质粒，通过 PCR、限制性酶切、连接、E. coli 转化和诊断性酶切确认候选构建。研究目前完成的是工具构建；向 A. nidulans 转化以及过表达后的微管表型分析尚未进行。

**为什么与你相关**：它不是脊髓损伤论文，但微管动态和 tubulin proteostasis 是轴突延伸、运输和生长锥行为的基础。相比仅分析典型 RAG TF，这篇提示可将 tubulin folding cofactors 和微管稳态纳入 axon-regeneration effector module，检查 Mus 与 Acomys 是否在细胞骨架维护层面存在不同响应。

**强项**：研究问题明确；使用可诱导系统，有助于区分 dosage-dependent effect；把 TBCE/TBCA 放在动态可逆的 tubulin homeostasis 网络中，而不是只看单个微管蛋白表达。

**限制**：这是本科荣誉论文，且目前仅完成质粒构建；尚无目标生物体转化、表达验证或表型数据；真菌有丝分裂微管与成熟哺乳动物神经元轴突微管差异显著；不能据此推断 TBCE 过表达会促进轴突再生。

**具体后续实验**：先不进行 TBCE 过表达，而是在现有 Mus/Acomys 单细胞数据中检查 Tbce 、 Tbca 、 Tbcb 、 Tbcc 、 Tbcd 、 Tuba1a 、 Tubb3 及微管稳定/运输模块的表达动态和 ATAC accessibility。比较这些基因与 Atf3、Sox11、Sprr1a 和 Gap43 的时间关系。如果 Acomys 在晚期持续维持 tubulin-cofactor program，再选择神经元培养体系进行 TBCE 剂量梯度和 neurite-outgrowth 验证，避免直接把真菌结果外推到神经再生。

## 本轮小结

**本轮结论**：今天最值得立即阅读的是 Q-Steer 。它可直接启发 BDA 如何在不增加昂贵完整序列 oracle 预算的前提下，提高蛋白生成每一步决策的长期价值。 第二优先是 EC-Reason-Bench ：它适合用于拆解平台中的“模型记忆、检索和真正推理”，并建立比单一准确率更可信的蛋白功能横评。 神经项目方面，今天没有直接的 SCI、RAG neuron、ATAC 或 ChromBPNet 新稿。最可执行的两个迁移方向是：用 SINDy-EnKF 处理稀疏时间点和隐藏 RAG 状态，以及把 细胞邻域信号 纳入 Mus–Acomys 持续性 RAG 状态模型。 星期六 8:47 ChatGPT 说：
