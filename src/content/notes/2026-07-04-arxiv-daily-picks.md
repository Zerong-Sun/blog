---
title: "arXiv 论文日报 · 2026-07-04"
date: "2026-07-04"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "今天最新可用批次是 q-bio 2026-07-03；我优先选了 7 月 1–3 日更新、且最贴合你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种调控基因组学 的 5 篇。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天最新可用批次是 q-bio 2026-07-03；我优先选了 7 月 1–3 日更新、且最贴合你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种调控基因组学 的 5 篇。

## 1. scMTNI: Leveraging cellular trajectory and context to infer dynamic GRNs from single-cell multi-omics data

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01508" target="_blank" rel="noopener">2607.01508</a>、作者：Suvojit Hazra, Chandrani Kumari, Sushmita Roy、日期：2026-07-01</div>

**技术总结**：scMTNI 是一个 single-cell multi-omics GRN inference 框架，专门处理 scRNA-seq + scATAC-seq 中 cell-type-specific GRN 和动态调控网络的问题。它把 cellular trajectory、cell context 和多任务学习结合起来，用于推断不同细胞类型/状态下 regulator–target gene 的有向关系，并展示在 cellular reprogramming multi-modal dataset 中识别 fate transition 的关键调控因子。

**为什么与你相关**：这篇最贴合你的 Acomys/Mus RAG neuron 项目。你现在已经有 neuron subtype、dpi、RNA/ATAC、motif、nearest/link gene、ChromBPNet perturbation；scMTNI 的形式正好可以用于“不同时间点和物种中，ATF3/SOX11/KLF6 等 TF 的调控网络是否动态重排”。

**强项**：直接支持 single-cell multi-omics；关注 cell-type-specific 和 trajectory-aware GRN；比单纯 motif enrichment 更接近机制网络。

**限制**：论文是 protocol/book chapter 型，不一定提供新 benchmark；示例不是脊髓损伤；结果会依赖 trajectory 构建质量。

**具体后续实验**：把 Mus/Acomys neuron 按 dpi 构建 injury pseudotime，在 RAG-only 和 all-neuron 两套数据上分别跑 scMTNI；重点比较 Atf3、Sox11、Klf6、Jun、Stat3 的 target modules 是否在 Acomys 28dpi 保持活跃。

## 2. MERLIN-SUITE: Probabilistic modular GRN inference from multi-omics data integrating regulatory priors and transcription factor activity

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01791" target="_blank" rel="noopener">2607.01791</a>、作者：Suvojit Hazra, Marina Kotvanova, Kirstan Gimse, Sushmita Roy、日期：2026-07-02</div>

**技术总结**：MERLIN-SUITE 是基于 MERLIN 的模块化 GRN inference 工具集，目标是在表达数据基础上整合 motif、ChIP、perturbation 等 regulatory priors，并估计 latent transcription factor activity。MERLIN-P-TFA 的关键点是：TF mRNA 并不等于 TF 活性，所以它通过 regularized estimation 推断 TFA，再把表达、先验知识和 activity-aware modeling 合并用于 bulk 与 single-cell 数据的 GRN 重建。

**为什么与你相关**：你现在遇到的核心问题之一就是 ATF3/SOX11 motif 与真实调控活性之间的关系。MERLIN-P-TFA 可以把你的 FIMO motif、ChromBPNet attribution、scramble Δlogcount、RNA module score 作为 regulatory priors / activity evidence 来整合，而不是只看 TF 表达量。

**强项**：明确处理 TF activity ≠ TF mRNA；能整合 motif/ChIP/perturbation priors；适合构建 RAG enhancer–TF–gene 模块。

**限制**：仍是推断网络，不是因果验证；需要 carefully curated priors；如果 Acomys 注释或 ortholog map 有噪音，网络会被污染。

**具体后续实验**：先做一个小型 RAG-MERLIN ：targets 限定在 RAG genes + injury-response genes + linked nearest genes，priors 来自 ATF3/SOX11/KLF6 motif、ChromBPNet Δlogcount、nearest/promoter distance，比较 Mus 3dpi、Mus 7dpi、Aco 28dpi 的 TF activity。

## 3. GlycoMAC: A Multiscale Metabolic-Glycosylation Framework for Predicting Glycosylation Across Conditions in Mammalian Cell Cultures

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.01725" target="_blank" rel="noopener">2607.01725</a>、作者：Yuming Zeng, Sarah W. Harcum, Jinxiang Pei, Wei Xie、日期：2026-07-02</div>

**技术总结**：GlycoMAC 是一个多尺度 metabolic–glycosylation mechanistic framework，用 CHO cell culture 中的代谢状态预测 antibody productivity 和 glycosylation quality。它把单细胞 kinetic metabolic model、群体异质性、氧摄取变化、Golgi pH、nucleotide sugar availability、manganese cofactors 和 glycan processing 连接起来，并在 CHO-K1 fed-batch VRC01 IgG1 数据中预测 ammonia stress 下 G0F 增加、galactosylation 降低等 CQA 变化。

