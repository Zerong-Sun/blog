---
title: "arXiv 论文日报 · 2026-07-15"
date: "2026-07-15"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 15 日上午 ，arXiv q-bio 最新完整批次为 7 月 14 日，共 28 条 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 15 日上午 ，arXiv q-bio 最新完整批次为 7 月 14 日，共 28 条 。该批次没有直接针对 spinal cord injury、RAG neurons、ChromBPNet、ATAC-seq 或 enhancer grammar 的新论文；因此本轮优先选取 7 月 7–13 日首次提交、此前未推荐过、且最容易迁移到你现有 BDA、甜味蛋白与单细胞项目的 5 篇。

## 1. Vilya-1: An all-atom foundation model for macrocycle structure prediction and design

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.09998" target="_blank" rel="noopener">2607.09998</a>、作者：Pascal Sturmfels, Milad Salem, Naozumi Hiranuma, Stephen Rettie, Xiaoliang Pan, Benjamin D. Sellers, Adam P. Moyer, Patrick J. Salveson, Ivan Anishchanka、日期：2026-07-10</div>

**技术总结**：Vilya-1 是面向大环肽的全原子基础模型，同时处理两个长期难题：跨任意化学组成采样具有生物意义的构象，以及预测膜通透性等 developability properties。模型使用统一的 all-atom representation，在包含不同拓扑、标准与非标准残基以及小分子的异质结构数据上训练；作者报告其在广泛的大环体系中，构象几何精度优于若干物理模拟、co-folding 网络和深度学习 conformer generator，并支持按化学组成、结构与性质要求生成新大环。

**为什么与你相关**：这篇最适合扩展你的 BDA 平台覆盖范围。你目前主要关注常规蛋白和甜味蛋白，但 cyclic peptide、环肽甜味剂、蛋白受体调节剂以及带非天然氨基酸的小型功能分子，是 sequence-only PLM、ProteinMPNN 和普通 AlphaFold 类流程覆盖不足的设计空间。Vilya-1 可以作为“非标准聚合物/宏环”独立赛道，而不是强行塞进常规蛋白 benchmark。

**强项**：同时支持结构预测、构象 ensemble、性质预测与生成；覆盖非天然残基和不同化学拓扑；统一全原子表征有利于处理主链、侧链和化学修饰之间的耦合。

**限制**：当前重点是治疗性 macrocycle，不是甜味蛋白或糖蛋白；摘要中的性能主要是计算 benchmark，尚不能证明体内通透性或活性；模型与训练数据、权重是否完全开放仍需进一步核查。

**具体后续实验**：在 BDA 增设 macrocycle design benchmark：使用一组已知环肽和线性肽，比较 Vilya-1、通用 co-folding 模型和 RDKit/物理 conformer sampling。指标包括 native conformer recovery、构象多样性、非天然残基兼容性、膜通透性排序和计算成本。进一步可探索将甜味受体结合片段环化，以提高稳定性和口服可用性。

## 2. Transferable Implicit Solvent Machine Learning Potential for Drugs and Proteins Approaching Ab Initio Accuracy

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.10887" target="_blank" rel="noopener">2607.10887</a>、作者：Jan Eckwert, Julija Zavadlav、日期：2026-07-12</div>

**技术总结**：作者提出 Transferable Water Implicit Network（TWIN），一种完全由等变图神经网络参数化的隐式水环境机器学习势。与依赖经验力场标签的既有隐式溶剂模型不同，TWIN 仅使用 ab initio 和实验标签训练，并在药物样分子、肽和蛋白之间迁移。作者报告其在量子化学、晶体学和 NMR benchmark 上优于此前的机器学习隐式溶剂或粗粒化模型，在接近显式溶剂 DFT-MLP 准确度的同时，将单步评估速度提高约两个数量级。

**为什么与你相关**：你的甜味蛋白筛选目前大量依赖静态结构、pLDDT、表面电荷和 docking，但真正的稳定性与受体界面行为发生在水环境中。TWIN 提供一个介于“廉价静态打分”和“昂贵显式水 MD”之间的动力学评估层，特别适合检查富二硫键小蛋白、带电表面和柔性 loop。

**强项**：同时覆盖小分子、肽和蛋白；不是从传统力场蒸馏，而是直接使用 ab initio/实验监督；速度明显快于显式溶剂高精度 MLP，适合批量候选的中等规模采样。

**限制**：隐式溶剂无法显式表示结构水、离子桥和特定水介导接触；“接近 ab initio”不等于可以替代长期 MD；对糖链、复杂糖基化和膜蛋白界面的泛化尚不明确。

**具体后续实验**：对 brazzein、monellin、thaumatin 及 20–50 个 AI 候选进行分层测试：静态结构筛选后，用 TWIN 做短轨迹，提取界面 loop RMSF、二硫键邻域稳定性、疏水核心暴露和表面电荷重排；再挑少量候选做显式水 MD，测量 TWIN 排名与显式模拟的一致性。

## 3. Adapting Evidential Neural Networks to Test-Time Neighbor Fusion Improves Molecular Property Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.11091" target="_blank" rel="noopener">2607.11091</a>、作者：Cameron Gruich, Weichi Yao, Yixin Wang, Bryan Goldsmith、日期：2026-07-13</div>

**技术总结**：这篇提出一种无需重新训练的 test-time neighbor fusion：先由 evidential neural network 给出预测及 aleatoric/epistemic uncertainty，再用训练集中最相似且有实验标签的分子，通过 Bayesian update 修正测试样本预测。核心版本 PG-EVIKAL 不只按结构相似度选择邻居，而是学习 property-aware distance metric，优先选择对目标性质真正有预测价值的邻居。在 16 个分子数据集上，该方法在 14 个数据集降低 RMSE，中位降幅为 19.4%，并改善校准；新实验标签产生后，也能即时加入推断而不重训模型。

