---
title: "arXiv 论文日报 · 2026-07-09"
date: "2026-07-09"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "今天最新批次是 q-bio 2026-07-08 new listing，共 27 条；下面按对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种调控基因组学 的实用价值排序。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天最新批次是 q-bio 2026-07-08 new listing，共 27 条；下面按对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种调控基因组学 的实用价值排序。

## 1. Design-CP: Context Parallelism for Design of Protein Nanoparticles

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.05439" target="_blank" rel="noopener">2607.05439</a>、作者：Lorenzo Tarricone, Helen E. Eisenach, Aiko Muraishi, Charlotte M. Deane、日期：2026-07-03</div>

**技术总结**：Design-CP 解决 all-atom generative protein model 在大规模多聚体设计中显存爆炸的问题。作者为 RFdiffusion 3 设计了两种 context-parallel inference 策略：1D row-sharding 和 2D grid sharding with ring attention，把二次复杂度的 token/atom-pair activations 分布到多 GPU 上，同时保持 pretrained weights 不变；在二十面体和八面体 protein nanoparticle 设计上展示了可扩展性，并且能在 16GB 工作站级 GPU 小集群上运行。

**为什么与你相关**：你的 BDA 平台如果后续横评 RFdiffusion3 / all-atom generator / 大型复合物设计，显存和并行策略会直接决定能不能跑。它也说明“模型能力”之外，平台级工程优化本身就是蛋白设计竞争力的一部分。

**强项**：工程价值高；直接服务大型 multimer / nanoparticle / protein complex 设计；不改权重，只改推理并行，容易作为平台后端模块评估。

**限制**：目标是高对称 nanoparticle，不是甜味蛋白或糖蛋白；对普通单链小蛋白的收益有限；需要多 GPU 环境。

**具体后续实验**：在 BDA 中单独建立 “large-complex design” benchmark：RFdiffusion3 原始推理 vs Design-CP，比较最大可设计 ASU size、显存占用、wall-clock time、interface pAE/pLDDT 和生成多样性。

## 2. AbICL: In-Context Learning for Antigen-Specific Antibody Affinity Ranking

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.05846" target="_blank" rel="noopener">2607.05846</a>、作者：Zhiyuan Chen, Jing Hu, Junzhe Wang, Yueyang Huang, Xinyi Yang, Zhaoyang Wang, Feng Zhu、日期：2026-07-07</div>

**技术总结**：AbICL 把 antibody affinity ranking 改造成 in-context learning 问题：不是用一个全局打分函数独立比较每对抗体，而是利用同一 antigen 上已有的少量 affinity comparisons 作为 context，在 test time 做 antigen-specific ranking。模型由 pretrained structural encoder、context ranking head 和 episodic meta-training 组成，在 AbRank benchmark 上优于现有 ranking baselines，尤其在 distribution shift 和 fine-grained affinity discrimination 下收益更明显。

**为什么与你相关**：甜味蛋白设计也类似：你通常只有少量天然甜味蛋白/突变体/受体结合数据，不能训练稳定的全局 reward model。AbICL 的思路可以迁移成“target-specific / family-specific protein candidate ranking”。

**强项**：非常适合小样本候选排序；强调 context demonstration 的匹配度；比单一全局模型更适合 antigen-specific 或 receptor-specific landscape。

**限制**：对象是抗体，不是甜味蛋白；需要少量高质量 comparison labels；如果天然甜味蛋白数据太少，context 会不稳定。

**具体后续实验**：做一个 SweetICL ：把 brazzein、monellin、thaumatin 的天然序列、已知突变体、docking/contact features 作为 context demonstrations，对 AI 生成候选做 family-specific ranking；和 ESM embedding + XGBoost、Boltz docking score、BLAST baseline 比较。

## 3. Rethinking Benchmarks and Models for Enzyme Specificity Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.05084" target="_blank" rel="noopener">2607.05084</a>、作者：Elizabeth H. Mahood, Natália Komorníková, Tomáš Pluskal, Pranam Chatterjee、日期：2026-07-06</div>

**技术总结**：这篇重新审视 enzyme–substrate / enzyme–reaction prediction 的 benchmark 是否真正符合 discovery 场景。作者发现，在“从一堆相似候选中找真正 compatible enzyme/substrate”这种实际任务中，一些现有模型接近随机；他们构建了目前最大的 CYP reaction dataset，含 2,922 reactions 和 768 enzymes，并发现多数模型即使 fine-tuning 后也不能稳定超过 BLAST。最后，作者用 Boltz 的 residue–ligand pair embeddings 训练 supervised classifier，在 CYP ranking benchmark 上超过 BLAST baseline。

