---
title: "arXiv 论文日报 · 2026-07-30"
date: "2026-07-30"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 30 日上午 ，arXiv 最新可核实的 q-bio 完整批次为 7 月 29 日，共 31 篇 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 30 日上午 ，arXiv 最新可核实的 q-bio 完整批次为 7 月 29 日，共 31 篇 。本批次没有直接针对 spinal cord injury、axon regeneration、RAG neurons、ATAC-seq、ChromBPNet 或 enhancer grammar 的新论文；最强匹配集中在蛋白界面性质预测、肽设计 benchmark、单细胞分析，以及翻译效率与蛋白表达优化。以下五篇均为此前未重点分析的新稿，并按对你当前项目的实际可用性排序。 +2 +2

## 1. Persistent Manifold Learning of Protein Properties

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.25115" target="_blank" rel="noopener">2607.25115</a>、作者：Xingjian Xu, Zhe Su, Guo-Wei Wei, Chunmei Wang</div>

**技术总结**：提交日期： 2026-07-27；列入 7 月 29 日 q-bio.BM 批次 论文提出 persistent manifold learning（PML），将蛋白–配体或蛋白–蛋白结合界面表示为一组跨尺度流形，而不是简单的原子接触图或固定半径邻域。方法通过 Boundary-Induced Graph Laplacian 提取与 de Rham–Hodge 理论相关的拓扑不变量及非谐谱信息，从而同时表示界面的连通性、孔洞、曲率和多尺度几何。所得流形嵌入再与蛋白语言模型和分子语言模型特征拼接，并通过梯度提升树预测结合性质。作者报告该方法在金属蛋白–配体和蛋白–蛋白 benchmark 上超过现有方法。

**为什么与你相关**：这是今天最适合加入 BDA 蛋白设计平台的论文。甜味蛋白与 T1R2/T1R3 的潜在作用界面通常宽、平坦、柔性较高，单纯 docking score 或残基接触数可能不够稳定。PML 可以作为独立的界面几何表征，用来比较天然甜味蛋白、已知突变体和 AI 设计体是否形成与活性候选相似的多尺度界面。

**强项**：能处理金属口袋和宽蛋白表面等不同界面类型；将拓扑与非谐谱几何结合；可与现有 PLM embedding 互补；不需要端到端训练大型神经网络，较容易接入现有筛选管线。

**限制**：摘要没有说明是否采用严格的 protein-family 或结构同源隔离；梯度提升模型可能依赖数据集中相似复合物；静态界面流形无法直接表示构象熵和结合动力学；在糖基化蛋白及甜味受体体系上的泛化尚未验证。

**具体后续实验**：对 brazzein、monellin、thaumatin、已知失活突变体及 20–50 个 AI 候选，基于多个 T1R2/T1R3 受体构象生成复合物。比较 PML、界面 pLDDT/PAE、buried surface area、Rosetta interface score 和传统图神经网络表征。重点做 family-held-out 测试，并检查 PML 是否能将“结构稳定但失去甜味”的 hard-negative 突变体排到低位。

## 2. AMPBench-MT: A Homology-Controlled Benchmark for Antimicrobial Peptide Potency, Spectrum, and Safety Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.25518" target="_blank" rel="noopener">2607.25518</a>、作者：Ziheng Zhou, Huiyu Luo, Xiaohu Zhu, Nan Wang, Xuebiao Qin, Chaoyan Zhang, Jun Yan、日期：2026-07-28</div>

**技术总结**：AMPBench-MT 将抗菌肽评测从简单的 AMP/non-AMP 分类扩展到更接近实验决策的多任务体系，包括物种条件化的 pMIC 回归、作用谱、效力、安全性代理指标、溶血 HC50、低毒性和选择性。数据处理保留来源信息，并使用序列同源控制划分，减少相似肽跨越训练集和测试集造成的泄漏。在 161 个 endpoint-specific 评测中，作者发现二分类表现并不能可靠预测真实 assay endpoint；冻结 PLM embedding 在 pMIC 任务中总体较强，但图模型和经典回归方法差距不大。

**为什么与你相关**：这篇对甜味蛋白和 BDA 的核心启示是：不能用“像不像已知甜味蛋白”或单一甜味分类作为主要 leaderboard。实际候选筛选需要同时评价活性强度、目标受体依赖性、表达、稳定性、细胞毒性、溶血风险和选择性，而且必须控制家族同源泄漏。

