---
title: "arXiv 论文日报 · 2026-07-26"
date: "2026-07-26"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "genomics"
  - "neuro"
  - "ai-methods"
description: "截至 2026 年 7 月 26 日上午 ，周末没有新的 q-bio 发布批次；最新完整批次仍是 7 月 24 日，共 19 条记录 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 26 日上午 ，周末没有新的 q-bio 发布批次；最新完整批次仍是 7 月 24 日，共 19 条记录 。这一批没有直接针对脊髓损伤、RAG neurons、ATAC-seq、ChromBPNet 或甜味蛋白的专稿。因此本轮优先选择最新批次中此前未推荐、且能够实际迁移到你的蛋白设计横评、RAG 动态建模和 BDA 科研工作流的五篇。

## 1. Analyzing β-Lactamase Evolution from the Principle of Least Action Perspective

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20744" target="_blank" rel="noopener">2607.20744</a>、作者：Pablo Garay、Walter J. Lapadula、Maximiliano Juri Ayub、Jorge A. Vila、日期：2026-07-22</div>

**技术总结**：这篇提出一种以“最小作用量”为核心的蛋白进化路径模型，用 β-lactamase 的实验进化体系检验从祖先序列到派生序列的可能突变轨迹。模型把单突变和上位性对蛋白稳定性、折叠动力学及适应度的影响共同纳入路径代价，并据此寻找既高概率又高效率的进化路线。初步结果显示，预测的最可能路线同时往往是折叠与稳定性代价更低的路线，说明蛋白进化轨迹可能受局部稳定性与突变组合共同限制。

**为什么与你相关**：甜味蛋白与功能蛋白设计通常不是从零生成一条任意序列，而是在天然 scaffold 周围寻找可行突变路径。该方法可补充 ProteinGym fitness model、DCA 和 PLM likelihood：不仅问终点候选是否合理，还问从已知可表达母本到候选序列之间是否存在一条每一步都可折叠、可表达的实验演化路径。

**强项**：显式考虑 epistasis；把稳定性、折叠动力学和进化路径连接起来；适合 directed evolution 与 ancestral sequence reconstruction；输出的是可实验执行的突变顺序，而不只是最终序列评分。

**限制**：目前验证集中于 β-lactamase；“最小作用量”是否普遍适用于不同蛋白家族仍未确立；所需稳定性和上位性数据通常不完整；无法直接预测甜味、受体结合或糖基化。

**具体后续实验**：对 brazzein 或 monellin 选择一个天然母本和若干高甜度/高稳定性突变体，构造所有可能的单步突变路径。分别用 PLM likelihood、FoldX/结构稳定性和该论文的路径代价进行排序，检查已知可行中间体是否集中在低作用量路径中；随后优先合成预测中每一步都稳定的路径，而不是直接一次性引入全部突变。

## 2. A Hybrid Framework for Uncertainty Quantification in Partially Observed Dynamic Biological Systems

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20044" target="_blank" rel="noopener">2607.20044</a>、作者：Alberto Portela、Julio R. Banga、日期：2026-07-22</div>

**技术总结**：这篇针对部分状态不可观测的生物动力学 ODE 系统提出 CUQDyn1 Plus。对实验中可测的状态，方法采用 leave-one-out jackknife+ 风格的经验校准；对不可测的隐藏状态，则使用灵敏度分析与 Gaussian uncertainty propagation。框架还支持全局参数估计、bootstrap trajectory uncertainty 和 simulation-based calibration。六个 benchmark 显示，它在条件良好的系统中可产生较准确的不确定区间，但在强非线性、弱可辨识性和多个全局解分支并存时会明显退化，并会主动输出相应诊断。

**为什么与你相关**：你的 RAG 项目只有 U、1、3、7、28 dpi 的离散观测，而且真正关心的 TF activity、enhancer priming、进入/退出 RAG 状态的速率都属于隐藏变量。任何从这些时间点拟合的 RAG 动态模型都必须报告参数和隐藏轨迹的不确定性，而不能只给一条最佳拟合曲线。

