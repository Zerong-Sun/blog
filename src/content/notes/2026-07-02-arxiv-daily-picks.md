---
title: "arXiv 论文日报 · 2026-07-02"
date: "2026-07-02"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "以下按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实用价值”排序。最新 q-bio 列表是 2026-07-01，共 22 条。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

以下按“对你当前 BDA 蛋白设计平台 + RAG/ATAC/跨物种项目的实用价值”排序。最新 q-bio 列表是 2026-07-01，共 22 条。

## 1. Can Tabular In-Context Learners Generalize to Biomolecular Property Prediction?

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.31126" target="_blank" rel="noopener">2606.31126</a>、作者：Davy Guan, Lu Zhang, Asiri Wijesinghe, Allen Zhu, He Zhao, Helen Power, F. Hafna Ahmed, Andrew Warden, Cheng Soon Ong, Daniel M. Steinberg、日期：2026-06-30</div>

**技术总结**：这篇问一个很实际的问题：在蛋白工程和小分子性质预测中，如果已经有 ESMC、ECFP/RDKit 等 pretrained representation，少量标签下是否可以直接用 TabPFN3 / TabICL 这类 tabular in-context learner 做高效预测。作者发现，在固定 ESMC 表征上，tabular ICL 对 ProteinGym 和 esterase fitness regression 有竞争力；小分子任务中则高度依赖 representation 选择。

**为什么与你相关**：甜味蛋白、糖蛋白、杀虫蛋白这类方向标签少，很适合“ESM/结构/理化特征 + 小样本 predictor”的路线。

**强项**：低标签、工程实用、可直接纳入 BDA 打分层。

**限制**：不是生成模型；预测质量依赖输入 representation；甜味蛋白没有专门 benchmark。

**具体后续实验**：用 sweet protein / bitter blocker / AMP / enzyme fitness 小数据集，比较 ESMC+TabPFN、ESMC+XGBoost、结构特征+TabPFN，作为 BDA 的 few-shot property predictor baseline。

## 2. DNA Language Models: An Assessment of Pre-Training for Fine-Tuning Tasks

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.30140" target="_blank" rel="noopener">2606.30140</a>、作者：Romain Karpinsky, Julien Mozziconacci, Mickaël Delcey、日期：2026-06-29</div>

**技术总结**：这篇系统评估 DNA language model 的预训练是否真的值得，重点比较 transformer/DNABERT2 类模型与 ConvNova 等卷积模型，并拆解 pretraining 和 BPE tokenization 对下游 genomics fine-tuning 的贡献。核心问题是：昂贵 DNA transformer 预训练是否带来足够增益，以及 BPE 是否适合 DNA 序列。

**为什么与你相关**：你现在做 ChromBPNet/BPNet-style regulatory sequence model、motif grammar、跨物种 enhancer transfer，必须判断是否要引入 DNA foundation model。

**强项**：问题直接；适合指导模型选择；对“DNA LM 是否比 one-hot CNN 值得”有帮助。

**限制**：不一定覆盖 ATAC profile/logcount、motif perturbation、跨物种 DAR transfer。

**具体后续实验**：用你的 Mus/Acomys 2114 bp DAR/non-DAR、ATF3-SOX11 motif-positive/negative peaks 做 benchmark：ChromBPNet baseline vs DNABERT2 embedding vs Conv model，比较跨物种 transfer 和 motif scramble sensitivity。

## 3. Structure-Regularized Interpretable TCR-Epitope Prediction

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.30902" target="_blank" rel="noopener">2606.30902</a>、作者：Jiarui Li, Zixiang Yin, Yunbei Zhang, Janet Wang, Samuel J. Landry, Zhengming Ding, Ramgopal R. Mettu、日期：2026-06-29</div>

**技术总结**：TCR-SRIM 把 protein language model embedding 和 interpretable contact prototypes 结合，用于 TCR-epitope binding prediction。作者还比较了 AlphaFold3、TCRModel2、tFold-TCR 生成结构对模型学习的影响，发现预测结构虽能保持竞争性性能，但 interaction pattern 和 binding-site diversity 不如实验结构。