**强项**：使用 homology-controlled protocol；保留数据 provenance；同时评价活性、作用谱和安全性；明确展示 recognition accuracy 与 assay-level utility 的脱节；benchmark 数据已经公开。

**限制**：AMP 与甜味蛋白的作用机制不同；许多安全指标仍只是代理终点；负例稀缺会使 PR 指标不稳定；跨实验室的 MIC、HC50 和毒性测量仍存在批次与 protocol 差异。

**具体后续实验**：参照该框架建立 SweetBench-MT ，至少包含甜味/非甜味识别、相对甜度排序、T1R2/T1R3 依赖性、可溶表达量、热稳定性、聚集风险及细胞毒性。数据划分应同时实施 family-held-out、sequence-identity clustering 和实验来源隔离。报告每项 endpoint，而不是将全部指标压缩成一个混合总分。

## 3. When Does Deep Representation Learning Help Single-Cell Clustering? A Sensitivity-Aware Diagnostic Benchmark for Biomedical AI Pipelines

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.25288" target="_blank" rel="noopener">2607.25288</a>、作者：Nguyen Thanh Phong, Truong Viet Vu, Nguyen Ha Thu, Tran An Ky, Tran Hoang Thong, Le Pham Thuy Hien, Nguyen Thai Anh、日期：2026-07-28</div>

**技术总结**：该研究在 10 个真实 scRNA-seq 数据集上比较 9 条聚类管线，并在其中 7 个数据集上增加 scVI V2 专项比较。流程包括 Optuna 超参数搜索、重复运行稳定性分析、Friedman/Wilcoxon-Holm/TOST 统计检验和 Sobol 全局敏感性分析。虽然 contrastive autoencoder 的平均 ARI 最高，为 0.7872，但多重检验校正后并未证明其显著优于最强经典基线。作者总结出三种情景：小数据中概率 VAE 有时更有优势；中等规模、多批次或多细胞类型数据中深度 autoencoder 更有用；当主要变化近似线性时，PCA 仍具有竞争力。学习率和潜在空间维度是结果方差的主要来源。

**为什么与你相关**：Mus/Acomys 神经元数据规模中等，并且存在物种、动物、dpi 和 neuron subtype 多层结构。该论文提醒你，在比较 Seurat PCA、scVI、WNN 或 foundation-model embedding 时，不能把某次 UMAP 更清晰视为改进；模型收益必须在动物级、跨物种和跨时间泛化中验证，并报告超参数敏感度。

**强项**：不预设深度模型必然优于 PCA；进行重复运行及正式统计检验；分析模型在不同数据条件下的适用区间；Sobol 分析可以直接指导有限计算预算如何分配。

**限制**：数据集最多约 5,685 个细胞，不能代表大型 atlas；评测主要围绕已知 cell-type clustering，而不是稀有 injury state；未覆盖 scATAC、multiome、跨物种或 peak-level regulatory signals；ARI 可能奖励主细胞类型，而忽略少量 RAG cells。

**具体后续实验**：在 Mus/Acomys neurons 上比较 PCA、Harmony、scVI、totalVI/WNN 类整合和一个 foundation-model embedding。除 cluster ARI 外，单独评价 RAG recall、动物混合程度、species conservation、dpi ordering 和已知 RAG module preservation。对学习率、latent dimension、HVG 数量和邻居数做 Sobol 或简化敏感性分析，判断所谓物种差异是否依赖参数选择。

## 4. A Universal Multi-Turnpike Principle for Optimal Allocation of Translational Resources

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.25043" target="_blank" rel="noopener">2607.25043</a>、作者：Ram Massas, Thomas Kriecherbauer, Lars Grüne, Tamir Tuller, Michael Margaliot、日期：2026-07-27</div>

**技术总结**：作者将多个 mRNA 上的核糖体流动表示为相互竞争有限翻译资源的动态网络，并求解在总翻译资源预算受限条件下最大化稳态总蛋白产量的问题。理论结果表明，最优解具有普适的 multi-turnpike 结构：每条 mRNA 的编码区主体应具有较高且近似均一的转移速率，而靠近起始和终止位置的速率较低且变化更明显。这一结构与转录本数量、长度及多种优化目标基本无关，并与 codon ramp 和起始阶段主导调控等现象相符。