**强项**：专门处理“部分可观测”系统；计算成本低于完整 Bayesian sampling；提供模型可辨识性和错误条件诊断；适合比较不同机制模型，而不是只比较预测误差。

**限制**：局部 Gaussian propagation 在多峰或 branch-switching 系统中可能失效；结果高度依赖 ODE 结构是否正确；单细胞横断面数据并非真正的连续个体时间序列；不能自动解决 batch、动物间差异或伪时间偏差。

**具体后续实验**：构建三个竞争性的 RAG-dynamics 模型：Acomys 的初始激活更强、退出 RAG 的速率更低、或 RAG 细胞存活率更高。用 Sprr1a⁺/NeuN⁺比例及 scRNA module score拟合模型，再使用 CUQDyn1 Plus 比较每个机制的参数区间、隐藏状态轨迹与可辨识性。若多个模型区间高度重叠，应明确指出现有时间点无法区分机制，并据此选择新增采样时间。

## 3. Auditing Retrieval-Augmented LLM Hypotheses for Longitudinal Cell Painting Morphology

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.19415" target="_blank" rel="noopener">2607.19415</a>、作者：Gilchan Park、Guang Zhao、Byung-Jun Yoon、Shinjae Yoo、日期：2026-07-17；已接收 ACM BCB 2026</div>

**技术总结**：作者建立了一个 evaluation-first 的 RAG 科研解释流程，用于分析持续九周、五种辐射剂量下的 Cell Painting 形态轨迹。模型把时间匹配的处理–对照差异、相似扰动、通路知识和文献证据交给 LLM，并要求所有结论保留稳定证据标识。作者设计两项审计：V1 检查引用的证据是否真实存在于输入中；V2 检查提出的生物过程是否与变化最大的形态特征相容。该流程没有出现无效引用，形态兼容度随扰动强度上升，但作者明确承认目前仍缺乏真实机制标签。

**为什么与你相关**：这篇对 BDA 和 RAG 项目的价值不是 Cell Painting 本身，而是如何审计 LLM 生成的科研假说。你未来让 Agent 解释“ATF3–SOX11 enhancer 为什么重要”时，必须检验引用是否真实、推论是否与 ATAC/ChromBPNet/RNA 数据方向一致，而不能只看语言是否合理。

**强项**：所有假说保留证据溯源；把引用真实性与数据兼容性分开评估；适合纵向和多模态数据；产生的是可证伪假说，而不是无约束叙述。

**限制**：数据兼容性仍由 proxy 指标判断；没有 ground-truth mechanism labels；检索库缺失会限制新机制发现；V1 只能确认引用存在，不能保证来源质量或解释正确。

**具体后续实验**：为 BDA 建立 RAG-Hypothesis Audit 。每条 TF–enhancer–gene 假说必须绑定 peak ID、motif hit、ChromBPNet WT 与 scramble 结果、peak–gene link、RNA 差异和文献证据。自动检查：引用是否存在、效应方向是否一致、是否把一般 stress 当成 regeneration，以及是否存在相同证据支持的竞争机制。

## 4. SenCos-GEM: SENet-Calibrated and Law-of-Cosines-Constrained Geometry-Enhanced Molecular Representation for Property Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20551" target="_blank" rel="noopener">2607.20551</a>、作者：Tianming Han、Li Zhang、Qi Zhao、日期：2026-07-15；7 月 24 日 cross-list 至 q-bio</div>

**技术总结**：SenCos-GEM 是一种物理约束的三维分子表征模型。它利用余弦定理构造几何一致性损失，降低由低精度经验构象带来的几何噪声；同时在 backbone 中加入轻量 SENet adapter，并在预测头中结合 FiLM 与 SENet，以便针对不同下游性质动态重标定特征。作者报告其在 FreeSolv、Lipophilicity 和 QM9 等三维构象敏感任务上分别获得 12.9%、5.3% 和 8.2% 的相对误差下降，并能更好地区分立体异构体和构象扰动。

