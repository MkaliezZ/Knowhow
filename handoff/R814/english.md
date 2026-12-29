# R814 · 人教 PEP 英语六年级下册

[20 项逐条核对表](english.csv) · [原清单](../R754/priority.csv) · [原创课堂卡](../../content/practice/english-six-lower-activities.json) · [核对脚本](english.py)

复看[新版样本](https://www.yeyulingfeng.com/a/1392731.html)印刷第 2–7 页，**4 项可用书中片段示范部分步骤，20 项完整活动的印刷页仍待核**。表内“对读页”供教师备课，“整项印刷页”全部留空。未改题库或原登记。

## 四处课堂对读

| 编号 | 可直接使用的书中片段 | 还缺什么 |
|---|---|---|
| V226 | 对读[第 4 页](https://img.bim99.cn/img/10333/2026-11-21/10333_17952252408593.webp)对话和[第 5 页](https://img.bim99.cn/img/10333/2026-11-21/10333_17952252434363.webp)人物卡，核对 Ivan、Akiko 的来源地和语言。再把[第 6 页](https://img.bim99.cn/img/10333/2026-11-21/10333_17952252463986.webp)调查表中 John 的叔叔与对话对应，从对话补出职业与救人行动。 | 缺行动发生时间。此处对读同一知识点的补充听力题，[R749](../R749/priority.json) 原列的阅读题仍保留。 |
| V227 | 第 5 页听力连线下方示范介绍首位表演者和将演节目。 | 缺衔接上一项和请下一位上场的主持词。连线前不能按横排认定节目顺序。 |
| V235 | 第 6 页 Mike 先说出榜样，再举出对方常做的事，最后表达自己也愿帮助他人。可示范[配套项目](../../content/textbooks/english-primary-pep-grade6-lower-project.json#L84-L96)中 Lia、Noor 两题所练的“人物、行动、自己下一步”。 | Mike 表达个人意愿。原知识点要求以问题开场，用证据回应，再请听众采取行动。书中对话未呈现完整短讲。 |
| V238 | 第 4 页以过去时回顾营地活动，用一般现在时介绍人物来自哪里。 | 缺按时间词排列的过去事件。此页属于第一单元，第三单元的第 26 页仅为目录起页。 |

## 追溯登记

按知识点编号回查，[首次公开提交](https://github.com/MkaliezZ/Knowhow/tree/a02ec4e9ce1da43a1dbf265fe5a45151ddada789)有 14 项指向[目录汇编](https://www.yeyulingfeng.com/a/1496274.html)。另有 7 项涉及[试教配套](https://github.com/MkaliezZ/Knowhow/blob/89e5c46b00d57b5395dfde7b173b50d084398b69/content/textbooks/english-primary-pep-grade6-lower.md#L35-L39)，其中 V229 两处都有。[人教社文章](https://www.pep.com.cn/xw/zt/hd/12/djtjc/202409/t20240913_1995521.html)记录的是 2023 年 12 月六上试教。合并后 11 项仅见目录，6 项仅见试教配套，1 项两者兼有，2 项能看到单元开篇。后两项 V234、V243 的[第 2 页](https://img.bim99.cn/img/10333/2026-11-21/10333_17952252372229.webp)展示问候日场景，未见冲突协商或感谢短笺。

[R578](https://github.com/MkaliezZ/Knowhow/blob/3f1397168134262c96cdc36554ab9f5cac54c981/content/textbooks/english-primary-pep-grade6-lower.md#L3-L9)将 EN6B-01 至 20 列为原创课堂卡。[R694 修订](https://github.com/MkaliezZ/Knowhow/blob/a2655c8c25f1fa8f7ec5a2b21334f6a5b2fa41b9/content/practice/english-six-lower-activities.json)给 V227 增加候选节目，给 V236 补充硬币种类相同的条件。复核教材时按原学习目标找活动，卡片细节仅用于课堂练习。

## 复验

在仓库根目录运行 `python3 -B handoff/R814/english.py`。脚本离线对照主库、原清单、原创卡、试教项目及历次题号记录，按题号去重核对 21 组 42 题。V226 有两组，V238 的两个入口共用一组。活动年级均为六年级，知识点主年级另列。

原件自存时，将[书影清单](../R749/priority.json)中 B2 至 B7 对应的原始文件命名为 `B2.webp` 至 `B7.webp`，运行 `python3 -B handoff/R814/english.py --originals 原件目录` 另核六个 SHA-256。页脚和证据范围由人工判读，摘要用于确认文件一致。