**为什么与你相关**：你的蛋白项目最终需要在 E. coli 或其他系统中实际表达候选。对甜味蛋白、金属结合蛋白或有细胞毒性的设计体，仅优化全序列 codon adaptation index 可能并非最优。该论文提示，编码区内部和边界区域需要采用不同设计策略，并且多条共表达构建之间必须共同考虑核糖体、tRNA 和起始因子的竞争。

**强项**：给出解析性的通用结构，而不只是单个转录本的数值优化；同时处理多转录本资源竞争；结果可转化为 codon-design 和合成回路设计假说；与已知 codon ramp 现象具有概念一致性。

**限制**：ribosome-flow model 对真实翻译过程进行了较强简化；不包含 mRNA 二级结构、密码子特异 tRNA 丰度、蛋白折叠、降解和毒性反馈；稳态产量最大化不一定等同于可溶蛋白产量或正确折叠率。

**具体后续实验**：针对同一甜味蛋白或 AuBP1 融合蛋白设计三组同义编码：全局 CAI 最大化、传统 codon ramp、multi-turnpike-inspired 版本。测量 mRNA 水平、总蛋白、可溶蛋白、包涵体比例及宿主生长负担。若为多基因系统，再比较单独优化与联合资源优化的表达均一性。

## 5. On the Cost of Entrainment in Protein Translation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.25435" target="_blank" rel="noopener">2607.25435</a>、作者：Ram Massas, Michael Margaliot、日期：2026-07-28</div>

**技术总结**：论文使用 nonlinear ribosome-flow model 研究周期性调节翻译速率是否能够提高平均蛋白产量。作者证明，将各阶段速率周期性变化时的平均产量与使用相同时间平均速率的恒定系统比较，周期调节永远不能提高平均产量；只有所有速率共享完全相同的正周期缩放时，产量才不会降低，而这种特殊情况本质上只是重新参数化时间。任何真正不均匀的周期调节都会严格降低平均蛋白产生率。

**为什么与你相关**：你在 E. coli 蛋白表达和胞内矿化项目中考虑 IPTG、arabinose 或温控诱导，并希望通过表达阶段实现致死筛选。这篇提示：若目标是最大化平均产量，频繁的脉冲式或不同步诱导可能付出翻译效率代价；但这种代价也可能被有意利用，以降低瞬时毒性、调节纳米颗粒形成时间窗或同步细胞状态。

**强项**：给出严格的非正增益结果；区分同步调节和真正非均匀调节；建立了“时间控制—产量”的明确 trade-off；可用于设计连续诱导和脉冲诱导对照。

**限制**：理论指标是平均翻译产量，不包含蛋白折叠质量、宿主死亡、转录调控和诱导剂动力学；对有毒蛋白，较低平均产量可能反而提高最终可回收产量；不同步调节在现实中还可能改变细胞群体异质性。

**具体后续实验**：对一个低毒对照蛋白和一个具有生长抑制作用的金属结合融合蛋白，比较恒定低强度诱导、等总剂量脉冲诱导和温度周期诱导。同步测量 OD600、CFU、总/可溶蛋白、单细胞荧光分布及纳米颗粒形成。区分“翻译速率下降”与“细胞存活改善导致终点回收量上升”两种效应。

## 本轮小结

**本轮结论**：本轮最值得立即阅读的是： Persistent Manifold Learning ：可直接增加 BDA 的蛋白–蛋白界面几何评价维度； AMPBench-MT ：可作为甜味蛋白多终点、同源控制 benchmark 的设计模板； Single-cell clustering diagnostic benchmark ：适合检查你的 Mus/Acomys 整合是否真的需要复杂深度表示。 今天没有新的 SCI、axon-regeneration、RAG-neuron、ATAC 或 ChromBPNet 专稿。与前几天相比，新增价值主要在于两点：把蛋白评价从单一结构分数推进到 多尺度界面几何和 endpoint-aware benchmark ，以及把表达优化从简单 codon optimization 推进到 多转录本资源分配和时间诱导代价 。 星期五 8:08 ChatGPT 说：
