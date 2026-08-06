---
title: "arXiv 论文日报 · 2026-07-03"
date: "2026-07-03"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "genomics"
  - "neuro"
  - "ai-methods"
description: "今天最新 q-bio 批次是 2026-07-02，显示 20 条，其中 10 篇 new submissions、2 篇 cross submissions、8 篇 replacements。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

今天最新 q-bio 批次是 2026-07-02，显示 20 条，其中 10 篇 new submissions、2 篇 cross submissions、8 篇 replacements。下面按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实际可用性”排序。

## 1. SF-Cluster: Frustration-Guided MSA Subsampling for Alternative Protein Conformation Recovery

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00180" target="_blank" rel="noopener">2607.00180</a>、作者：Hanqun Cao, Zijun Gao, Chunbin Gu, Ge Liu, Pheng Ann Heng, Pranam Chatterjee、日期：2026-06-30</div>

**技术总结**：这篇用 predicted local energetic frustration 来指导 MSA subsampling，从而让 AlphaFold 类结构预测器更容易恢复 alternative conformations。它不是按 sequence similarity 聚类 MSA，而是按 frustration pattern 选择子集；在 48 个 fold-switching、allosteric、oligomerization-coupled、IDR 系统上，相比 AF-Cluster 提高 alternative-state recovery，allosteric 类别提升最大。

**为什么与你相关**：甜味蛋白/糖蛋白设计和 BDA 横评不能只看一个静态结构。brazzein、thaumatin-like proteins、受体结合界面和糖基化位点附近的柔性/构象状态，可能影响功能与表达。

**强项**：直接补足 AlphaFold/ESMFold “单一构象偏置”的问题；MSA 层面的干预可直接集成到结构评估流程。

**限制**：需要足够 MSA 深度；对 de novo 设计蛋白或小家族甜味蛋白可能不好用；不是生成模型。

**具体后续实验**：对 thaumatin-like/brazzein-like family 建 MSA，比较 AF-Cluster vs SF-Cluster 得到的构象集合；把构象差异映射到表面电荷 patch、二硫键附近柔性和 T1R2/T1R3 docking interface。

## 2. DNA Language Models: An Assessment of Pre-Training for Fine-Tuning Tasks

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.30140" target="_blank" rel="noopener">2606.30140</a>、作者：Romain Karpinsky, Julien Mozziconacci, Mickaël Delcey、日期：2026-06-29</div>

**技术总结**：这篇评估 DNA foundation model 在 genomics fine-tuning 中是否真的值得，重点比较 transformer/DNABERT2 类模型和 ConvNova 等卷积模型，并拆解 heavy pretraining 与 BPE tokenization 的贡献。作者明确提出三个问题：transformer 是否足够优于传统模型、pretraining 的实际贡献有多大、BPE 是否适合 DNA 表征。

**为什么与你相关**：你现在做 ChromBPNet/BPNet-style sequence model、ATF3-SOX11 motif grammar、Acomys/Mus cross-species enhancer transfer，正好需要判断“DNA LM embedding 是否值得加进来”。

**强项**：问题非常实用；直接影响你要不要上 DNABERT2/HyenaDNA 类模型；适合做小型 benchmark。

**限制**：未必覆盖 ATAC profile/logcount、motif perturbation、ChromBPNet attribution 或 2114 bp summit-centered peak 任务。

**具体后续实验**：用你的 Mus/Acomys 2114 bp DAR/non-DAR、ATF3-SOX11 motif-positive/negative peaks 做 benchmark：one-hot ChromBPNet/CNN vs DNABERT2 embedding vs ConvNova-like baseline，比较 cross-species transfer 和 motif scramble Δlogcount。

## 3. PETIMOT: A Novel Framework for Inferring Protein Motions from Sparse Data Using SE(3)-Equivariant Graph Neural Networks

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2504.02839" target="_blank" rel="noopener">2504.02839</a>、作者：Valentin Lombard, Julien Nguyen Van, Sergei Grudinin, Elodie Laine、日期：last revised 2026-07-01</div>

