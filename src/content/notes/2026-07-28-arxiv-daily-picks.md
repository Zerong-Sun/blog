---
title: "arXiv 论文日报 · 2026-07-28"
date: "2026-07-28"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "genomics"
description: "截至 2026 年 7 月 28 日早晨 ，arXiv q-bio 最新批次为 7 月 27 日，共 15 条 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 28 日早晨 ，arXiv q-bio 最新批次为 7 月 27 日，共 15 条 。这一批没有直接命中甜味蛋白、蛋白生成、SCI/轴突再生、ATAC-seq 或 ChromBPNet 的新论文；因此本轮按“新近程度 + 对你现有项目能否立即转化”为标准，选出 7 月 23–24 日提交、此前未重点分析的 5 篇。

## 1. Loom: Multi-Region Analysis of Spatial Transcriptomics with Local Neighborhoods and Global Trajectories

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.22505" target="_blank" rel="noopener">2607.22505</a>、作者：Siyuan Zhao, Nafiul Nipu, Hossein Fathollahian, Olga Karginova, Hao Chen, Ameen Salahudeen, G. Elisabeta Marai、日期：2026-07-24</div>

**技术总结**：Loom 是一个空间转录组可视分析系统，重点解决三个经常被割裂的问题：局部微环境、跨样本/区域比较，以及全局伪时间轨迹。它将空间邻域、细胞参考数据、表达动态和轨迹模拟结合，用新的 glyph 表示局部组成与状态变化，并允许研究者在不同组织区域和不同样本之间追踪细胞状态转换。作者通过两个病理/肿瘤案例和外部可用性研究进行验证。

**为什么与你相关**：你目前的 Mus/Acomys RAG 分析主要在单细胞空间之外进行，但 RNAscope、NeuN、距损伤中心、rostral/caudal 区域和 dpi 本质上是一个空间—时间联合问题。Loom 的价值不在于新预测模型，而在于如何同时展示“局部损伤微环境”和“全局 injury→RAG trajectory”，适合作为未来 RAG 可视化面板或 BDA 神经组学模块的设计参考。

**强项**：能同时处理局部邻域和全局轨迹；适合跨切片、跨区域和跨样本比较；强调交互式机制探索，而不只是生成静态 UMAP。

**限制**：属于 visual analytics，而不是新的 GRN、ATAC 或 trajectory inference 算法；分析质量仍取决于上游细胞注释和伪时间；目前案例不是神经损伤，也未直接整合 ChromBPNet 或 motif-level evidence。

**具体后续实验**：做一个简化 RAG-Loom 原型：组织坐标上叠加 NeuN、Sprr1a/ATF3 RNAscope、RAG module、ATAC gene activity 和距损伤中心距离；允许按 species、dpi 和 neuron subtype 比较局部邻域。重点展示 Acomys 28 dpi 的 RAG cells 是位于特定损伤边界，还是沿整个 injury axis 广泛保留。

## 2. Refnd: Preventing Data Leakage in Relational Datasets

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.19376" target="_blank" rel="noopener">2607.19376</a>、作者：Anthony Lavertu, Jacob Cote, Jacques Corbeil, Sophie Gobeil, Pascal Germain、日期：2026-06-30 提交；近期进入 q-bio 列表</div>

**技术总结**：Refnd 研究生化数据横评中最常见但经常被忽视的问题：序列、结构和分子之间存在强亲缘关系，随机划分会让训练集和测试集通过近邻、同家族或共享 scaffold 泄漏信息。作者提出 Relational Generative Process 来形式化这种泄漏，并使用 HNSW 近邻图构建可扩展的 split 算法。抗菌肽数据上，Refnd 得到的评测分数低于传统 split，但作者认为这更接近真实泛化能力；工具以 Rust 加速 Python 包形式开放。

**为什么与你相关**：这是本轮对 BDA 蛋白模型横评最实用的一篇。甜味蛋白数量少，而且 brazzein、thaumatin-like、monellin 等家族内部高度相似。如果把同家族突变体随机拆到训练和测试集，模型可能只是识别家族，而不是学会甜味、稳定性或表达规律。

**强项**：直接针对蛋白、肽、小分子和核酸的关系型泄漏；比简单 sequence-identity threshold 更系统；计算复杂度可扩展；可直接加入平台数据划分层。

**限制**：“关系距离”本身仍需选择表示和阈值；过于严格的 split 会显著缩小训练集；避免序列泄漏后，结构、实验室来源和 assay protocol 仍可能泄漏；论文主要展示抗菌肽而非甜味蛋白。

**具体后续实验**：在 BDA 建立三套固定 split：随机 split、family-held-out split、Refnd relational split。对甜味分类、表达预测和稳定性预测分别报告性能下降；同时将天然蛋白、突变体和 AI 生成序列按关联簇整体分配，禁止近邻跨越训练/测试边界。

## 3. Dynamics Decomposition of Boolean Networks: An algebraic foundation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.21795" target="_blank" rel="noopener">2607.21795</a>、作者：Alan Veliz-Cuba, Claus Kadelka, David Murrugarra, Matthew Wheeler, Kiara Boehringer, Benjamin Coberly, Reinhard Laubenbacher、日期：2026-07-23</div>

**技术总结**：论文为 Boolean network 的动力学模块化建立代数基础。作者在“可能动力学”的空间上引入 semiring 结构，使大型网络的全局动力学可以由多个局部模块的动力学系统组合得到。目标不是简单按拓扑切图，而是保证模块分解与吸引子、状态转移和控制行为兼容，从而支持网络降维、逆向工程和控制分析。

