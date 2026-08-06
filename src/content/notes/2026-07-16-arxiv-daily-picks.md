---
title: "arXiv 论文日报 · 2026-07-16"
date: "2026-07-16"
category: "academic"
series: "arxiv-daily"
tags:
  - "protein-design"
  - "single-cell"
  - "genomics"
  - "neuro"
description: "截至 2026 年 7 月 16 日上午 ，arXiv q-bio 最新完整列表已更新到 7 月 15 日 ，当天有 12 条记录；其中最直接命中你方向的是蛋白功能—性质预测论文。"
---

> **每日 arXiv 精选**：围绕蛋白设计、单细胞与调控基因组学等方向，每天筛选并分析 5 篇论文。
> 以下内容由 AI 辅助整理，仅供快速追踪文献；引用或复现前请核对 arXiv 原文。

截至 2026 年 7 月 16 日上午 ，arXiv q-bio 最新完整列表已更新到 7 月 15 日 ，当天有 12 条记录；其中最直接命中你方向的是蛋白功能—性质预测论文。最新批次没有直接针对 spinal cord injury、RAG neurons、ATAC-seq、ChromBPNet 或 enhancer grammar 的专门新稿，因此其余论文按“能否迁移到你现有 BDA、Mus–Acomys multiome 和 RAG 调控研究”筛选，并尽量避免重复前几日已推荐论文。 +1

## 1. AlphaFunctor: Bridging The Gap Between Protein Function Annotation and Property Prediction

<div class="paper-meta">作者：Xiang Liu, Anna E. Yee, Josh V. Vermaas, Daniel R. Woldring, Guo-Wei Wei、日期：2026-07-13 提交；7 月 15 日进入 q-bio 最新列表</div>

**技术总结**：AlphaFunctor 试图统一通常彼此分离的两个任务：蛋白功能注释和定量性质预测。模型首先直接从序列预测 Gene Ontology 功能，再通过拓扑谱理论、path-complex neural networks 和蛋白结构域分析，将功能表征映射到多种下游定性或定量性质。作者称其使用约 60 万条蛋白功能数据预训练，在三个功能注释 benchmark 上达到较强表现，并能在不为每项性质重新设计网络的情况下迁移到多个 property-prediction 任务。

**为什么与你相关**：你的 BDA 平台目前容易把功能注释、结构评分、表达预测、稳定性和目标性质拆成互不连通的模块。AlphaFunctor 提供了一种“功能表征作为性质预测中间层”的设计：甜味蛋白候选不仅用 ESM embedding 和结构特征打分，还可加入受体结合、分泌、二硫键、糖结合或其他 GO-like 功能表征。

**强项**：统一功能和性质任务；不依赖每个任务单独设计架构；适合多任务、小标签和跨蛋白家族预测；可作为 BDA 的通用 property oracle 候选。

**限制**：GO 注释是较粗粒度功能标签，未必能区分甜味与非甜味近邻；功能预测误差会向下游传播；论文摘要没有证明其对 de novo 设计蛋白或甜味蛋白这种分布外小家族有效。

**具体后续实验**：建立 Sweet-AlphaFunctor 小型评测：输入天然甜味蛋白、非甜味同源蛋白和 AI 候选，比较 ESM-only、理化特征、AlphaFunctor-style 功能表征以及三者融合，对甜味标签、表达量、稳定性和候选排序的提升。尤其检查功能中间层是否真的增加信息，而不是只重复序列相似度。

## 2. Imputation-free transformer learning enables robust Alzheimer’s disease prediction and calibrated uncertainty quantification across heterogeneous clinical cohorts

<div class="paper-meta">作者：Christelle Schneuwly Diaz, Narmina Baghirova, Duy-Thanh Vu, Duy-Cat Can, Gilles Allali, Philippe Ryvlin, Oliver Y. Chén、日期：2026-07-13 首次提交； 2026-07-14 更新至 v2</div>