**为什么与你相关**：你的甜味蛋白项目正是典型的“小数据逐步增长”场景：最开始只有天然甜味蛋白、少量突变体和计算特征，之后每批表达与感官实验产生几个新标签。与其每轮重训一个不稳定的 reward model，不如用不确定性和近邻证据实时修正候选排序。

**强项**：适合 sequential assay；无需每批实验后重新训练；显式使用 epistemic uncertainty；property-aware 邻居选择比简单序列相似度更合理。

**限制**：原始 benchmark 主要是小分子，不是蛋白；蛋白的序列、结构和功能距离远比小分子 fingerprint 复杂；若邻域内缺少真正相似的已标注甜味蛋白，融合可能产生错误高置信度。

**具体后续实验**：构建 Sweet-EVIKAL ：基础模型输入 ESM embedding、长度、pI、表面电荷、二硫键模式、pLDDT 和 docking features；每次获得表达量、稳定性或甜味强度实验结果后，将其加入 neighbor pool。比较固定模型、每轮重新训练、普通 kNN 校正和 evidential neighbor fusion 的 prospective ranking 表现。

## 4. SpaCellAgent: A Self-Evolving LLM-Based Multi-Agent Framework for Trajectory Analysis

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07467" target="_blank" rel="noopener">2607.07467</a>、作者：Songhan Wang, Haoang Chi, He Li, Zhiheng Zhang, Jiayan Yuan, Cheems Wang, Hao Peng, Xinwang Liu, Wenjing Yang、日期：2026-07-08</div>

**技术总结**：SpaCellAgent 是面向单细胞和空间转录组轨迹分析的多智能体系统。其组件包括负责分析策略的 workflow planner、根据数据特征选择不同 trajectory 工具的动态编排引擎，以及根据执行反馈迭代优化流程的 self-evolution module。作者在六个跨平台、包含复杂发育路径和空间结构的数据集上评估，并报告在保持专家一致性的同时，将分析效率提高超过 40%。

**为什么与你相关**：你正在同时开发 BDA 平台和分析 Mus/Acomys RAG neuron trajectory。SpaCellAgent 的价值不在于某个新的 pseudotime 算法，而在于如何让 agent 自动检查数据、挑选 Monocle/Slingshot/PAGA 等路线、比较结果并生成可追踪的分析叙述。这与“非算法用户可使用的科研分析平台”高度一致。

**强项**：自动化完整 trajectory workflow，而不只是生成代码；支持多算法编排和反馈修正；适合转化为 BDA 或 RAG 分析平台的 agent architecture。

**限制**：agent 可能把技术上成功执行误当成生物学正确；论文报告的效率提升不代表轨迹因果正确；对跨物种 integration、multiome 和批次混杂是否稳健仍需单独验证。

**具体后续实验**：用你的 Mus/Acomys neurons 作为 adversarial case：要求 agent 分别在 all-neuron、RAG-only、物种分开和物种联合四种设置下运行多种 trajectory 方法；自动比较 dpi ordering、marker continuity、batch mixing 和 Acomys 28 dpi 定位。最终只接受在多种方法下稳定、且被 RNA/ATAC marker 支持的结论。

## 5. Canopy: A Heterograph Foundation Model for Metabolic Engineering

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.06224" target="_blank" rel="noopener">2607.06224</a>、作者：Jake Bowden, Laurence Legon, Satnam Surae、日期：2026-07-07</div>

**技术总结**：Canopy 将基因、蛋白、代谢物、反应、通路、菌株和发酵实验整合成包含约 690 万节点、13 类节点和 34 类边的异质知识图谱。不同模态分别使用 ESM-2、MoLFormer 和 PubMedBERT 编码，再通过带 SignNet、Jumping Knowledge 和 virtual nodes 的 Heterogeneous Graph Transformer 进行多任务自监督预训练。其冻结 embedding 在发酵产量预测中达到 R 2 = 0.41 ，高于最佳表格基线的 R 2 = 0.24 。

**为什么与你相关**：你的甜味蛋白项目最终不只是“设计一条蛋白序列”，还包括宿主、表达系统、代谢负担、发酵条件和产量。Canopy 展示了如何把蛋白模型、化学模型、文献文本和工艺实验统一到一个图中，适合作为 BDA 后续的“设计—表达—制造”知识层。

**强项**：覆盖 sequence、chemical、pathway、strain 和 fermentation experiment；多模态基础模型与图结构结合；适合连接设计模型输出和工业生产数据。

**限制**：部分数据为 proprietary，完整复现可能受限；当前 downstream 主要是 fermentation titer，不是蛋白分泌、正确折叠或甜味活性；图谱关系多并不自动带来因果解释。

**具体后续实验**：建立缩小版 SweetProtein-KG ：节点包括候选蛋白、天然家族、宿主菌株、载体、信号肽、培养条件、表达量、溶解性、纯化回收率和甜味实验结果。初期不必训练 foundation model，先用图特征和 ESM embedding预测表达成功率，并识别“哪些宿主—信号肽—蛋白组合最值得实验”。

## 本轮小结

**本轮结论**：今天最值得立即阅读的是 Vilya-1 和 TWIN 。前者扩展了 BDA 对环肽、非天然残基和全原子生成的覆盖，后者可补上甜味蛋白候选在水环境中的快速动力学验证。 神经与调控基因组方向，7 月 14 日最新批次没有直接命中 ATAC、ChromBPNet、enhancer grammar 或 axon regeneration 的新稿；本轮最有用的是 SpaCellAgent ，但应把它视为分析编排框架，而不是新的生物学证据。 7月16日周四 8:43 ChatGPT 说：