**为什么与你相关**：这篇对你的 BDA benchmark 设计很关键。它提醒你：普通 AUROC 或随机负样本 benchmark 可能高估模型，真正有价值的是 hard-negative ranking。甜味蛋白、蛋白药物、酶设计都应测试“模型能不能在相似候选中选对”。

**强项**：问题定义扎实；直接挑战虚高 benchmark；强调 interaction-aware representation，而不是只看序列相似性。

**限制**：对象是酶 specificity，不是甜味蛋白；CYP 与小型甜味蛋白/受体结合蛋白差别较大。

**具体后续实验**：给 BDA 加 hard-negative benchmark：对每个天然甜味蛋白或功能蛋白，构造相似但应失败的候选，比较 ESM embedding、Boltz/OpenDDE pair embedding、docking score、BLAST baseline 谁能把 positive 排到前面。

## 4. Spectral Diffusion for Protein Dynamics

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.04134" target="_blank" rel="noopener">2607.04134</a>、作者：Hew Phipps, Matteo Cagiada, Santiago D. Villalba, Charlotte M. Deane、日期：2026-07-05</div>

**技术总结**：这篇提出 DynaMode，用 spectral-domain diffusion 预测 protein dynamics。核心是用 Fourier transform 作为物理归纳偏置，把慢构象模式和快速原子抖动分开；低频 spectral components 直接编码 per-residue flexibility。模型在 mdCATH 上训练，并在 held-out set 上达到 RMSF Pearson r = 0.844。

**为什么与你相关**：你的甜味蛋白候选不能只看 ESMFold/Boltz 的静态结构和 pLDDT。受体结合 interface loop、二硫键邻域、糖基化位点附近柔性都可能影响功能、稳定性和表达。

**强项**：比显式 MD 轻；比静态结构预测多出 dynamics/flexibility 层；适合并入 BDA structure-quality scoring。

**限制**：RMSF 相关性不等于甜味或结合亲和力预测；对 de novo scaffold 的外推仍需实验/MD 验证；不能替代真实动力学采样。

**具体后续实验**：把天然甜味蛋白和 AI-generated candidates 统一跑结构预测 + DynaMode，提取 global RMSF、interface-loop RMSF、disulfide-neighborhood flexibility、glycosylation-site flexibility，并与 docking score、pLDDT、表面电荷联合排序。

## 5. EntroPath: Maximum Entropy Path Ensemble Embedding for Manifold Learning

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.06497" target="_blank" rel="noopener">2607.06497</a>、作者：Przemysław Rola、日期：2026-07-07</div>

**技术总结**：EntroPath 是一种 manifold learning 方法，用 maximum entropy random walk 从 data graph 中恢复 geodesic geometry。它不依赖单一路径或普通局部随机游走，而是聚合 k-step path ensemble，并把 diffusion depth k 作为局部—全局几何的平滑调节参数；作者还提供 landmark projection 和 diffusion-potential pseudotime，在 single-cell benchmarks 上优于或接近 diffusion / shortest-path / UMAP / t-SNE 类方法，尤其适合非均匀采样和分支轨迹。

**为什么与你相关**：你的 Mus/Acomys RAG neuron 数据有明显 trajectory / branch / injury-state continuum 问题。普通 UMAP 或 diffusion map 可能受采样密度和 shortcut edge 影响；EntroPath 可作为 injury pseudotime 和 RAG persistence trajectory 的替代嵌入方法。

**强项**：适合 single-cell manifold；对非均匀采样和分支轨迹更稳；提供 pseudotime 思路。

**限制**：不是 multiome 专用；不直接推断 GRN 或 enhancer grammar；需要和 marker、ATAC accessibility、dpi 信息共同验证。

**具体后续实验**：在 RAG-only neurons 和 all neurons 上分别跑 EntroPath，与 Seurat UMAP、DiffusionMap、Monocle/Slingshot pseudotime 对比；检查 Acomys 28dpi 是否沿同一 injury/regeneration trajectory 延伸，而不是形成独立 stress cluster。 7月10日周五 8:39 ChatGPT 说：