**技术总结**：论文提出 NITROGEN，一种无需先对缺失值进行插补的 transformer。它通过 masked attention 建模单个样本内部的模态和特征依赖，同时通过 intersample attention 学习样本间关系；模型还根据缺失模态的重要性调整预测不确定性。在 ADNI 训练，并在 OASIS-3 和 AIBL 外部验证后，作者报告其判别性能具有竞争力，同时在跨队列校准和不确定性估计上优于多种树模型。

**为什么与你相关**：这篇的方法问题与你的 Mus–Acomys multiome 很接近：不同物种、时间点和细胞可能缺失不同 genes、orthologs、ATAC peaks 或模态。简单填零或只保留交集容易造成系统偏差。NITROGEN 的重点不仅是“处理缺失”，而是缺失越关键，模型置信度应越低。

**强项**：不需要测试时插补；显式校准不确定性；进行独立外部队列验证；强调跨数据集可靠性而不仅是准确率。

**限制**：原始数据是患者级临床多模态数据，而非数十万维的单细胞 ATAC；跨物种未映射 enhancer 是真实生物差异，不应全部当作普通缺失；intersample attention 可能在大规模细胞数据上计算昂贵。

**具体后续实验**：为 Mus/Acomys 建立 missingness-aware RAG classifier：输入 RNA module、ATAC accessibility、motif、ChromBPNet logcount 和 orthology confidence，并将“该特征未测得”“未能跨物种映射”“物种特异存在”编码为不同状态。比较交集法、填零法和 masked transformer，评价 RAG persistence 预测、跨物种泛化和 uncertainty calibration。

## 3. A quantitative model for the emergent population dynamics of the melanoma MITF rheostat

<div class="paper-meta">作者：Keith L. Chambers, Richard M. White, Colin R. Goding, Helen M. Byrne、日期：2026-07-13</div>

**技术总结**：论文从单细胞 MITF 转录因子活动出发，构建多尺度 phenotype-structured PDE，将细胞内部的 TF rheostat、表型转换、增殖、迁移和空间扩张连接到群体行为。模型产生三类稳定长期状态，包括低增殖的分化群体、具有侵袭核心的快速扩张群体和具有振荡核心的快速生长群体。一个重要结论是：单个细胞表型可逆，并不代表群体表型分布在宏观尺度也可逆。

**为什么与你相关**：它虽研究 MITF 和 melanoma，但与你的 RAG neuron 问题存在高度相似的建模结构：ATF3/SOX11/KLF6 activity 是连续或分层的“转录因子 rheostat”，而 RAG neuron 的出现、维持和消退是群体层行为。Acomys 28 dpi 的差异可能不仅是单细胞 TF 表达更高，也可能是状态转换率、存活率或群体 retention 不同。

**强项**：将 TF 活性、细胞状态和群体动力学连接起来；明确区分单细胞可逆性与群体分布可逆性；适合分析离散时间点下的隐藏动态机制。

**限制**：模型建立在肿瘤增殖和空间侵袭背景下，成熟神经元不具有同样的细胞增殖过程；参数辨识可能需要比现有 0、1、3、7、28 dpi 更多时间点；多个机制可能产生相似的终点分布。

**具体后续实验**：构建简化 RAG-rheostat 模型：状态变量为 ATF3/SOX11/KLF6 module activity 和 RAG/non-RAG 状态，过程包括进入 RAG、退出 RAG、细胞损失和状态保持。分别拟合 Mus 与 Acomys，检验 Acomys 28 dpi 差异究竟更支持“进入率更高”“退出率更低”还是“RAG 细胞生存更久”。

## 4. Optimal photostimulation selection for iterative activity maps

<div class="paper-meta">作者：Jacob J. Morra, Kaitlyn E. Fouke, Owen Traubert, Eva A. Naumann、日期：2026-07-14</div>