**为什么与你相关**：你的 BDA 平台需要区分“结构模型输出有噪声”和“候选本身性质差”。SenCos-GEM 的物理一致性预训练与 task-specific adapter 思路可迁移到蛋白性质预测，尤其是溶解性、界面几何、局部柔性和结构扰动敏感度。

**强项**：显式加入几何约束；避免下游微调时完全破坏预训练表示；对立体化学与构象差异敏感；适合多性质任务共享一个 backbone。

**限制**：benchmark 主要是小分子，并非蛋白；余弦定理约束只能保证局部几何一致，不能保证整体折叠或动力学正确；性能提升是否来自公平的数据划分仍需独立复现；无法直接预测甜味活性。

**具体后续实验**：在 BDA 先做小规模蛋白迁移测试：将残基或原子图输入几何 backbone，比较冻结 backbone、全量微调和 adapter 微调，对小型蛋白稳定性、solubility proxy 和突变效应的表现。加入天然结构与人工扰动结构配对，检验模型是否真正对功能相关几何变化敏感。

## 5. Importance-Sampling Estimation of Gaussian Molecular Shape Overlap: Exact Union Volumes and Confidence-Bounded Virtual Screening

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20766" target="_blank" rel="noopener">2607.20766</a>、作者：Egor I. Tuzharov、Alexandra V. Bochenkova、Yury Maximov、日期：2026-07-22</div>

**技术总结**：这篇提出 Gaussian molecular shape overlap 的无偏 Monte Carlo estimator。常用的一阶解析近似会系统性高估分子重叠，而精确 inclusion–exclusion 计算随原子数产生组合爆炸。新方法直接从 Gaussian mixture 做 importance sampling，以每样本 O ( N ) 的成本估计全部阶数的 union volume，并给出解析标准误。作者报告其相对高分辨率网格积分平均误差为 0.07%，而一阶近似平均高估约 3.4 倍；confidence-bounded screening 可减少约 94% 的采样并维持排序。实现基于 JAX、可微且支持 GPU。

**为什么与你相关**：对甜味蛋白–受体界面或小型配体设计，几何形状匹配通常作为快速初筛指标。这篇提供了带误差界限、可微且无系统高估的 shape score，可作为 docking 或全原子模型之前的廉价筛选层。它尤其适合环肽、小分子甜味剂或局部蛋白界面 patch，而不适合直接评价整条大型蛋白。

**强项**：数学上无偏；提供每个结果的置信区间；可微、支持梯度对齐；计算复杂度适合大规模筛选；明确量化了传统近似的系统偏差。

**限制**：shape overlap 忽略电荷、氢键、溶剂和构象熵；单构象 shape ranking 对柔性蛋白或肽可能不可靠；DUD-E/LIT-PCBA 的结果不能直接外推到蛋白–蛋白结合；形状相似不等于功能相似。

**具体后续实验**：先在小型配体和环肽赛道使用，而不是直接用于 thaumatin。对每个候选生成构象 ensemble，计算与已知活性配体或界面 pharmacophore 的置信区间形状重叠，再与 docking、静电互补和实验活性比较。测试“带不确定性筛选”能否减少需要进入昂贵 Boltz/MD 评估的候选数量。

## 本轮小结

**本轮结论**：本轮最值得立即处理的是： β-lactamase 最小作用量进化模型 ：可把蛋白设计从“选一个终点序列”推进到“设计可实验执行的突变路径”； 动态系统不确定性框架 ：适合检验 Mus–Acomys RAG persistence 的竞争机制是否可由现有时间点区分； LLM 假说审计 ：可直接用于 BDA 的证据追踪和自动机制解释质量控制。 最新批次仍没有直接的 SCI、axon regeneration、RAG neuron、ATAC 或 ChromBPNet 新稿，因此本轮没有为了覆盖关键词而重复推荐此前已经分析过的工作。 7月28日周二 8:51 ChatGPT 说：
