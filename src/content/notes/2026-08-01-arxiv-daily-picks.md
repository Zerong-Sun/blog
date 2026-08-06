---
title: "arXiv 论文日报 · 2026-08-01"
date: "2026-08-01"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "genomics"
  - "neuro"
  - "ai-methods"
description: "截至 2026 年 8 月 1 日上午 ，arXiv 最新完整的 q-bio 批次是 2026 年 7 月 31 日 ，当天共列出 13 篇 recent submissions。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 8 月 1 日上午 ，arXiv 最新完整的 q-bio 批次是 2026 年 7 月 31 日 ，当天共列出 13 篇 recent submissions。这个批次没有直接针对蛋白生成、甜味蛋白、脊髓损伤、RAG neurons、ATAC-seq、ChromBPNet 或 enhancer grammar 的新稿，因此今天的五篇以“最近 48–72 小时内发布、且方法可以实际迁移到你现有项目”为筛选标准。

## 1. PlantBGC: Transformer for Plant BGC Discovery via Label-Free Domain Adaptation and Weak Supervision

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.27258" target="_blank" rel="noopener">2607.27258</a>、作者：Yuhan Zhao, Nidhi Grover, Zhishan Guo, Ning Sui、日期：2026-07-29</div>

**技术总结**：PlantBGC 将基因组表示为按顺序排列的 Pfam domain token，用 encoder-only Transformer 学习长距离基因组上下文。模型首先在标注相对充分的微生物 BGC 数据上训练，再通过植物基因组上的 masked-language-modeling 进行无标签 domain adaptation，并利用 GO/KEGG 构造弱监督信号以减少 primary-metabolism-like 假阳性。作者报告，植物域适配将 34 个已知 BGC 的完整区域召回率从 29.4% 提高到 67.6%，同时预测区域比 plantiSMASH 更紧凑。

**为什么与你相关**：这是今天对 regulatory genomics 和跨物种建模最有迁移价值的论文。它处理的问题与你的 Mus→Acomys enhancer 分析高度相似：标签主要来自一个数据丰富域，但目标物种存在显著 domain shift，而且目标区域的功能依赖长距离序列或结构上下文，而不仅是单个 motif。你可以把 Pfam-domain token 替换为 motif、ATAC peak、TF footprint、基因和 peak–gene link，构建跨物种调控区域表示。

**强项**：明确处理跨物种/跨域迁移；把无标签预训练和弱监督结合；评价了区域边界完整性，而不只是逐 token 分类；leave-class-out 结果比随机划分更接近真实新类别泛化。

**限制**：BGC 是连续基因簇，enhancer–gene 调控则可能跨越很远距离并具有多对多连接；GO/KEGG 弱标签本身会引入已知知识偏差；植物 BGC 的 domain 顺序不等同于 DNA motif grammar；只有 34 个植物阳性区域，统计稳定性仍有限。

**具体后续实验**：构建 CrossSpecies-RegTransformer 。输入单位设为有序的 ATAC peaks，每个 token 包含 motif composition、peak accessibility、ChromBPNet logcount、peak–gene link 和相邻基因信息。先在 Mus 训练，再用未标注 Acomys peaks 做 masked-context adaptation；比较零适配、无标签适配和少量 Acomys 弱监督三种条件下，对已知 RAG-associated peaks 和 ATF3–SOX11 composite peaks 的恢复能力。

## 2. Identifying common backbones of interactions underlying food webs via non-deterministic alignments

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.27496" target="_blank" rel="noopener">2607.27496</a>、作者：Yifan Xu, Carlos Taveras, Lydia Beaudrot, César A. Uribe、日期：2026-07-29</div>

**技术总结**：论文提出一种基于 Gromov–Wasserstein optimal transport 的非确定性网络比对方法。与传统的一对一节点匹配不同，该方法使用 motif-role profiles 表示节点在局部网络中的结构角色，并允许 many-to-many alignment，从而寻找不同网络中持续存在的交互骨架。作者将方法应用于 129 个非洲哺乳动物食物网，识别出连接性和传递性高于空模型的共享网络骨架。

**为什么与你相关**：Mus 与 Acomys 的神经元亚型、TF、enhancer 和目标基因不一定存在严格一一对应。一个 Mus enhancer 可能在 Acomys 中由多个区域共同承担功能，同一个 RAG module 也可能由不同 TF 组合实现。many-to-many network alignment 比强制 orthologous peak 或 cluster 一一匹配更适合比较跨物种调控网络。