**技术总结**：PETIMOT 用 SE(3)-equivariant graph neural network 和预训练 protein language model transfer learning，从 sparse experimental observations 推断连续、紧凑的 protein motion representation。作者强调它能捕捉 large/slow conformational changes，并在速度和准确性上优于若干 diffusion、flow-matching 和传统物理模型。

**为什么与你相关**：甜味蛋白候选不应只看 pLDDT；柔性、局部运动、受体结合前后的构象变化都可能影响功能。对 glycoprotein 或受体结合蛋白尤其重要。

**强项**：关注 protein dynamics 而不是静态 fold；SE(3)-equivariant 架构合理；代码和 protocol 可用。

**限制**：这是 replacement，不是全新投稿；需要 sparse motion/experimental-like constraints；对小型 de novo 蛋白的泛化需要验证。

**具体后续实验**：对 monellin、brazzein、thaumatin 和 AI 候选做结构预测后，用 PETIMOT 类方法估计 flexible loops / interface motion，把 flexibility penalty 或 motion diversity 加入 BDA 打分。

## 4. Active-GRPO: Adaptive Imitation and Self-Improving Reasoning for Molecular Optimization

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00531" target="_blank" rel="noopener">2607.00531</a>、作者：Xuefeng Liu, Mingxuan Cao, Qinan Huang, Thomas Brettin, Rick Stevens, Le Cong、日期：2026-07-01</div>

**技术总结**：Active-GRPO 做 instruction-based molecular optimization。它提出 active imitate-reinforce 和 active referencing：当 reference 比 policy 生成结果好时模仿 reference；当 policy 生成更好 candidate 后，切换到自我强化，并持续用当前最优 candidate 替换 reference。作者在 TOMG-Bench MOLOPT 上报告优于 GRPO/RePO。

**为什么与你相关**：虽然主要是 molecular optimization，不是蛋白序列生成，但它的训练逻辑可以迁移到 BDA：用 proxy reward 持续替换 reference，避免被弱参考序列限制。

**强项**：适合稀疏 reward；能把 imitation 和 RL 合并；对“低标签甜味蛋白优化”有方法学借鉴价值。

**限制**：目前目标是小分子性质如 LogP/MR/QED，不是蛋白折叠、表达或甜味；迁移到蛋白要重写 reward 和约束。

**具体后续实验**：把 Active-GRPO 改成 protein candidate optimization：reference 是天然甜味蛋白或上一轮最佳候选，reward 是 pLDDT、novelty、pI/charge、Cys pattern、allergen/toxin filter、docking score；测试是否比固定 reference 的 DPO/RL 更能生成多样候选。

## 5. Commutative Algebra Learning for Protein Flexibility Analysis

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2607.00879" target="_blank" rel="noopener">2607.00879</a>、作者：Honghao Zhang, Hongsong Feng、日期：2026-07-01</div>

**技术总结**：这篇提出 CAL，用 commutative algebra 构造多尺度局部代数描述符，用于预测蛋白 B-factor。作者认为 B-factor prediction 依赖原子局部几何环境，而不是全局结构表征；在 364 个蛋白 benchmark 上，CAL 比 classical Gaussian network model 提高 34.5%。

**为什么与你相关**：B-factor/flexibility 可以成为甜味蛋白候选筛选的一层：太硬可能影响受体适配，太软可能表达或稳定性差。它也能辅助解释结构模型给出的局部不确定区域。

**强项**：关注局部几何；可作为 BDA 的 structure-quality/flexibility feature；计算上可能比显式 MD 轻。

**限制**：不是生成模型；benchmark 较小；B-factor proxy 不等于真实稳定性、甜味或可表达性。

**具体后续实验**：对 BDA 生成候选统一计算 predicted B-factor/flexibility，把 interface loops、二硫键附近区域、糖基化位点附近柔性作为筛选指标；和 ESMFold pLDDT、Boltz confidence、docking score 联合排序。 总体判断：今天最值得先看的是 SF-Cluster 和 DNA Language Models 。前者直接补你的蛋白结构评估层，后者会影响你是否把 DNA foundation model 加入 ChromBPNet/ATAC 管线。没有特别新的 spinal cord injury / RAG neuron 专稿，所以今天神经方向只能用 regulatory sequence model 和 protein/dynamics papers 间接补项目方法。 7月4日周六 8:01 ChatGPT 说：
