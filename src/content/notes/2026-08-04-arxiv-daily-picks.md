---
title: "arXiv 论文日报 · 2026-08-04"
date: "2026-08-04"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 8 月 4 日上午 ，arXiv 最新发布批次标记为 2026 年 8 月 3 日 ；q-bio 当天列出 15 篇论文。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 8 月 4 日上午 ，arXiv 最新发布批次标记为 2026 年 8 月 3 日 ；q-bio 当天列出 15 篇论文。需要注意，arXiv 页面显示这些论文的实际提交时间多为 7 月 31 日 UTC ，这是周末后的正常发布延迟。该批次仍没有直接聚焦 spinal cord injury、axon regeneration、RAG neurons、ChromBPNet、ATAC-seq 或 enhancer grammar 的新稿，因此以下按“发布时间 + 对现有项目的可迁移性”排序。 +1

## 1. Improving scDiffusion with Sparsity-Biased Classifier-Free Guidance

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.29043" target="_blank" rel="noopener">2607.29043</a>、作者：Yu Song、Hao Sun、Ikuko Nishikawa、Yen-Wei Chen、日期：2026-07-31</div>

**技术总结**：论文针对条件式单细胞扩散模型中的 classifier-free guidance 提出 SB-CFG。标准 CFG 的无条件分支会学习真实边缘分布，因此仍保留大量基因特异结构，导致条件分支与无条件分支的对比不足。SB-CFG 则故意使用一个信息贫乏的稀疏参考：去除基因身份，只保留粗粒度零值比例和稀疏统计，从而放大条件信号。该方法无需重新训练模型，只修改采样过程；在五个公开 scRNA-seq 数据集上，作者报告 marker gene fidelity、细胞类型一致性和稀疏度保持均优于标准 CFG。

**为什么与你相关**：这篇最适合你的 Mus/Acomys RAG 单细胞项目。未来若用扩散模型生成稀有 RAG neurons、补足不均衡 dpi，或模拟 ATF3/SOX11 条件状态，生成模型必须同时保持真实 dropout/sparsity 和损伤状态 marker。SB-CFG 提供了一种低成本增强条件控制的方法。

**强项**：training-free；可直接加到现有 scDiffusion pipeline；明确处理 scRNA 数据中特有的稀疏结构；同时评价 marker expression、cell identity 和 sparsity，而不是只看整体表达距离。

**限制**：稀疏度相似不代表基因间协同调控正确；论文仅使用 scRNA-seq，没有验证 scATAC 或 multiome；更强 guidance 可能降低细胞内异质性和生成多样性；模型可能复制训练数据中的批次和细胞类型偏差。

**具体后续实验**：在 Mus neuron 数据中分别以 species、dpi、neuron subtype 和 RAG-high/low 为条件，比较标准 CFG 与 SB-CFG。除 marker fidelity 外，必须检测 ATF3–SOX11–KLF6 共表达结构、动物级分布、RAG rare-state recall、gene–gene covariance，以及生成细胞能否在不参与训练的 Acomys 数据上完成状态映射。

## 2. MolGVR: A Chemistry-Grounded Framework for Text-to-Molecule Generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.29479" target="_blank" rel="noopener">2607.29479</a>、作者：Qian Tan、Xuanyu Zhu、Lei Jiang、Zhonghang Yuan、Chen Zhang、Yuqiang Li、日期：2026-07-31</div>

**技术总结**：MolGVR 将文本条件分子生成拆成 Generator–Verifier–Refiner 三阶段。Generator 从自然语言中推断结构证据并生成候选；Verifier 将文本描述转化为可执行的化学约束，逐项检查候选是否满足；被拒绝的候选再由 Refiner 根据验证反馈修正。作者指出，一次性文本生成很容易违反官能团、骨架或组成约束，而这种错误会改变分子身份。在 ChEBI-20 和 PCDes 上，该验证—修正流程提高了 exact-match 表现。

**为什么与你相关**：虽然对象是小分子，但这套架构非常适合自然语言控制的蛋白设计平台。你的模型不应只根据“设计一个稳定的甜味蛋白”生成序列，而应将需求转为可执行约束，例如二硫键数量、糖基化位点、长度、净电荷、受体界面残基、禁止 motif、表达宿主和结构 fold，并让验证器拒绝或修正不合格序列。

