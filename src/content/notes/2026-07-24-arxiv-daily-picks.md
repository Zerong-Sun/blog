---
title: "arXiv 论文日报 · 2026-07-24"
date: "2026-07-24"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "neuro"
  - "ai-methods"
description: "截至 2026 年 7 月 24 日上午 ，arXiv q-bio 最新完整批次为 7 月 23 日，共 24 条记录 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 24 日上午 ，arXiv q-bio 最新完整批次为 7 月 23 日，共 24 条记录 。本批次没有直接针对脊髓损伤、轴突再生或 RAG neuron 的新稿，但出现了两篇与你现有工作高度匹配的论文：一篇直接研究 genomic language model 中的 TF-binding feature，另一篇是抗原条件多模态蛋白设计模型。

## 1. Causal dictionary learning reveals and validates transcription-factor binding features in genomic language models

<div class="paper-meta">作者：Sarwan Ali、日期：2026-07-21</div>

**技术总结**：论文提出一套“稀疏字典学习 + 因果干预”的 genomic language model 解释框架。作者分别在 Nucleotide Transformer 和 DNABERT-2 的隐藏激活上训练 top-k sparse autoencoder，从中提取出大量近似单义、可对应 TF motif 的特征。关键发现是：仅凭特征与 PWM/motif 的相关性，会受到 GC 含量和重复序列严重混杂，产生大量虚假的“TF feature”。因此作者引入 composition-matched、binding-resolved validation，再在模型前向传播中直接消融特定字典方向，观察模型预测分布是否改变。CTCF、GATA1 和 REST 的测试中，两种模型每种条件下有 7–14/15 个候选特征通过因果验证，而 scrambled label 和随机特征对照没有信号。

**为什么与你相关**：这篇几乎直接对应你的 ATF3–SOX11 composite motif、ChromBPNet attribution 和 sequence-model interpretability。它明确证明“模型内部特征与 motif 相关”还不够，必须控制 GC/repeat 混杂，并通过 feature ablation 证明该方向真的被模型用于预测。你的 IG peak、motif hit 和模型输出之间也需要同样严格的因果验证。

**强项**：区分 motif presence 与真实 binding context；使用两个 tokenization 完全不同的 DNA 模型进行重复验证；包含 scrambled labels 和随机特征负对照；从相关解释推进到内部特征因果干预。

**限制**：目前只测试 CTCF、GATA1、REST，并未处理复合 motif；模型内部 feature causally affects prediction，不等于该 feature 对真实细胞表型具有因果作用；论文目前只有一位作者，跨实验室复现仍很重要。

**具体后续实验**：对你的 Mus 2114-bp 序列建立 ATF3–SOX11 causal feature benchmark 。在 Nucleotide Transformer、DNABERT-2 和 ChromBPNet hidden activations 上分别训练 sparse dictionary；候选 feature 必须经过 GC、repeat、motif数量和 peak强度匹配。随后比较四种干预：feature ablation、ATF3 motif scramble、SOX11 motif scramble、双 motif scramble。重点寻找仅在 composite peaks 中出现、且能预测非加性 Δlogcount 的内部特征。

## 2. Antigen-specific Antibody Multi-modal Foundation Model for Functional Antibody Design

<div class="paper-meta">作者：Xiaoliang Shi, Zichen Wang, Runze Ma, Zhongyue Zhang, Shuangjia Zheng、日期：2026-07-22</div>

**技术总结**：论文提出 AAMFM，一个抗原条件的抗体多模态基础模型。模型不是单独建模抗体序列，而是通过 cross-modal adapter 将抗体序列、结构、抗原几何界面和 epitope annotation 映射到共享 latent space，从而显式建模 antibody–antigen pairing。训练后，作者进一步使用 Calibrated Direct Preference Optimization，利用结构先验产生的 preference signal，将模型对齐到 binding-specific design objective；论文报告其在功能抗体设计任务上达到领先表现，并公开了代码。

**为什么与你相关**：对 BDA 平台，这篇代表比“文本提示 → 单链序列”更成熟的功能蛋白设计逻辑： 目标上下文 + 界面结构 + 序列生成 + preference optimization 。甜味蛋白也不应只根据“设计一个甜味蛋白”的文本生成，而应显式条件化于 T1R2/T1R3 界面、已知甜味蛋白表面区域和结构先验。

