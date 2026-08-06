---
title: "arXiv 论文日报 · 2026-08-05"
date: "2026-08-05"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 8 月 5 日上午 ，最新可核实的一批相关 新稿主要提交于 7 月 31 日至 8 月 3 日 ；另有一篇与蛋白/DNA 离散生成高度相关的论文在 8 月 3 日更新了 v2 。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 8 月 5 日上午 ，最新可核实的一批相关 新稿主要提交于 7 月 31 日至 8 月 3 日 ；另有一篇与蛋白/DNA 离散生成高度相关的论文在 8 月 3 日更新了 v2 。最新批次仍未出现直接聚焦脊髓损伤、轴突再生、RAG neurons、ATAC-seq、ChromBPNet 或 enhancer grammar 的强匹配论文，因此本轮优先选择能直接改进你的 蛋白生成、跨物种序列建模、单细胞扰动预测和 GRN 分析 的五篇。 +1

## 1. Plug-and-Play Guidance for Discrete Diffusion Models via Gradient-Informed Logit Correction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.06303" target="_blank" rel="noopener">2606.06303</a>、作者：Hongkun Dou、Zike Chen、Fengji Li、Hongjue Li、Yue Deng、日期：2026-06-04 首次提交； 2026-08-03 更新 v2</div>

**技术总结**：论文提出 GILC，一种无需重新训练离散扩散模型的 inference-time guidance 方法。其核心是将预训练 denoiser 复用为变分代理，在不显式计算高维离散 Jacobian 的情况下，直接修正模型对 clean sequence 的预测 logits。该方法兼容可微和不可微 reward，并在 DNA、蛋白序列和小分子生成任务上测试；作者报告它在多项任务中优于已有 training-free guidance，部分场景甚至超过专门微调。

**为什么与你相关**：这是本轮对 BDA 蛋白设计最直接的一篇。你可以在不重训 Protein Diffusion backbone 的前提下，用甜味概率、二硫键几何、溶解性、聚集风险、受体界面分数或 ChromBPNet-like DNA reward 引导生成。相比只在生成结束后筛选，GILC 能在每一步残基或碱基去噪时注入目标。

**强项**：training-free；可适配不可微 oracle；同时覆盖 DNA 与蛋白序列；不绑定某个特定生成器；适合在 BDA 中作为统一的 guidance adapter。

**限制**：reward model 的系统偏差会被直接放大；logit correction 可能降低多样性；计算上仍需反复评估 reward proxy；摘要没有证明更高计算指标会转化为更高湿实验成功率；复杂糖基化和多构象功能难以压缩为单一 reward。

**具体后续实验**：在同一蛋白 diffusion 模型上比较四组：无 guidance、classifier guidance、rejection sampling、GILC。目标设置为 brazzein-like 小型甜味蛋白，联合使用结构可设计性、二硫键、低聚集风险和 T1R2/T1R3 界面 proxy。固定完整结构预测预算，比较有效序列率、候选多样性、top-k 综合得分及 reward hacking 频率。

## 2. Evolutionary Curriculum Learning Improves Biological Sequence Modeling

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.00697" target="_blank" rel="noopener">2608.00697</a>、作者：Richard Zhu、Kento Nishi、日期：2026-08-01</div>

**技术总结**：该论文指出，传统 MSA-VAE 将所有同源序列视为可交换样本，忽略序列间由近及远的进化结构。作者提出 Evolutionary Curriculum Learning：先让模型学习与锚点进化距离较近的序列，再按照幂律进度逐渐加入更远的同源序列。在 EVE 蛋白变异效应预测和 RfamGen RNA 生成中，该训练顺序提高了性能和随机种子稳定性；例如 PTEN 的 ClinVar 分类在五个种子中均达到报告的满分 AUROC，而普通训练结果波动较大。

**为什么与你相关**：这与 Mus–Acomys 跨物种工作以及甜味蛋白家族建模都高度吻合。模型可能不应该一开始就混合距离很远的物种或蛋白家族，而应先学习局部 sequence grammar，再逐步扩大到远缘序列。它也适合测试你的跨物种 enhancer 或 protein family model 是否因远距离序列过早加入而训练不稳定。