**为什么与你相关**：虽然对象是 TCR，不是甜味受体，但它非常适合借鉴到 T1R2/T1R3–甜味蛋白界面建模：不要只信 docking 分数，要看 residue-level contact prototype 是否合理。

**强项**：结构正则化；解释性强；明确指出 predicted structures 的局限。

**限制**：TCR-epitope 与甜味蛋白-受体体系差异大；需要结构/复合物数据支持。

**具体后续实验**：把 sweet protein–T1R2/T1R3 docking complex 转成 contact-prototype task，比较天然 brazzein/monellin/thaumatin 与 AI 候选的界面残基模式。

## 4. Modeling Cell-Cycle-Aware Single-Cell Drug Perturbation Responses

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.30695" target="_blank" rel="noopener">2606.30695</a>、作者：Dingping Zhao, Jie Lin、日期：2026-06-29</div>

**技术总结**：scCycleMol 做 single-cell drug perturbation prediction，但显式把 cell-cycle phase 作为预测目标，而不是 nuisance covariate。它在 SciPlex3 上用 molecule、dose、cell-line metadata 和 treated-state expression 推断 G1/S/G2M phase，提升 OOD expression prediction；LINCS-pretrained circular model 在 all-gene 和 DE-gene r² 上明显超过 ChemCPA。

**为什么与你相关**：你的 RAG neuron perturbation 问题也不能只看表达变化，还要保留 neuron identity、injury state、stress/apoptosis 等状态约束。这篇提供了“表达预测 + 状态约束”的建模思路。

**强项**：状态监督设计清楚；适合 perturbation response modeling；benchmark 大。

**限制**：药物/癌细胞数据，不是神经元；cell cycle 对成熟神经元不是核心状态。

**具体后续实验**：把 cell-cycle head 改成 RAG-state head：RAG score、ATF3/SOX11/KLF6 module、neuronal identity preservation、stress penalty，用于预测 TF perturbation 对 injury-response neuron state 的影响。

## 5. DiSTILL: A Hybrid Cloud-HPC Workflow System for Reproducible Spatial Transcriptomics Analysis

<div class="paper-meta">arXiv：<a href="https://arxiv.org/abs/2606.30693" target="_blank" rel="noopener">2606.30693</a>、作者：Myles Joshua Toledo Tan, Vasco Gerardo Hinostroza Fuentes, Nikhil Yerra, Maria Kapetanaki, Parisa Rashidi, Kejun Huang, Panayiotis V. Benos、日期：2026-07-01 listing</div>

**技术总结**：DiSTILL 是一个 cloud–HPC 混合 workflow 系统，用 FastAPI 后端、web frontend、dataset/preset registry 和 Python pipeline generator，把 spatial transcriptomics 分析流程打包成可审计、可复现、可提交 SLURM 的 execution bundle。它支持 local、SSH-mediated 和 pull-based poller execution，解决 notebook + HPC 分析难复现的问题。

**为什么与你相关**：你正在搭 BDA 平台，本质上也需要“前端提交任务 → 后端注册模型/数据 → HPC/GPU worker 执行 → 结果可追踪”。这篇对平台架构比算法本身更有价值。

**强项**：工程路线清楚；适合模型/数据/preset registry；对学校 HPC 环境友好。

**限制**：不是新算法；空间转录组案例和你的 protein/ATAC 任务不同。

**具体后续实验**：照它的架构做 BDA v1：每个蛋白生成模型、ChromBPNet 任务、FIMO/FINEMO/ESMFold 评估都注册成 preset，自动生成 SLURM/Docker execution bundle，保证横评可复现。 总体判断：今天最值得先看 Tabular ICL biomolecular prediction 和 DNA Language Models 。前者能直接补你的 BDA 小样本性质预测层，后者影响你是否值得在 ChromBPNet/ATAC 管线里引入 DNA foundation model。 7月3日周五 8:16 ChatGPT 说：