**强项**：显式加入 target/antigen context；同时使用序列、结构、界面和 epitope 多模态信息；Cal-DPO 将结构先验转为候选偏好；代码已公开。

**限制**：抗体具有相对标准化的 framework/CDR 结构，甜味蛋白横跨多个不相关 fold，迁移难度更高；结构先验生成的 preference 仍是 proxy，不等于真实亲和力；摘要尚未说明湿实验验证强度和 hard-negative benchmark 设计。

**具体后续实验**：在 BDA 中建立 Target-conditioned Sweet Protein Design 赛道。输入包括天然甜味蛋白序列/结构、预测 T1R2/T1R3 界面和关键接触残基；比较无条件 PLM、文本条件模型、结构条件模型和 AAMFM-style cross-modal model。使用天然活性突变体作为 positive preference，破坏甜味但保持结构的突变体作为 hard negatives，避免模型只学习 fold 或家族相似性。

## 3. Predictive single cell foundation model for gene regulation and aging with privacy-preserving tabular learning

<div class="paper-meta">作者：Jiayuan Ding, Jianhui Lin, Ziyang Miao, Nils Mechtel, Shiyu Jiang, Yixin Wang, Zhaoyu Fang, Jorge D. Martin-Rufino, Chen Weng, Reuben Saunders, Weize Xu, Jonathan S. Weissman, Min Li, Jiliang Tang, Wei Ouyang, Yuancheng Ryan Lu, Xiaojie Qiu、日期：2026-07-06；7 月 23 日 cross-list 至 q-bio</div>

**技术总结**：作者提出 Tabula，将单细胞表达视为无序表格数据，而不是套用自然语言中的有序 token 假设。模型结合 federated learning，使多机构可在不共享原始数据的情况下联合预训练；配套的 Chiron 平台负责去中心化训练。论文报告 Tabula 在造血、胰腺发育、神经发生和心脏发生中捕获组合调控逻辑，并利用成对年轻/衰老人类成纤维细胞数据，通过年龄与细胞身份联合评分，优先推荐候选 rejuvenation factors。

**为什么与你相关**：这篇对你的 Mus/Acomys RAG neuron 最有价值的部分，不是隐私，而是它将“组合调控逻辑”和“目标状态 + 身份保持”同时纳入候选因子排序。你也需要寻找能提升 RAG program、但不破坏 neuronal identity 或诱发过强 stress/apoptosis 的 TF 组合。

**强项**：承认基因表达不是自然语言式顺序数据；涵盖组合调控和 in silico factor prioritization；包含 neurogenesis 场景；可支持跨机构数据而不交换原始细胞矩阵。

**限制**：首次提交并不是最近两天，只是本周进入 q-bio recent；主要基于 scRNA-seq，不直接利用 ATAC、motif 或 enhancer grammar；虚拟细胞预测仍可能依赖训练数据中的相关性，不能替代真实 TF perturbation。

**具体后续实验**：定义两个目标分数： RAG score 和 neuronal identity score ，另加 stress/apoptosis penalty。输入 ATF3、SOX11、KLF6、JUN、STAT3、SPRR1A 等单因子与组合扰动，比较 Tabula-style prioritization、GEARS类方法和简单 module-score regression。最重要的测试是 Mus 训练、Acomys 验证，以及 3/7 dpi 训练、28 dpi 验证。

## 4. Making Single-Cell Data Distillation Auditable: Traceable Real-Cell Coresets via Discrete Min-Max Selection

<div class="paper-meta">作者：Yaodi Luo, Peize He, Bowen Han, Lingbei Mengg、日期：2026-07-20</div>

**技术总结**：该论文关注 single-cell dataset compression 的可审计性。普通数据蒸馏可能产生不存在于实验中的 synthetic expression profiles，导致异常预测无法回溯。作者提出只保留真实细胞 ID 和真实 gene symbol 的 coreset：Fixed-CF 做静态 characteristic-function matching；Minmax-CF 则通过 entropy-regularized discrete min–max optimization，持续提高当前保存最差方向的权重，并且只选择实际测得的细胞。三个数据集的 donor、technology 和 perturbation shift 测试中，Minmax-CF 在 MS 数据上保留 Full 模型 96.52% 的 balanced accuracy，在 hPancreas all-gene 设置下获得中位 2.55× GPU 加速，并在 Norman perturbation 数据上取得最低 pathway error。