**强项**：允许 many-to-many 对应；匹配依据是网络角色而非名称或单一序列相似度；Gromov–Wasserstein 框架可比较节点集合不同的网络；保留 motif-level 局部结构，适合发现功能等价而非严格同源的模块。

**限制**：原始应用是生态网络而不是基因调控网络；得到的是结构相似性，不自动代表生物学同源或因果等价；网络边权和 motif-role 定义会强烈影响结果；调控网络通常具有方向、符号和细胞状态依赖，复杂度高于食物网示例。

**具体后续实验**：分别构建 Mus 和 Acomys 的 TF–peak–gene 异构网络。节点特征包括 TF motif、ChromBPNet perturbation effect、RNA表达、ATAC可及性和 orthology。比较三种映射：liftOver/序列同源、one-to-one graph matching、many-to-many optimal-transport alignment。重点分析目前无法直接映射的 Mus composite peaks，判断它们是否能在 Acomys 中匹配到功能等价的多个 enhancer。

## 3. Stimulus-Evoked Network Dynamics in Human Cortical Organoids: From a Graph-Computational Framework to Repeated-Stimulation Depression

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28068" target="_blank" rel="noopener">2607.28068</a>、作者：Esmaeil S. Nadimi, Vinay C. Gogineni, Jan-Matthias Braun, Martin Røssel Larsen, Victoria Blanes-Vidal, Helle Bogetofte Barnkob、日期：2026-07-30</div>

**技术总结**：作者使用纵向高密度微电极阵列数据，建立 stimulus-conditioned functional graph、图约束动力学模型和多个传播深度指标，尝试刻画人皮层类器官的刺激响应。数据核查后发现，响应并不是逐步向外传播，而是近同步网络 burst，因此原先设计的传播指标并不适用。重新围绕同步性、响应细胞群大小和共享变异分析后，作者发现重复刺激会使响应逐日减弱并空间收缩；使用首次刺激的发育匹配对照后，首次刺激类器官激活了 93% 阵列，而已有五次刺激经历的类器官仅激活约 10%。

**为什么与你相关**：它对你的神经损伤项目最大的价值是“负结果驱动的模型修正”。在 RAG 单细胞或 RNAscope 数据中，先验模型可能假定 injury signal 沿距离连续传播，或假定伪时间代表真实状态转移；但如果数据表现为近同步激活、细胞选择性存活或刺激历史效应，继续套用传播模型会产生错误机制解释。

**强项**：对采样率和刺激时间进行了数据审计；没有隐藏传播模型失败的负结果；使用刺激初次暴露的发育匹配对照解决成熟与重复刺激混杂；明确区分模型不可适用与生物学不存在传播。

**限制**：只有三个类器官，样本量很小；电活动网络与转录组 RAG 状态不同；类器官缺少成熟脊髓损伤中的免疫、胶质和 ECM 环境；同步 burst 不能直接解释 ATF3/SOX11 或 chromatin remodeling。

**具体后续实验**：在 Mus/Acomys 数据中建立“传播假说审计”：比较 RAG score 与距损伤中心是否呈连续梯度、阈值式边界或离散细胞群响应。对空间图模型加入位置置换、动物级 bootstrap 和首次损伤/重复刺激对照；只有在观测到可靠的距离依赖时间延迟时，才使用传播或 message-passing depth 解释。

## 4. IndelFreeAligner: A Streaming Aligner for Comprehensive Gapless Alignment Against Terabase-Scale References

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.27291" target="_blank" rel="noopener">2607.27291</a>、作者：Brian Bushnell、日期：2026-07-29</div>

**技术总结**：IndelFreeAligner 是面向少量短查询序列与超大参考库比对的 streaming gapless aligner，不需要提前建立庞大索引。它提供 brute-force 和 indexed 两种模式，并用 Monte Carlo 方法自适应确定 seed-hit threshold。作者报告，对一个查询比对 4-Gbp 参考时，运行时间约 1.7 秒，相比包含建索引时间的 Bowtie1 快约 607 倍；对 560-GB 压缩 RefSeq bacterial database 的十条查询，只需约 8 GB 内存。

