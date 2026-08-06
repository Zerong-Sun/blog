---
title: "arXiv 论文日报 · 2026-08-06"
date: "2026-08-06"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 8 月 6 日早晨 ，arXiv 最新可核实的 q-bio 新列表标记为 2026 年 8 月 5 日 ，共 32 条；本轮最相关的新稿实际均于 8 月 3 日 UTC 提交。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 8 月 6 日早晨 ，arXiv 最新可核实的 q-bio 新列表标记为 2026 年 8 月 5 日 ，共 32 条；本轮最相关的新稿实际均于 8 月 3 日 UTC 提交。最新批次仍没有直接聚焦脊髓损伤、RAG neuron、ATAC-seq、ChromBPNet 或 enhancer grammar 的论文，因此以下按“与现有蛋白设计、单细胞 RAG 分析和实验验证流程的实际距离”排序。

## 1. Expanding Protein Structure Prediction into Conformational State Space

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.02866" target="_blank" rel="noopener">2608.02866</a>、作者：Devlina Chakravarty、Justin J. Miller、Da Teng、Yousuf O. Ramahi、Patrick Bryant、Camila Neira-Mahuzier、César A. Ramírez-Sarmiento、Sarah Rauscher、Gregory R. Bowman、Pratyush Tiwary、Lauren L. Porter、日期：2026-08-03</div>

**技术总结**：这篇观点/综述论文认为，当前“从序列预测一个主构象”的问题即使接近解决，也不足以描述蛋白功能。作者建议把结构预测重新定义为 conformational state-space inference ：需要同时恢复可访问的构象状态、状态间能量和动力学关系、环境依赖性，以及突变、配体或其他扰动如何改变状态占据概率。论文综合讨论深度学习 ensemble generator、分子模拟和实验约束，并提出从单结构预测过渡到状态空间预测的研究路线。

**为什么与你相关**：这是本轮对甜味蛋白和结合蛋白设计最直接的论文。T1R2/T1R3 受体激活、甜味蛋白表面 loop、糖基化以及 binder 的诱导契合都可能依赖构象分布，而不是某一张 AlphaFold 静态结构。你的 BDA 平台若只保留单结构 pLDDT、PAE 或单次 docking score，可能会系统性遗漏通过改变构象占据而发挥功能的候选。

**强项**：将 ensemble、能量、动力学、实验约束和扰动响应纳入统一问题定义；明确指出“结构准确”与“功能状态预测”并非同一任务；作者团队覆盖机器学习、增强采样、动力学和实验结构生物学，提出的路线具有较强跨方法视角。

**限制**：这是一篇路线图而不是新算法，没有统一 benchmark 或可直接复现的模型；真实状态占据和转变速率通常缺少训练标签；生成更多构象不等于正确恢复状态空间；糖基化、膜环境和受体复合物会进一步增加计算成本。

**具体后续实验**：在 BDA 中建立 Conformational-Ensemble Track 。对 brazzein、monellin、thaumatin 的天然序列、失活突变和 AI 候选分别生成 20–50 个构象，并比较 single-structure score 与 ensemble 指标：界面接触概率、loop 状态占据、构象熵、不同 T1R2/T1R3 模型上的结合稳定性。重点检查已知失活突变是否表现为主结构近似不变、但功能相关状态占据发生偏移。

## 2. Scaling an Autoregressive Transformer for Single-Cell Generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.02961" target="_blank" rel="noopener">2608.02961</a>、作者：Aleksandr Sharipov、Yusif Mukhtarov、Igor Molybog、日期：2026-08-03</div>

**技术总结**：作者将单细胞表达向量先通过学习得到的 quantized VAE tokenizer 离散化，再使用 causal Transformer 自回归生成细胞表达表示。模型接受某一细胞类型的 held-out 表达向量作为条件，生成更多该类型细胞，并比较生成分布与真实分布的生物学一致性。论文进一步系统改变模型参数量和训练数据量，拟合单细胞 foundation model 的双指数 scaling law 和 compute-optimal frontier，并讨论向扰动响应预测微调的可能性。

**为什么与你相关**：你的 Mus/Acomys neuron 数据存在 dpi 和 RAG 状态严重不均衡的问题，例如 Mus 的 3 dpi、7 dpi 细胞数量明显少于早期时间点。该模型可作为生成稀有 RAG state 或进行数据规模实验的参考，也能帮助估算部署单细胞生成模型时，增加参数与增加训练细胞数量哪一个更划算。