**为什么与你相关**：你的 Mus/Acomys neuron 数据细胞量并非特别夸张，但未来做 BDA 或 RAGBench 时，需要公开一个规模可控、又能回溯原始样本的 benchmark。使用真实细胞 coreset 比生成 synthetic cells 更适合科研审计，也方便检查某项预测是否由特定动物、时间点或低质量细胞驱动。

**强项**：每个压缩样本均可追溯到真实细胞和 assay metadata；专门测试 donor、technology 和 perturbation shift；同时报告准确度、pathway error、计算收益和失败条件。

**限制**：作者明确指出 rare states、部分技术迁移和 unseen perturbation components 仍较弱；这对稀有 RAG neurons 恰好是关键风险；压缩后维持总体分类性能，不代表保留稀有 enhancer–TF 机制。

**具体后续实验**：在 Mus/Acomys neurons 上按 5%、10%、20% coreset 比例测试 Minmax-CF、随机抽样、按 cluster 分层抽样和 sketching。除总体 cell-type accuracy 外，必须单独评估 RAG cell recall、每个 dpi/动物覆盖、ATF3/SOX11 module preservation、ATAC peak coverage 和 cross-species enhancer coverage。若 coreset 丢失 rare RAG state，则不能用于机制 benchmark。

## 5. Markov state models revisited: Principles and algorithms for unbiased observables

<div class="paper-meta">作者：David Aristof, Robert J. Webber, Daniel M. Zuckerman、日期：2026-07-21</div>

**技术总结**：论文重新审视分子动力学中的 Markov state model。传统 MSM 将全部 MD 数据整理为单一 transition matrix，并选择足够长的 lag time 以近似满足 Markov 性；这样既会产生可避免的模型偏差，又会掩盖短时间尺度过程。作者证明，在无限且正确加权的数据极限下，可以在任意固定 lag time 和固定 coarse-graining 下获得无偏的 coarse-grained observable。关键变化是使用两个 transition matrices：一个表示 equilibrium dynamics，另一个表示 source–sink recycling dynamics，并针对不同动力学 observable 使用相匹配的矩阵。

**为什么与你相关**：BDA 平台若以后加入 MD、DyneTrion 或多构象动力学，不能仅依赖静态 RMSD/RMSF；MSM 能估计亚稳态、转移路径和停留时间。但这篇提醒你，标准“一个矩阵解决所有问题”的 MSM 可能产生系统偏差，尤其在短轨迹拼接和结合/解离路径分析中。

**强项**：针对 MSM 基本估计原则，而不是再提出一个黑箱网络；允许在更短 lag time 研究动力学；明确区分 equilibrium 与 source–sink observable。

**限制**：这是理论/算法工作，不是新的蛋白生成模型；无偏性质依赖正确加权和足够采样；对甜味蛋白–受体体系，状态划分与反应坐标仍是主要困难；方法不能弥补完全未采样的构象状态。

**具体后续实验**：对天然甜味蛋白和少量 AI 候选先做多条短 MD，建立同一 coarse-graining 下的传统单矩阵 MSM 与双矩阵 MSM。比较 folding-core stability、interface-contact lifetime、loop-state populations 和 source-to-bound mean first-passage time；检查候选排名是否受 MSM estimator 选择显著影响。

## 本轮小结

**本轮结论**：最值得立即阅读的是： Causal dictionary learning ：直接关系到你的 ATF3–SOX11 motif、ChromBPNet attribution 和 DNA foundation model解释是否可信。 AAMFM ：代表当前功能蛋白设计从“单链生成”转向“目标条件、多模态界面和 preference alignment”的主流方向。 Tabula ：适合把 RAG TF 候选筛选定义为“提高再生状态，同时保持神经元身份”的多目标问题。 本批次没有直接的 SCI、axon-regeneration 或 RAG-neuron 新论文。今天不建议为了覆盖每个兴趣标签而加入低相关论文；上述五篇分别覆盖了你当前最实际的五个模块： 调控模型解释、目标条件蛋白设计、虚拟细胞扰动、可审计单细胞 benchmark、蛋白动力学评价 。 7月25日周六 8:22 ChatGPT 说：
