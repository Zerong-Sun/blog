---
title: "arXiv 论文日报 · 2026-06-25"
date: "2026-06-25"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "今天按“最新 + 和你课题实用相关”筛了 5 篇。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天按“最新 + 和你课题实用相关”筛了 5 篇。没有找到过去几天内特别贴近“spinal cord regeneration / RAG neuron / ChromBPNet”的新 arXiv，所以今天偏向蛋白设计、可解释性、single-cell perturbation 和生物基础模型。

## 1. Residue-Level Attributions in Protein Language Models Do Not Recover Allergen Epitopes

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.22181" target="_blank" rel="noopener">2606.22181</a>、作者：Jianzhou Yao et al.、日期：2026-06-20</div>

**技术总结**：这篇最值得看。它直接提醒：蛋白语言模型的 residue-level attribution，比如 Integrated Gradients，未必对应真实表位。作者发现 allergenicity classifier 的蛋白级预测可以很好，但 residue-level 解释和已知 epitope 对不上，模型可能更多依赖组成、理化性质等统计特征。

**为什么与你相关**：你现在也在用 IG / motif contribution 解释模型，这篇可以作为“解释结果不能直接等同生物机制”的方法学警告。

**强项**：有 epitope-grounded benchmark，有 IG 和 saturation mutagenesis 对照。

**限制**：主题是 allergenicity，不是甜味蛋白或调控基因组。

**具体后续实验**：你可以把这个逻辑迁移到 ChromBPNet：对 ATF3-SOX11 composite motif 做 IG、scramble、in silico saturation mutagenesis 三重验证，不只看 attribution peak。

## 2. BioMatrix: Towards a Comprehensive Biological Foundation Model Spanning the Modality Matrix of Sequences, Structures, and Language

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.22138" target="_blank" rel="noopener">2606.22138</a>、作者：Qizhi Pei et al.、日期：2026-06-20</div>

**技术总结**：BioMatrix 是一个同时处理分子序列、分子结构、蛋白序列、蛋白结构和自然语言的 decoder-only biological foundation model。它把这些模态映射到统一 token space，用 next-token prediction 训练，并报告在 80 个任务中 77 个达到 SOTA 或 competitive。

**为什么与你相关**：对 AI 甜味蛋白设计很有启发，因为甜味蛋白设计本质上需要“序列—结构—功能描述—受体相互作用”的多模态建模。

**强项**：覆盖模态广，适合想象未来的 protein design agent。

**限制**：大模型报告容易存在 benchmark contamination 和实验验证不足问题。

**具体后续实验**：拿 thaumatin、brazzein、monellin、mabinlin、curculin 等天然甜味蛋白做一个小 benchmark，看它能否基于功能描述找回合理结构/序列特征。

## 3. From Scarce Functional Labels to Label-Aware Generation in Homologous Protein Families

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2507.15651" target="_blank" rel="noopener">2507.15651</a>、作者：Lorenzo Rosset et al.、日期：更新于 2026-06-22</div>

**技术总结**：这篇讨论在功能标签稀缺的同源蛋白家族里，如何先传播/预测细粒度功能标签，再训练 label-aware RBM 生成带指定功能标签的人工同源蛋白。作者强调 phylogeny-aware evaluation，避免系统发育泄漏。

**为什么与你相关**：甜味蛋白天然家族样本少，正好是“功能标签稀缺”的设计问题。

**强项**：问题设定很现实，比单纯大模型生成更接近小数据蛋白工程。

**限制**：RBM 方法相对传统，生成能力可能弱于现代 diffusion/PLM。

**具体后续实验**：把“甜味强度、热稳定性、pH 稳定性、表达量、糖基化需求”做成标签，测试 ESM embedding vs family-specific model 哪个更适合小样本甜味蛋白。

## 4. Geometric coherence of single-cell CRISPR perturbations reveals regulatory architecture and predicts cellular stress

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2604.16642" target="_blank" rel="noopener">2604.16642</a>、作者：Prashant C. Raju、日期：更新于 2026-06-22</div>

**技术总结**：作者提出 Shesha perturbation stability，用单细胞 perturbation 后细胞状态移动方向的一致性来衡量扰动是否“coherent”。它不只看 perturbation magnitude，而是看细胞是否朝同一方向变化，并可揭示 pleiotropic regulator 与 lineage-specific factor 的差别。

**为什么与你相关**：你研究 RAG neuron / injury response 时，也可以不只看 ATF3、SOX11 等 marker 的平均表达，而看损伤后细胞状态转移是否一致。

**强项**：指标概念清楚，适合 scRNA perturbation 或 pseudo-perturbation 分析。

**限制**：主要基于 CRISPR 数据，不一定能直接用于 injury time-course。

**具体后续实验**：把 mouse/Acomys 的 injury timepoints 当作“自然扰动”，计算不同 neuron subtype 从 uninjured 到 3/7/28dpi 的 direction coherence，看 Acomys RAG-like state 是否更稳定。

## 5. CMADiff: Cross-Modal Aligned Diffusion for Controllable Protein Generation

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2503.21450" target="_blank" rel="noopener">2503.21450</a>、作者：Changjian Zhou et al.、日期：更新于 2026-06-23</div>

**技术总结**：CMADiff 用 CVAE 建立带理化性质条件的 latent space，再用条件 diffusion 和 BioAligner 做 text-to-protein feature alignment，实现基于文本和理化性质的可控蛋白序列生成。作者用 AlphaFold3 等做结构评估。

**为什么与你相关**：甜味蛋白设计需要同时控制甜味、稳定性、溶解性、表达、免疫原性，这类 conditional generation 思路可以借鉴。

**强项**：把“文本条件 + 理化性质条件”纳入生成过程，比纯序列生成更可控。

**限制**：如果缺少真实功能实验，AlphaFold3 结构好不等于甜味受体结合好。

**具体后续实验**：设计 prompt/condition：small secreted sweet protein, disulfide-rich, thermostable, low allergenicity，然后用 docking / receptor-contact prediction / expression filter 做二次筛选。 6月25日周四 22:12
