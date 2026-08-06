---
title: "arXiv 论文日报 · 2026-07-10"
date: "2026-07-10"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "neuro"
  - "ai-methods"
description: "最新检查到 q-bio recent listing 已更新到 2026-07-09 ，当天 q-bio 有 19 条；。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

最新检查到 q-bio recent listing 已更新到 2026-07-09 ，当天 q-bio 有 19 条；但真正贴近你当前方向的仍主要集中在 7 月 6–8 日的蛋白设计 / 蛋白动力学 / single-cell trajectory 方法论文。( arxiv.org )

## 1. Bayesian Learning of Distance Metrics Beyond RMSD for Biomolecule Alignment, Clustering, and Domain Identification

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.07352" target="_blank" rel="noopener">2607.07352</a>、作者：Saumyak Mukherjee, Gerhard Hummer、日期：2026-07-08</div>

**技术总结**：这篇提出 Bayes-optimal RMSD（BRMSD），核心是不要再把所有原子等权放进 RMSD。传统 RMSD 很容易被 flexible loops、disordered regions 主导，而真正稳定的 functional core 反而被淹没。BRMSD 通过 Bayesian posterior 同时优化 per-atom weights 和 structural averages，用一个 position-fluctuation 参数控制从经典 RMSD 到 rigid-core-focused alignment 的过渡，并支持结构比对、domain-focused alignment、trajectory smoothing、soft K-means conformational clustering 和 rigid-domain identification。作者在 SND3 和 adenylate kinase 两个 MD 系统上做了 benchmark，并提供 Python package。( arxiv.org )

**为什么与你相关**：这篇很适合加到你的 BDA 蛋白设计平台里。你现在评估甜味蛋白、糖蛋白、蛋白药物候选时，如果只看全局 RMSD / pLDDT，可能会误判：真正重要的是 receptor-binding interface、二硫键附近、functional patch 或 catalytic motif 是否稳定，而不是整条链平均像不像。

**强项**：比普通 RMSD 更贴近功能区域；可直接用于结构 ensemble、MD、AF/Boltz/OpenDDE 多构象输出的后处理；对 domain motion 和 flexible-loop 问题尤其有用。

**限制**：它本身不是生成模型，也不预测功能；需要有结构 ensemble / MD trajectory / 多构象预测作为输入；权重学习是否总能对应真实 functional importance 仍需验证。

**具体后续实验**：把天然 brazzein、monellin、thaumatin-like proteins 与 AI-generated candidates 的多构象结果输入 BRMSD，分别计算 global RMSD、interface-focused BRMSD、disulfide-neighborhood BRMSD，再看哪些候选在功能区域稳定但整体允许柔性。

## 2. Rethinking Benchmarks and Models for Enzyme Specificity Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.05084" target="_blank" rel="noopener">2607.05084</a>、作者：Elizabeth H. Mahood, Natália Komorníková, Tomáš Pluskal, Pranam Chatterjee、日期：2026-07-06</div>

**技术总结**：这篇重新审视 enzyme–substrate / enzyme–reaction compatibility 模型的 benchmark。作者指出真实 discovery 场景不是随机判断一个 enzyme–substrate pair 是否兼容，而是在一堆相似候选中找真正的 compatible enzyme/substrate。他们 benchmark 了 4 个近期 ES/ER 模型，发现部分模型在未见过的 enzyme 和 substrate 上接近随机；又构建了目前最大的 CYP reaction dataset，包含 2,922 reactions 和 768 enzymes，并发现多数模型 fine-tune 后也不能稳定超过 BLAST baseline。最后他们用 Boltz 的 residue–ligand pair embeddings 训练 supervised classifier，在 CYP ranking benchmark 上超过 BLAST。( arxiv.org )

**为什么与你相关**：这篇对你做 BDA 平台特别重要。它提醒你：模型在普通 AUROC benchmark 上好，不等于能在真实候选筛选中有用。甜味蛋白、蛋白药物、酶设计都应该设计 hard-negative ranking，而不是只做 random negative classification。

**强项**：问题定义非常实际；强调 discovery-relevant benchmark；证明 interaction-aware representation 比单纯序列相似性更有潜力。

**限制**：对象是 enzyme specificity，不是甜味蛋白；CYP 和小型甜味蛋白/GPCR-like taste receptor binding 差异很大；Boltz embedding 的迁移效果需要另测。

**具体后续实验**：给 BDA 建一个 hard-negative benchmark：每个天然甜味蛋白配一组相似但预期失败的突变体/设计体，比较 ESM embedding、Boltz/OpenDDE interface embedding、docking score、BLAST baseline 谁能把真实 positive 排在前面。

## 3. Spectral Diffusion for Protein Dynamics

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.04134" target="_blank" rel="noopener">2607.04134</a>、作者：Hew Phipps, Matteo Cagiada, Santiago D. Villalba, Charlotte M. Deane、日期：2026-07-05</div>