**强项**：把自然语言要求变成显式、可检查约束；验证失败后进行定向修正，而不是完全重采样；生成、验证和优化模块解耦，适合接入不同模型；比单一文本—序列相似度更容易审计。

**限制**：exact match 偏向已知分子重建，不等于发现新颖有效分子；蛋白约束涉及三维折叠、构象、表达和界面，远比小分子规则复杂；Verifier 可能检查形式条件，却无法确认甜味或真实受体激活；重复修正可能使序列逐渐靠近训练集。

**具体后续实验**：建立 Protein-GVR ：Generator 生成甜味蛋白候选；Verifier 依次检查序列语法、二硫键、糖基化 sequon、低复杂度、聚集风险、结构置信度和 T1R2/T1R3 界面条件；Refiner 只修改导致失败的局部区域。与“一次生成后直接筛选”比较有效候选率、结构多样性、oracle 调用次数及约束满足率。

## 3. Dynamics-aware identification of governing equations from sparse and noisy data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.29036" target="_blank" rel="noopener">2607.29036</a>、作者：Pongpisit Thanasutives、Yoshinobu Kawahara、日期：2026-07-31</div>

**技术总结**：论文研究稀疏、带噪时间数据下的动力学方程发现。直接使用 SINDy 或 PDE-FIND 时，数值微分会放大噪声；作者因此先用 DMD、EDMD 或 optimized DMD 学习 Koopman 演化近似，在观测时间窗内部进行动力学感知的插值和去噪，再执行导数估计及稀疏回归。多项式 EDMD 在 ODE 系统中表现最好，而 PDE 结果取决于具体系统；作者强调这种预处理只有在选定 observable 和低秩假设适合数据时才有效。

**为什么与你相关**：你的 RAG 时间点只有 U、1、3、7、28 dpi。普通 spline 插值可能制造没有生物学依据的中间轨迹，而 Koopman-based preprocessing 至少尝试利用动态结构插值，可用于探索 ATF3 早期激活、SPRR1A 延迟表达及 Acomys 长期状态维持之间的方程关系。

**强项**：专门针对稀疏和噪声导致的导数估计问题；比较多种动力学插值与普通 spline；没有声称某种方法对所有系统都有效；支持可解释的低维稀疏方程，而不是仅输出黑箱预测。

**限制**：横断面单细胞时间点不是真正的同一细胞纵向轨迹；五个 dpi 可能不足以稳定恢复非线性方程；EDMD 结果对 observable library 非常敏感；细胞组成变化可能被误认为细胞内动力学变化。

**具体后续实验**：不直接对单基因拟合，而是先构建 ATF3/AP-1、SOX11/KLF6、RAG effector、stress 和 neuronal identity 五个模块。比较 raw、spline 和 EDMD interpolation 后得到的方程支持稳定性，并进行 leave-one-animal-out 与 leave-one-timepoint-out。若方程结构随方法或动物显著变化，则应将结果视为采样不足诊断，而非机制结论。

## 4. Freeze, Then Select: Structured Field Adapters and Stability-Validated Weak Selection for PDE Discovery from Sparse Observations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.29665" target="_blank" rel="noopener">2607.29665</a>、作者：Juncheng Zhong、Chenghuang Shen、Jianfeng Liu、Zhengdong Xiao、Longjiu Luo、Qianrong Wang、Wenjun Xu、Wenlian Lu、日期：2026-07-31</div>

**技术总结**：这篇指出，联合训练神经场与稀疏方程选择时，正确方程项有时只在优化中短暂出现，随后又被训练过程破坏。作者因此将任务拆开：先用结构化 field adapter 从稀疏观测重建连续时空场，但不加入 PDE residual；随后冻结该场，再用 Stability-Validated Weak Selection，在多个独立 weak-form systems 中寻找反复出现的方程项，并用留出的 weak-form 系统选择最终方程。该方法在六种稀疏 MDBench 条件中获得最高 exact-support recovery，尤其改善困难的 Kuramoto–Sivashinsky 系统。