**强项**：训练策略简单，可加在现有 VAE/MSA 模型上；明确使用系统发育距离；在两个不同生物序列领域验证；提升的不只是均值，也包括训练稳定性。

**限制**：当前主要验证在 MSA-VAE，而不是大型 protein LM 或 diffusion model；p53/PTEN 等任务较有限；高 AUROC 可能受变异数据和家族覆盖影响；RNA 仅测试三个家族，作者也承认家族级统计证据不足。

**具体后续实验**：对 Mus/Acomys 相关蛋白或甜味蛋白建立三种 curriculum：随机混合、按 sequence identity 分层、按 phylogenetic distance 逐步扩展。对蛋白任务评价 held-out family 的 fitness、结构可设计性和生成多样性；对调控 DNA，可先学习 Mus 近缘啮齿类 enhancer，再加入 Acomys 和更远物种，检查 ATF3–SOX11 composite grammar 的跨物种预测是否改善。

## 3. Response Magnitude as a Dominant Signal for Held-Out CRISPRi Perturbation Effect Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.00152" target="_blank" rel="noopener">2608.00152</a>、作者：Mehrdad Shoeibi、Niloofar Yousefi、日期：2026-07-31</div>

**技术总结**：论文重新分析 Virtual Cell Challenge 中 held-out CRISPRi target 的效应预测，发现模型表现很大程度上由四个低维“response magnitude”标量驱动，而不是复杂的 2,000 维表达模式。一个仅使用这四个标量的线性回归优于多种只看高维表达的模型；加入这些标量的随机森林也明显优于作者测试的深度 MLP。更重要的是，作者指出部分公开评测列衡量的是 transcriptome-wide response breadth，而不是目标基因效应强度，因此可能在无意中评价了错误的 endpoint。

**为什么与你相关**：这篇对未来 ATF3、SOX11、KLF6 等 perturbation benchmark 很重要。模型可能看似准确，实际上只是在预测“这个扰动总体有多强”，而非具体恢复了哪些 RAG genes 或 enhancer-mediated effects。对 BDA 或虚拟细胞横评，应把总体响应幅度与基因特异方向、pathway specificity 分开。

**强项**：使用严格 held-out target-gene split；认真比较简单基线与深度模型；做了跨数据集 zero-shot transfer；揭示 benchmark endpoint 的语义错位问题。

**限制**：主要结论围绕 response magnitude，而非完整表达向量预测；作者的深度模型是 proof-of-concept，不能代表全部 foundation models；CRISPRi 与 TF 过表达、损伤诱导或跨物种状态迁移并不完全相同。

**具体后续实验**：为 RAG perturbation 建立三层评测：①整体 response magnitude；②RAG module、stress module、neuronal identity module 的方向和幅度；③ATF3/SOX11 候选靶基因的 gene-specific ranking。先用四至十个简单统计特征建立基线，再比较 scGPT、GEARS 类模型，避免深度模型只是重复学习总体效应强度。

## 4. Beyond Gene Reconstruction: Learning Cell Representations through Complementary Transcriptomic Views

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.00985" target="_blank" rel="noopener">2608.00985</a>、作者：Jiaqi Xiong、Yuntao Hu、Yu Zheng、Yifei Shi、Xinyue Guo、Jiaxin Qi、日期：2026-08-02</div>

**技术总结**：论文认为，single-cell foundation models 常用的 masked gene reconstruction 更偏向学习基因间依赖，却不直接优化 whole-cell representation。作者提出 complementary-view contrastive pretraining：依据共表达结构将同一个细胞的基因划分成两个互补视图；为了阻止模型仅凭基因集合身份完成对比任务，他们固定 gene identity、打乱 expression value 构造 hard negatives；同时使用 competence-gated controller，待模型具备一定重建能力后再逐步启用对比损失。该方法在细胞类型注释和六个 GRN benchmark 上取得有竞争力的结果，并报告最高的平均 GRN AUROC/AUPRC 点估计。