**技术总结**：OPhELIA 是一个用于神经回路因果映射的 Bayesian active-learning 框架。它使用 Beta–Bernoulli connectivity inference、基于不确定性的 acquisition heuristic，以及由刺激前神经活动学习的先验，选择下一组最有信息量的光刺激实验。在斑马鱼体内的组合刺激实验中，结合 compressed sensing 后，作者称使用约 5% 的完整实验次数即可较好恢复 exhaustive functional connectome。

**为什么与你相关**：这篇的直接对象是神经连接，不是单细胞组学；但“在有限实验预算下，选择下一项最有信息量的 perturbation”与你后续验证 ATF3、SOX11、KLF6、enhancer 和组合 motif 完全一致。你不可能验证所有 TF × enhancer × 时间点组合，因此实验选择策略本身很重要。

**强项**：面向真实有限实验预算；显式使用 uncertainty；同时考虑单项和组合 perturbation；有体内实验验证而非纯模拟。

**限制**：Beta–Bernoulli connectivity 假设比基因调控复杂度简单；光刺激连接映射与 CRISPR/TF perturbation 的噪声结构不同；5% 结果不能直接外推到 RAG 调控网络。

**具体后续实验**：做一个 RAG-ActivePerturb 模拟：候选实验为 ATF3、SOX11、KLF6 单独/组合过表达，以及 top ChromBPNet enhancer scramble。初始先验来自 motif、Δlogcount 和 RNA–ATAC link；每轮根据预期 information gain 选择下一项实验，目标用尽量少的实验区分“TF 主效应”“组合协同”和“enhancer-specific effect”。

## 5. Targeting DNA Methylation: New Paradigms and the Advent of Gene-Selective Tools

<div class="paper-meta">作者：Julie Gilbert, Francesco Calzaferri、日期：2026-07-13</div>

**技术总结**：这是一篇 DNA methylation 调控工具综述。作者讨论 DNA 甲基化从传统“转录抑制标记”转向基因组位点依赖、与其他表观遗传因子相互作用的调控模式，并比较传统 DNMT inhibitors、CRISPR–dCas9 融合系统和蛋白—蛋白相互作用干预策略。文章强调当前药物缺乏基因和位点选择性，并将 locus-specific methylation editing 视为理解和操纵表观遗传调控的关键方向。

**为什么与你相关**：你的工作目前集中在 chromatin accessibility、motif 和 ChromBPNet，但 ATAC 信号只是调控状态的一部分。对于 Acomys 中长期保持开放的 RAG enhancers，DNA methylation 可能是 accessibility persistence 或关闭速度差异的上游机制。更重要的是，dCas9 locus-specific editing 提供了比全局药物处理更清晰的因果验证工具。

**强项**：聚焦 locus-specific epigenome editing；涵盖药理和 CRISPR 工具；能够帮助设计 enhancer-level 因果验证，而不仅是相关分析。

**限制**：是综述而非新模型或新数据；重点主要是癌症和治疗；DNA methylation 与 ATAC accessibility 的方向关系具有位点和细胞状态依赖性，不能简单假定甲基化总是关闭 enhancer。

**具体后续实验**：在 Mus/Acomys 中选择 3–5 个高优先级 RAG enhancers：要求同时具备 ATF3/SOX11 motif、ChromBPNet 高 WT logcount、显著 scramble effect 和 RAG gene link。先测 targeted bisulfite/amplicon methylation，再根据结果考虑 dCas9–TET 或 dCas9–DNMT 定点编辑，检验 accessibility、RAG gene expression 和细胞状态是否改变。

## 本轮小结

**本轮结论**：判断 最值得立即阅读的是 AlphaFunctor 和 NITROGEN 。前者可以直接补充 BDA 平台从“生成结构”到“功能—性质综合预测”的中间层；后者对 Mus–Acomys 数据中结构性缺失、模态不齐和跨物种不确定性建模最有现实价值。 神经损伤方向本批次仍没有直接的 SCI/axon-regeneration 新稿。最可迁移的是 MITF rheostat 的多尺度状态动力学，以及 OPhELIA 的有限预算主动扰动设计。 7月17日周五 8:08 ChatGPT 说：