**为什么与你相关**：其核心原则适合 RAG 调控网络：不要同时让神经网络拟合表达轨迹并选择 ATF3、SOX11、KLF6 等机制边，否则“哪个边被选中”可能只是优化路径的偶然结果。先固定状态重建，再跨 bootstrap、动物和数据模态寻找稳定调控项，更适合作为机制筛选。

**强项**：将连续状态重建与机制选择分离；通过重复 weak systems 检查候选项稳定性；最终选择使用 held-out systems，降低单次拟合过度解释；还支持从遗传编程产生的非固定候选表达式。

**限制**：原方法面向具有空间微分结构的 PDE，不是基因调控网络；结构化 adapter 仍可能把重建偏差冻结下来；weak-form 稳定性不等于因果正确；你的 dpi 数量和动物数远少于标准动力学 benchmark。

**具体后续实验**：将“freeze then select”改造成两阶段 RAG pipeline：第一阶段固定 Mus/Acomys 的时间模块轨迹和不确定性；第二阶段在动物 bootstrap、不同 peak–gene linkage 方法和不同 motif threshold 下选择 TF→module 项。只有反复出现且能在 held-out animal 或物种中预测的边，才进入 CRISPR/AAV 验证优先级。

## 5. Quaternionic Response Geometry for Proteins: Toward a Noncommutative Theory of Ordered Deformations

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.29101" target="_blank" rel="noopener">2607.29101</a>、作者：Xiaoting Chen、Chon-Fai Kam、Yu Li、David Medina-Ortiz、Cedric Damour、Jean Pierre Chabriat、Alain Miranville、Miloud Bessafi、Frederic Cadet、日期：2026-07-31</div>

**技术总结**：论文提出一种记录蛋白“形变顺序”的非交换几何框架。传统结构描述通常只比较起点和终点，但在变构、构象切换、突变次序及 epistasis 中，先发生形变 A 再发生 B，可能不同于先 B 后 A，即使最终结构近似相同。作者沿蛋白主链建立 quaternionic local frames，用非交换 transport algebra 记录形变次序，再构建 Dirac-type operator、局部谱和混合响应形式。理想化 α-helix 示例表明，具有相似最终几何的扰动路径仍可保留非零 order-memory signal。

**为什么与你相关**：这篇与“mutation-order effect”和蛋白多构象设计直接相关。甜味蛋白或 binder 的多个突变可能具有强 epistasis；A→B 与 B→A 的实验演化路线可能产生不同折叠中间体、表达效率或变构响应。该框架也可能为分析 MD trajectory 和生成模型输出提供不同于 RMSD 的路径级特征。

**强项**：明确区分终点相似与形变路径相同；能够表达非交换的突变/形变顺序；适用于 MD、NMR ensemble、结构家族和几何生成模型输出；为传统静态结构指标难以描述的 conformational memory 提供数学语言。

**限制**：当前主要是理论框架，只在理想化 α-helix 上给出最小示例；尚无真实蛋白功能 benchmark；计算稳定性、噪声敏感性及与实验观测量的关系不清楚；复杂数学描述不一定比简单的路径 RMSD、contact-transition 或 MSM 特征更有预测力。

**具体后续实验**：选一个已有双突变循环数据的小型蛋白或 brazzein 突变体系，对 WT→A→AB 和 WT→B→AB 分别进行 MD 或结构插值。比较 quaternionic order-memory、路径接触变化、能垒和实验 epistasis。只有当该描述能在相同终点结构下预测不同功能或稳定性时，才值得纳入 BDA。

## 本轮小结

**本轮结论**：今天最值得立即阅读的是 SB-CFG ：它能够直接进入 single-cell synthetic-data 和稀有 RAG-state 建模实验。 平台侧最值得借鉴的是 MolGVR ，因为 Generator–Verifier–Refiner 与你计划中的自然语言可控蛋白设计高度匹配。 神经损伤方向今天仍没有直接的新 SCI/RAG 论文。更实际的新增价值来自两种稀疏动力学方法：一篇强调使用 dynamics-aware interpolation，另一篇强调先冻结状态重建、再稳定选择机制；二者都提示，现有五个 dpi 数据更适合用于提出和淘汰机制假说，而不适合过度确定地恢复完整调控方程。 昨天 8:18 ChatGPT 说：