**强项**：同时研究生物学生成质量和计算 scaling，而不是只展示 UMAP；采用离散 tokenizer，使成熟的自回归 Transformer 工具链可用于单细胞数据；提出 compute-optimal frontier，对平台硬件规划具有直接价值。

**限制**：模型目前主要生成已知 cell-type 分布，不等于能预测新的 injury state 或未见扰动；VAE 离散化可能丢失低表达 TF、稀有转录本和连续表达差异；整体分布相似可能掩盖错误的基因协方差和动物间变异；生成细胞不能替代新的生物学重复。

**具体后续实验**：先在 Mus 数据内部做严格测试：隐藏一个 animal，而不是随机隐藏细胞；分别生成 U、1、3、7、28 dpi 的 neuron vectors。评价 RAG marker、ATF3–SOX11 共表达、gene–gene covariance、动物级差异和 rare-state coverage。随后测试 Mus 训练模型是否能通过小规模 Acomys fine-tuning迁移，而不是把合成细胞加入差异表达统计。

## 3. REDE: A Quantitative Framework for Differential-Expression Reproducibility and Diagnostic Transfer Across Nine Cohorts and Three Cancers

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.02796" target="_blank" rel="noopener">2608.02796</a>、作者：Athanasios Angelakis、日期：2026-08-03</div>

**技术总结**：REDE 将差异表达“可重复性”拆成七个层级，包括 DEG 数量、精确基因成员、排名重叠、效应方向、预设基因确认、通路复制、分类性能和固定阈值迁移。作者在九个独立癌症队列中发现，完整 DEG 列表在两个验证队列中的确认率仅约 15.5%–39.5%，大效应基因和通路层面明显更稳定。论文还提出 REDE-2Fold：在发现队列内部按患者拆成两半，只有在两半中方向相同的基因才进入候选面板。

**为什么与你相关**：这篇非常适合校正 Mus–Acomys RAG 候选筛选逻辑。你现在拥有不同动物、dpi、物种以及 RNA/ATAC 多层证据；某个基因在一次 DEG 中显著，并不意味着它在动物、物种或模态之间稳定。REDE 的最大价值是明确区分“某个基因显著”“效应方向可重复”“通路稳定”和“可以用于外部预测”这些完全不同的结论。

**强项**：强制使用独立验证和锁定阈值；不把高 ROC-AUC 自动等同于可部署性；显示 pathway-level signal 通常比 exact DEG membership 更稳定；REDE-2Fold 是容易加入现有 Seurat/pseudobulk 流程的最低限度稳定性检查。

**限制**：原始数据是 bulk microarray 和癌症队列，而不是单细胞神经损伤；简单二折会降低小样本功效；方向一致仍不能排除批次、细胞组成或测序深度混杂；该框架评估重复性，不证明因果调控关系。

**具体后续实验**：将现有 RAG 候选改为多层稳定性评分：①每个物种内 animal-split pseudobulk 方向一致；②跨 dpi 时间趋势；③RNA 与 ATAC/peak–gene link 一致；④Mus 与 Acomys 是否复制或出现明确 species interaction；⑤是否有 ChromBPNet motif perturbation 支持。最终分别报告“稳定基因”“稳定通路”和“物种特异调控候选”，不要只输出一张 DEG 表。

## 4. A Concentration-Independent Paradigm Rendering Weak Interactions Inherently Quantifiable

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.02865" target="_blank" rel="noopener">2608.02865</a>、作者：Masahiko Yoshimura、Fuyuki Matsuda、Yoshiki Ikeda、Chihiro Mori、Tomoko Yoneda、Minako Kikukawa、Rie Murakami、Chiharu Nogami、Yukihiko Sugita、Yoshiko Nakada-Nakura、Masahiko Tsujimoto、Daishi Fujita、日期：2026-08-03</div>

**技术总结**：论文提出通过控制可访问局部体积，而不是继续提高溶液中的分子数量，来量化极弱相互作用。作者使用 DNA nanocavity 实现纳米尺度空间限制，使局部几何和遭遇概率成为可控变量，并报告可用不足皮摩尔的总样品测量约 10 mM 量级的蛋白–肽弱结合。该体系还可区分“增加局部遭遇概率”的 PPI modulator，而不要求调节剂本身形成高亲和力稳定复合物。