**为什么与你相关**：你的 Mus/Acomys 神经元分析既需要保持细胞身份，也需要捕捉 RAG state 和 TF–gene network。单纯重建表达可能更重视高表达 housekeeping genes，而 complementary views 有机会迫使模型学习跨基因模块的一致细胞状态。

**强项**：将 cell representation 作为明确训练目标；基于共表达而非随机拆分基因；设计了防 shortcut 的 hard negative；同时评价 annotation 和 GRN inference。

**限制**：目前仅是 9 页短稿；没有 scATAC 或 multiome 结果；共表达图本身可能受到 batch、cell composition 和 dropout 影响；平均 GRN 指标最高，但不同网络的最佳 variant 不一致，说明泛化尚不稳定。

**具体后续实验**：将每个神经元拆分为两个生物学互补视图：一侧为 TF/RAG/stress genes，另一侧为 axon-growth、identity 和 effector genes。比较随机视图与共表达视图，检查 embedding 是否同时保留 neuron subtype、dpi ordering 和 RAG state。进一步把 ATAC gene activity 或 motif accessibility 作为第三视图，测试 RNA–ATAC complementary contrastive learning。

## 5. LLM-Guided Retrieval for Prediction of Molecular Perturbation Responses

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2608.01734" target="_blank" rel="noopener">2608.01734</a>、作者：Betty Xiong、Jan-Christian Huetter、Gabriele Scalia、Tommaso Biancalani、Sepideh Maleki、日期：2026-08-03</div>

**技术总结**：论文将未测量药物–细胞系组合的表达预测简化为 retrieve-and-aggregate：LLM 只负责从已在目标细胞系中测量过的药物中选择生物学相关邻居，随后直接平均这些邻居的 expression delta。作者在 Tahoe-100M 单细胞扰动图谱上测试 unseen-drug、unseen-cell-line 和 open-world 场景，发现这种简单方法优于 drug mean、ChemCPA 和 chemistry-based kNN，尤其在未见细胞系上表现更好；基因表达变化方向的预测也更准确。

**为什么与你相关**：它说明在小样本生物任务中，检索对象选对可能比训练更复杂的 predictor 更重要。对于 Acomys 或新 neuron subtype，可以先检索 Mus 中最相似的 injury state、TF perturbation 或细胞背景，再通过简单聚合形成基线，而不是立刻使用大型生成模型。

**强项**：架构极简、容易审计；严格限制检索池，减少信息泄漏；测试 unseen-drug 和 unseen-cell-line；方向性指标比单纯整体误差更具有生物意义。

**限制**：LLM 的相关性判断依赖已有药理知识，可能偏向研究充分的化合物；简单平均无法表示剂量、相反机制或非线性交互；药物扰动和 TF/CRISPR 扰动的邻域结构不同；检索错误会直接传播到预测结果。

**具体后续实验**：在 Mus→Acomys RAG 映射中建立 retrieve-and-aggregate baseline。对每个 Acomys neuron 或 cluster，从 Mus 中检索最相似的 neuron subtype、dpi、RAG module 和 motif activity 条件，再聚合表达或 ATAC 差异。分别比较纯 expression retrieval、ontology/文献辅助 retrieval 和多模态 retrieval，检验复杂模型是否真正超过这个强基线。

## 本轮小结

**本轮结论**：本轮建议首先处理： GILC ：可直接接入蛋白和 DNA 离散扩散模型，形成统一的 inference-time guidance 层。 Evolutionary Curriculum Learning ：适合跨物种、跨家族和远缘序列训练。 CRISPRi response-magnitude 审计 ：可防止你的虚拟细胞 benchmark 被简单总体效应主导。 Complementary transcriptomic views ：可用于 RAG-state 与 neuron-identity 联合表示。 LLM-guided retrieval ：适合作为跨物种/跨细胞背景预测的强而简单基线。 最新批次没有值得替代既有 ChromBPNet、ATAC enhancer grammar 或 SCI/RAG 机制论文的直接新稿。本轮新增价值主要集中在两个方面： 如何更有效地控制蛋白/DNA 生成，以及如何避免 single-cell perturbation benchmark 被低维捷径或错误 endpoint 主导。 今天 8:34 ChatGPT 说：