**为什么与你相关**：你的 RAG 网络可以自然分成多个模块：损伤感知/AP-1、ATF3–SOX11、STAT3/KLF6、轴突生长基因、stress/apoptosis 和 neuronal identity。传统相关网络很难判断这些模块如何组合产生“短暂 RAG”或“持续 RAG”吸引子。这篇为构建可组合的 Boolean RAG model 提供了更严格的方法学。

**强项**：分解的是动力学而不仅是网络拓扑；适合大型网络模块化；有助于区分局部模块行为和全局吸引子；可用于 perturbation/control 问题。

**限制**：Boolean 状态会丢失 TF 活性强度和连续表达信息；该论文主要是数学框架，没有直接 single-cell benchmark；真实 enhancer–TF–gene 网络存在时间延迟、随机性和多值状态。

**具体后续实验**：先构建 15–30 节点的 RAG-Boolean 网络，将 ATF3/SOX11、KLF6/STAT3、Sprr1a/Gap43 和 stress module 分开建模，再组合动力学。比较 Mus 和 Acomys 参数化网络的吸引子：Acomys 是否出现稳定或更大吸引盆地的 RAG attractor；随后模拟 ATF3、SOX11 单独和组合干预。

## 4. Fluctuation impossibility results for stochastic burst networks

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.20823" target="_blank" rel="noopener">2607.20823</a>、作者：David F. Anderson、日期：2026-07-23</div>

**技术总结**：这篇研究带转录爆发的随机调控网络中，反馈究竟能否同时降低所有组分的表达噪声。作者证明：对于生物学常用的几何分布 burst 模型，无论采用何种非线性交叉调控结构，都存在精确的加权 trade-off，阻止所有节点同时低于各自无反馈基线；在具有全局一致符号结构的网络中，每个节点的 Fano factor 都不能低于对应 burst baseline。同时，作者构造了非几何 burst 的反例，说明结论依赖 burst law。

**为什么与你相关**：你比较 Mus 与 Acomys 时不应只看平均 Atf3、Sox11 或 Sprr1a 表达。不同物种的区别可能体现在细胞间离散度、burst frequency 和状态 persistence。该论文提示：反馈网络通常不能“免费”压低所有基因噪声，某个 RAG module 更稳定，可能伴随另一个节点或时间尺度上的噪声代价。

**强项**：对几何转录 burst 给出严格结果；适用于任意非线性调控结构；明确区分可实现与不可能实现的噪声控制；适合解释单细胞表达异质性。

**限制**：假设稳态，而 injury response 明显是非稳态过程；scRNA dropout 会扭曲 Fano factor；模型不包含染色质开关、细胞间异质性或死亡选择；数学不可实现性不能直接告诉你具体调控边。

**具体后续实验**：对 Mus/Acomys 各 dpi 的 RAG cells，使用适合单细胞计数的 mean–variance 模型估计 ATF3、SOX11、KLF6、Sprr1a 和 Gap43 的残差离散度。检验 Acomys 的 RAG persistence 是整体噪声降低，还是部分核心节点更稳定、其他节点波动更高；再与 motif accessibility 和 ChromBPNet predicted enhancer strength关联。

## 5. Local intercellular coupling is sufficient for long-range calcium signaling

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.21442" target="_blank" rel="noopener">2607.21442</a>、作者：Benjamin M. Goykadosh, Vasuretha Chandar, Harikrishnan Parameswaran、日期：2026-07-23</div>

**技术总结**：作者质疑“长距离 Ca²⁺ 信号必须依靠 IP3 快速扩散”的经典解释，建立了一个最近邻 Kuramoto coupling 模型。每个细胞被视作受局部 IP3 浓度和 refractory period 控制的振荡器，仅通过邻近细胞耦合即可产生跨细胞群体传播的再生性 Ca²⁺ 波。在软硬基质并存的条件下，硬基质上的细胞可牵引软基质邻居，产生有限距离、约八个细胞长度的 traveling wave。

**为什么与你相关**：这篇不是轴突再生论文，但它对损伤微环境有一个有价值的机制启发：局部 ECM stiffness 和细胞邻域可能通过短程耦合产生远距离集体状态，而不需要某个分子长距离扩散。你之前关注肿瘤/细胞硬度，脊髓损伤区域也存在明显 ECM、胶质瘢痕和机械性质差异。

**强项**：提供 diffusion-independent 的长程信号机制；连接细胞内振荡、局部耦合和 ECM stiffness；模型能重现实验观察到的有限传播范围；适合构建空间可检验预测。

**限制**：是计算模型，且主要背景为哮喘和纤维化；Ca²⁺ 波与 RAG neuron transcriptional state 的联系尚未证明；Kuramoto oscillator 会简化真实钙通路；组织中还存在旁分泌、gap junction 和神经活动等混杂机制。

**具体后续实验**：在脊髓损伤切片或培养模型中，将距损伤中心、ECM stiffness marker、Ca²⁺ activity 与 ATF3/Sprr1a expression 联合测量。分析 RAG cells 是否更集中在刚度转换边界，并建立最近邻空间图，检验局部耦合是否比纯距离扩散模型更能解释状态传播。

## 本轮小结

**本轮结论**：本轮最值得立即处理的是： Refnd ：应直接进入你的 BDA 横评基础设施，否则十个模型之间的比较可能被家族和序列近邻泄漏污染； Loom ：适合作为 Mus/Acomys 损伤空间—时间可视化模块的设计参考； Boolean dynamics decomposition ：可把 ATF3/SOX11/KLF6 和 RAG genes 从相关网络推进到模块化状态动力学。 最新批次没有新的蛋白生成或甜味蛋白专稿，因此本轮没有重复推荐前几天已经覆盖的 AAMFM、环肽 ensemble 或其他旧模型。 7月29日周三 8:59 ChatGPT 说：