**为什么与你相关**：你的结合蛋白和甜味蛋白候选不一定都形成传统高亲和力复合物。甜味受体激活、弱蛋白–肽结合、瞬时界面以及局部富集可能在常规 SPR、ITC 或 bulk assay 中难以测量。该方法提供了一个重要实验观念：功能可能取决于局部空间几何和接触概率，而不只是溶液中的单一 K D ​ 。

**强项**：提供实验实现而不只是理论概念；样品消耗低；可进入传统高浓度方法难以覆盖的毫摩尔弱结合区域；能够把化学亲和力与局部几何效应分开测量。

**限制**：DNA nanocavity 是人工受限环境，不一定代表细胞膜受体或溶液中的真实几何；空间限制可能引入取向和表面效应；目前尚不能直接说明某个甜味蛋白的生理激活机制；95 页预印本的方法复杂度和独立重复性仍需评估。

**具体后续实验**：不需要立即复制整套 DNA nanocavity。先对甜味蛋白–受体胞外域或弱 binder 建立“bulk affinity vs local-presentation”对照：同一蛋白分别以游离态和可控密度的表面呈递方式测试受体报告信号。若功能效应随局部呈递密度显著变化、但 bulk affinity 很弱，则再考虑与该类纳米空间测量平台合作。

## 5. Learning Molecular Representations from Cellular Phenotypes with Structure Preservation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.02688" target="_blank" rel="noopener">2608.02688</a>、作者：Xuan Lin、Jingyu Sheng、Tengfei Ma、Li Sun、Dapeng Xiong、日期：2026-08-03</div>

**技术总结**：PhenMol 面向分子结构与细胞表型的多模态表示学习。作者指出，单纯最大化跨模态对齐可能扭曲原有化学空间，使结构相似关系被表型信号覆盖。模型因此把表示拆成 shared 和 private components：共享部分学习结构–表型关联，独立的分子分支则保持化学结构邻域。约 3.04 万个 molecule–cell morphology pairs 上，模型在 270 个 bioactivity task、跨模态检索和临床试验结果预测中取得改进，同时比其他对齐方法更好地保持 ECFP4 结构邻域。

**为什么与你相关**：这篇可迁移到 BDA 的“序列/结构/实验表型联合表示”。蛋白候选不仅有序列和结构，还可能有表达量、细胞毒性、结合实验、成像表型和受体激活数据。若直接强制所有模态进入同一个 embedding，模型可能牺牲蛋白家族、fold 或结构邻域，最终把 assay batch 当作功能特征。PhenMol 的 shared/private 解耦是更稳妥的架构。

**强项**：明确处理多模态对齐导致的原始结构空间扭曲；允许表型相关信息和模态特异信息并存；同时检查下游预测和邻域保持，而不是只报告对比学习损失。

**限制**：原论文对象是小分子和 Cell Painting，不是蛋白序列或糖蛋白；ECFP4 邻域比蛋白结构邻域简单；shared/private 的分离可能并不具有唯一解释；细胞表型数据容易受剂量、批次和细胞系影响。

**具体后续实验**：为甜味蛋白建立三分支表示：sequence/private、structure/private 和 assay phenotype；共享空间只学习与甜度、受体激活和表达相关的信号。比较单一拼接 embedding、完全对齐模型和 shared/private 模型，在 family-held-out 条件下测试甜味分类、活性排序和结构邻域保持。尤其检查模型是否把 thaumatin、brazzein 等不同 fold 的甜味蛋白错误压缩成一个无结构意义的簇。

## 本轮小结

**本轮结论**：本轮实际优先级是： Conformational State Space ：应直接改变 BDA 对蛋白结构候选的评价单位，从“一个结构”升级到“状态集合”。 Single-Cell Autoregressive Transformer ：适合评估 RAG 稀有状态生成和单细胞模型的计算扩展规律。 REDE ：可以立即加入 Mus/Acomys DEG、RAG gene 和 peak–gene 候选的稳定性审计。 弱相互作用空间限制测量 ：为低亲和力但可能具有功能的蛋白–蛋白/蛋白–肽作用提供新实验思路。 PhenMol ：适合作为 BDA 多模态表示层的架构参考。 本次最新批次没有直接的新 SCI/axon-regeneration、RAG neuron、ATAC、ChromBPNet 或 enhancer grammar 论文。相较上一轮，最重要的新信息是：蛋白方向需要从静态结构评分升级到 构象状态空间和局部几何依赖的功能评价 ；神经组学方向则应优先提高 候选的跨动物、跨数据集和跨模态可重复性 。
