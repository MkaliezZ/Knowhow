# R825 · 37 项课标复核

[下载 23 科离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R825/Knowhow-R825.zip) · [逐项复核](recheck.csv) · [教材原页](books.csv) · [分科统计](subjects.csv) · [累计暂缓](../R824/pending.csv) · [返回首页](../../README.md)

解压后打开 `index.html`。在“核心知识点”中选俄语，搜“操作步骤和先决条件”，选十一年级，展开“原任务来源与课标”。先读教材第 4 页的游戏指令，再核对要先记录什么。该入口只登记基础题。迁移题要求变换命令式，超出该条阅读要求。离线可查说明和页码，打开外部教材、课标链接需要联网。

> 本包已同步 [R826](../R826/README.md)。[R825 初版](https://github.com/MkaliezZ/Knowhow/tree/53ef2ee489527fd31b013f3cad323146b27e28e0/handoff/R825)补登 25 项、17 道题。下表为累计结果。

## 复核结果

本轮复核 [R824 初版](https://github.com/MkaliezZ/Knowhow/tree/c433dd05141c54a41bc3300720edb0a18c45e0f5/handoff/R824) 中标为“依据不足”的 37 项及其 74 道原题。原来缺同版课标的 9 项保留原记录，未纳入本轮。每个入口同时检查任务目标、题干、答案、适用学段和材料来源。

| 累计结论 | 入口数 | 登记的原题数 |
| --- | ---: | ---: |
| 基础题和迁移题 | 4 | 8 |
| 仅基础题 | 11 | 11 |
| 仅迁移题 | 2 | 2 |
| 仅任务目标 | 11 | 0 |
| 暂缓 | 9 | 0 |

**累计补登 28 项，涉及 21 道原题。** 原 666 项缺口累计补登 648 项。2,605 个入口中已有 2,587 项可查登记。仍暂缓的 18 项包括缺同版原件的 9 项和依据不足的 9 项。知识点、原题、独立自测及关联保持不变。数学和英语未调整。

- 仅任务目标的 11 项只覆盖理由中注明的部分。例如科学课标印刷第 48 页列出制作电磁铁的活动，原题另问磁力强弱和磁极变化，两个题号均留空。
- 依据不足的 9 项中，科学 4 项、体育与健康 1 项、俄语 1 项、西班牙语 3 项。三年级食物搭配可在体育与健康课标中找到同年级旁证，页面标作“跨科旁证（未登记）”。西班牙语小学预备级尚无分项描述。
- 课标要求以项目概述呈现。教材页用于确认具体情境、原题阅读材料和适用范围。教材页、跨科材料和相邻学段条款不会单独触发本学科题号登记。

## 查证与复现

包内 `核验/逐项复核.csv` 列出每项的判断、直接登记编号、实际纳入的题号、核对页及限制。暂缓项的直接登记编号和两列题号均留空，所列页码供查明暂缓原因。`核验/教材原页.csv` 列出 19 项配套教材定位与 SHA-256。`核验/本轮分科.csv` 统计 37 项的累计结果。四年级气象题有两个编号，主表页码对应基础题，迁移题另见 [R826 逐题定位](../R826/questions.csv)。累计数据见[课标表](../../content/standards/r824.json)、[课标原件清单](../R824/sources.csv)和[分科汇总](../R824/subjects.csv)。

在仓库根目录使用 Python 3.11 以上版本、Node.js、jsdom 26 和 Rust。默认只核对文件。重建时，依次给前四条命令追加 `--write`。R822、R823、R824 离线包的共用阅读页面和核验表已同步更新，R825 另含三张复核表。

```sh
python3 -B handoff/R822/build.py
python3 -B handoff/R823/build.py
python3 -B handoff/R824/build.py
python3 -B handoff/R825/build.py
python3 -B tests/check_r825.py
python3 -B tests/check_r824.py
python3 -B tests/check_r823_sources.py
python3 -B tests/check_r823_freeze.py
python3 -B tests/check_r823_catalog.py
python3 -B tests/check_r822_catalog.py
node tests/check_r823_ui.js
node tests/check_r822.js
cargo run --locked -- check
```

如已备齐本轮引用的课标 PDF 和教材原页文件，运行 `python3 -B tests/check_r825.py --sources 原件目录` 可按文件摘要复核。外部原件未打入离线包。

离线包 SHA-256 为 `fb64d0bf46d6c6a8af9861fe374fa7a3a0d90ee4e179c091c81128a76c7f0a91`。