**技术总结**：这篇提出 DynaMode，用 spectral-domain diffusion 快速预测 protein dynamics。核心是用 Fourier transform 作为 inductive bias，把慢构象模式和快原子抖动分开；低频 spectral components 直接编码 per-residue flexibility。模型在 mdCATH 上训练，在 held-out test set 上 RMSF Pearson r 达到 0.844，并提供代码。( arxiv.org )

**为什么与你相关**：你的蛋白设计不能只看静态结构。甜味蛋白、糖蛋白、T1R2/T1R3 interface loop、二硫键附近区域、糖基化位点周围柔性，都可能决定功能、表达和稳定性。DynaMode 可以作为 BDA 里“结构静态合格之后”的 dynamics screening 层。

**强项**：比显式 MD 轻很多；比 pLDDT/静态 RMSD 多出 flexibility 信息；适合批量筛 AI-generated candidates。

**限制**：RMSF 相关性不等于甜味、亲和力或表达成功；对 de novo scaffold 的外推仍需谨慎；不能替代关键候选的真实 MD 或实验验证。

**具体后续实验**：对天然甜味蛋白和 AI 候选统一跑 structure prediction + DynaMode，提取 interface-loop RMSF、global RMSF、disulfide-neighborhood flexibility、glycosylation-site flexibility，并和 docking score / 表面电荷 / BRMSD 联合排序。

## 4. AbICL: In-Context Learning for Antigen-Specific Antibody Affinity Ranking

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.05846" target="_blank" rel="noopener">2607.05846</a>、作者：Zhiyuan Chen, Jing Hu, Junzhe Wang, Yueyang Huang, Xinyi Yang, Zhaoyang Wang, Feng Zhu、日期：2026-07-07</div>

**技术总结**：AbICL 把 antibody affinity ranking 改成 in-context learning 问题。传统方法通常把每个 antibody–antigen pair 独立打分，而 AbICL 利用同一 antigen 上已有的少量 affinity comparisons 作为 context，在 test time 进行 antigen-specific ranking。模型由 pretrained structural encoder、context ranking head 和 episodic meta-training 组成，在 AbRank benchmark 上优于现有 ranking baselines，尤其在 distribution shift 和 fine-grained affinity discrimination 下更有优势。( arxiv.org )

**为什么与你相关**：甜味蛋白设计和抗体 ranking 有一个共同问题：高质量实验标签少，而且不同 target / family 的 landscape 不一样。AbICL 的思路可以迁移成“family-specific sweet protein candidate ranking”。

**强项**：适合小样本排序；利用 target-specific context；比单一全局打分函数更适合 receptor-specific landscape。

**限制**：对象是抗体，不是甜味蛋白；需要少量可靠 comparison labels；如果甜味突变体数据太少，context demonstrations 可能不稳定。

**具体后续实验**：做一个 SweetICL prototype：把 brazzein、monellin、thaumatin 的天然序列、已知突变体、结构/接触特征作为 context，对 AI 生成候选做 family-specific ranking；与 ESM embedding + XGBoost、Boltz docking score、BLAST baseline 对比。

## 5. EntroPath: Maximum Entropy Path Ensemble Embedding for Manifold Learning

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.06497" target="_blank" rel="noopener">2607.06497</a>、作者：Przemysław Rola、日期：2026-07-07</div>

**技术总结**：EntroPath 是一种 manifold learning 方法，用 maximum entropy random walk 从 data graph 中恢复 geodesic geometry。它不像普通 diffusion 只依赖局部随机游走，也不像 shortest-path 方法容易被 shortcut edge 干扰，而是聚合 k-step path ensemble。作者还提供 diffusion-potential pseudotime，并在 single-cell benchmarks 上显示它对非均匀采样和分支轨迹更稳。( arxiv.org )

**为什么与你相关**：你的 Mus/Acomys RAG neuron 数据非常需要稳健 trajectory / pseudotime 分析。普通 UMAP、DiffusionMap、Slingshot 可能受细胞密度、批次、物种差异影响；EntroPath 可以作为判断 Acomys 28dpi RAG-like state 是否沿 injury/regeneration trajectory 延伸的替代方法。

**强项**：适合分支轨迹和非均匀采样；提供 pseudotime 思路；可作为 single-cell trajectory 的 sanity check。

**限制**：不是 multiome 专用；不直接推断 GRN、motif activity 或 enhancer grammar；结果仍需 marker gene、ATAC accessibility、dpi 和物种信息共同验证。

**具体后续实验**：在 all neurons 和 RAG-only neurons 上分别跑 EntroPath，对比 Seurat UMAP、DiffusionMap、Monocle/Slingshot；重点检查 Acomys 28dpi 是否与 3/7dpi injury trajectory 连续，而不是一个独立 stress cluster。 总体判断：今天最值得你优先看的两篇是 BRMSD 和 Rethinking Benchmarks 。前者可以直接改善 BDA 的结构/动态评价，后者会影响你怎么设计真正有用的蛋白功能 benchmark。RAG/multiome 方向今天没有特别直接的新 ATAC/ChromBPNet 论文，最有用的是 EntroPath ，可作为 trajectory/pseudotime 的补充工具。 7月11日周六 8:45 ChatGPT 说：