**为什么与你相关**：你现在有数百个 ATF3–SOX11 motif hits、候选 enhancer、短调控元件和潜在 AAV regulatory elements，需要在多个物种或大型基因组数据库中快速寻找近似匹配。对于“不允许 indel、只关心固定长度 motif/短片段替换”的问题，这种 streaming 方法比为每个参考物种单独建立索引更方便。

**强项**：对少量 query、巨大参考库场景效率高；内存不随参考库总大小增长；brute-force 模式理论上可穷尽；可直接设置 mismatch 上限；工具已集成在 BBTools 中。

**限制**：完全不处理 indel，而 enhancer 演化中 indel 和 motif-spacing 改变非常常见；gapless match 不能确认 orthology；高 mismatch 条件下 indexed mode 不再保证绝对无漏检；单作者方法仍需要独立 benchmark；它不能替代 whole-genome alignment 或 synteny analysis。

**具体后续实验**：用它做一个严格限定的 motif-neighborhood scan ，而不是 enhancer orthology 主方法。把 660 个 Mus composite hits 的核心 motif及±10–30 bp flank 在 Acomys、rat 和 human 基因组中快速扫描；随后仅对命中区域进行局部 gapped alignment、synteny 检查和 ChromBPNet预测，比较“核心 motif 保留但周围 grammar 改变”和“完整局部序列保留”两类情况。

## 5. Causal Architecture Dynamics Prior to Arrival of Self-replicators in a Model of Catalytic Networks Relevant to Origin-of-Life

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.28250" target="_blank" rel="noopener">2607.28250</a>、作者：Federico Pigozzi, Michael Levin、日期：2026-07-30</div>

**技术总结**：作者在 GARD 催化网络模型中分析自复制结构出现之前的 information-theoretic causal architecture。结果显示，系统中的 causal emergence 在首个自复制结构出现前已经上升，并能预测自复制的到来；人为提高 causal emergence 会延长自复制结构的寿命，而降低它则减少这些结构的丰度。作者据此提出，integrated causality 可能不仅是观察指标，也可能成为操控复杂网络稳定性和持续性的控制参数。

**为什么与你相关**：它与神经或蛋白项目没有直接对象重合，但对 RAG network persistence 有理论启发。Mus 和 Acomys 的区别可能不是某一个 TF 表达量，而是整个 TF–enhancer–gene 系统在进入稳定 RAG 状态前，是否出现了更高层级的集成因果结构。单基因 DEG 或 pairwise correlation 可能看不到这种网络级临界变化。

**强项**：区分复制/稳定状态出现之前和之后的因果结构；不仅做相关分析，还通过干预 causal emergence 检验其功能作用；提供了寻找“状态形成前预警信号”的思路。

**限制**：GARD 是起源生命的抽象催化网络，不能直接映射到哺乳动物调控网络；causal emergence 的估计通常对状态离散化和模型选择敏感；在 observational single-cell 数据中很难进行严格因果干预；高集成因果并不必然意味着再生性状态。

**具体后续实验**：在 Mus/Acomys injury time course 中计算多个网络级预警量：TF–gene conditional mutual information、module integration、可预测性增益和状态转移熵。检验这些指标是否在 ATF3 或 SPRR1A 达到表达峰值之前发生变化。若 Acomys 在 1 dpi 已表现出更强的模块整合，而 Mus 只表现为单个 TF 瞬时升高，可据此优先设计 ATF3+SOX11 或多节点组合扰动，而不是单因子过表达。

## 本轮小结

**本轮结论**：今天的最新批次与核心研究方向匹配度偏低，没有值得替代前几天蛋白生成或 ChromBPNet相关论文的直接新稿。实际优先级是： PlantBGC ：最适合迁移到 Mus→Acomys 的无标签 domain adaptation 与弱监督调控区域识别。 非确定性网络比对 ：适合解决跨物种 enhancer/GRN 不严格一一对应的问题。 皮层类器官网络动力学 ：最重要的启示是先验证传播模型是否适用，并认真使用负结果和匹配对照。 IndelFreeAligner ：可作为大量短 motif/flank 的快速预筛工具，但不能替代真正的跨物种 enhancer mapping。 Causal architecture dynamics ：属于较远的方法学启发，适合探索 RAG 状态形成前的网络级预警指标。 星期一 8:56 ChatGPT 说：