**为什么与你相关**：你关注 sweet proteins/glycoproteins 和工业表达。糖基化不是“序列设计后自然发生”的附属问题，而是受宿主、培养条件、Golgi 环境、nucleotide sugar 和金属离子共同控制。GlycoMAC 可以成为你 BDA 平台里 glycoprotein expression / CQA 评估的工艺层参考。

**强项**：把代谢、单细胞异质性、培养条件和 glycan quality 连到一起；对 CHO 表达系统和 glycoprotein 质量控制很实用。

**限制**：对象是 IgG1/CHO bioprocess，不是甜味糖蛋白；不能直接从蛋白序列预测糖基化位点功能；需要培养过程数据。

**具体后续实验**：如果做甜味 glycoprotein 或 fusion protein，先把候选分成“非糖基化表达路线”和“CHO/HEK 糖基化路线”；对后者建立简化 CQA 表：N/O-glycosylation site、宿主、培养条件、目标 glycan type、表达量、稳定性，再决定是否值得上 CHO 工艺建模。

## 4. SF-Cluster: Frustration-Guided MSA Subsampling for Alternative Protein Conformation Recovery

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00180" target="_blank" rel="noopener">2607.00180</a>、作者：Hanqun Cao, Zijun Gao, Chunbin Gu, Ge Liu, Pheng Ann Heng, Pranam Chatterjee、日期：2026-06-30</div>

**技术总结**：SF-Cluster 用 predicted local energetic frustration 来指导 MSA subsampling，让 AlphaFold 类结构预测器更容易恢复 alternative conformations。它不按 sequence similarity 选 MSA 子集，而是按 frustration pattern 选择；在 48 个 fold-switching、allosteric、oligomerization-coupled 和 IDR 系统上，相比 AF-Cluster 提高 alternative-state recovery，allosteric 类别提升最大。作者还指出 frustration covariation 与 state-switching contacts 富集相关，但不同于传统 coevolutionary coupling。

**为什么与你相关**：BDA 蛋白设计横评不能只看一个静态 pLDDT。甜味蛋白、糖蛋白和受体结合蛋白可能存在功能相关柔性，尤其是表面电荷 patch、loop、二硫键附近区域、受体结合界面。

**强项**：直接补 AlphaFold/ESMFold 单构象偏置；方法可以作为结构评估后处理；对 allostery / conformational ensemble 有实际价值。

**限制**：需要 MSA 深度；对 de novo 蛋白或很小的甜味蛋白家族可能受限；不是生成模型。

**具体后续实验**：对 thaumatin-like、brazzein-like、monellin-like family 建 MSA，比较 AF-Cluster 与 SF-Cluster 的 conformational ensemble；把构象差异映射到表面电荷、二硫键附近柔性和 T1R2/T1R3 docking interface。

## 5. Commutative Algebra Learning for Protein Flexibility Analysis

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00879" target="_blank" rel="noopener">2607.00879</a>、作者：Honghao Zhang, Hongsong Feng、日期：2026-07-01</div>

**技术总结**：这篇提出 CAL，用 commutative algebra 构造多尺度局部代数描述符，用于预测蛋白 B-factor/flexibility。作者强调 B-factor 预测需要准确表征 individual atoms 周围的局部几何环境，而不是只依赖全局结构表示；在 364 个蛋白 benchmark 上，CAL 相比经典 Gaussian network model 提高 34.5%，并可做 cross-protein blind B-factor prediction。

**为什么与你相关**：对你做 AI-generated sweet protein 候选筛选，flexibility 是 pLDDT 之外的有用结构特征。太软可能表达/稳定性差，太硬可能影响受体适配；局部 B-factor proxy 可以帮助识别 interface loop、二硫键附近和糖基化位点附近的不稳定区域。

**强项**：关注局部几何；计算上比 MD 更轻；适合加入 BDA 的 structure-quality feature set。

**限制**：B-factor proxy 不等于热稳定性、表达量或甜味活性；benchmark 较小；不是生成模型。

**具体后续实验**：对 BDA 生成的甜味蛋白候选统一计算 predicted flexibility，输出三类过滤指标：全局柔性、interface loop 柔性、二硫键/糖基化位点邻域柔性；再与 ESMFold/Boltz confidence、表面电荷和 docking score 联合排序。 总体判断：今天最值得优先看的两篇是 scMTNI 和 MERLIN-SUITE ，它们直接对应你的 RAG neuron multiome / enhancer–TF–gene 网络推断。蛋白方向最有实用价值的是 GlycoMAC 和 SF-Cluster ：前者补糖蛋白表达工艺层，后者补结构构象 ensemble 评估层。 7月5日周日 8:54 ChatGPT 说：
