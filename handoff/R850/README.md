# R850 · 听读、时间轴与科学实验

[下载完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R850/Knowhow-R850.zip) · [SHA-256](SHA256SUMS.txt) · [原库主任务互动覆盖](interaction-coverage.csv) · [自选 API 与离线导入](../R849/README.md#接入自己的模型)

解压后直接打开 `index.html`。包含 R849 的细胞剖面、电路和其他活动，无需先下载旧版。首页、导航、录音、题干、答案和计分规则保持不变。读教材或课标的外部链接需要联网。

## 试一试

在「课标与原题」查找下表编号，点开对应任务。也可以在「知识库」筛选「互动」。听力和读图操作随所选题目出现，必要时切换到迁移题。

| 活动 | 查找编号 | 操作 |
| --- | --- | --- |
| [电路](../../docs/screenshots/circuit.png) | `physics.ohm-test-fixed-resistor` | 合开关，记录一组读数。保持电压不变，改变电阻，观察电流。 |
| [细胞](../../docs/screenshots/nucleus.png) | `biology.cell-nucleus-function` | 点细胞核，拖动剖面，再用「比较」切换标本。 |
| [听力](../../docs/screenshots/listening.png)和[路线图](../../docs/screenshots/picture.png) | `english.school-map-fix-reference-point-and-view.listen-map-02` | 圈选一段录音，慢放。每听清一个方向，在图上走一格。可退回上一步。 |
| [化学配平](../../docs/screenshots/particles.png) | `chemistry.conservation-count` | 改三个系数，逐种核对氢、氧原子总数。两边相同时可拖动进度条，并沿编号跟踪一个原子。 |
| [历史对照](../../docs/screenshots/timeline.png) | `history.qin-unification-timeline` | 拉动乙标记，观察两条讲解的时间差。隐藏年份判断先后，再看需要哪些证据。 |

### 适用范围

- **物理与科学**　新增 13 组实验，接入 45 张原先没有教具的卡片。涉及 415 项原库主任务。可操作滑轮、电路、运动参照物、斜面、轮轴、摩擦、波形、回声与热量等模型。示意参数以各卡标注的理想条件为准。
- **化学与科学**　14 个入口展示水或过氧化氢分解时的原子计数和重新分组。可改变系数，也能识别 4、4、2 仍须约简。图按最简组展示，计数表按选择的系数计算。编号只用于追踪，过渡位置与路径均为示意。
- **历史**　七年级 49 条、八年级 174 条、九年级 125 条，合计 348 条已有要点，按 56 个主题对照 491 个年份标记。标记对应讲解中的具体年份，跨公元前后计算年距时跳过公元零年。地名只索引讲解原文，课标页用于对照学习要求。
- **英语**　一至九年级学习包有 644 道带编号的听力题，涉及 642 条独立录音。另有 37 个未单独编号的带音频练习。按源录音计算波形和停顿，不做语音识别或录音，留白用于自行跟读。读图工具覆盖 29 道题，含 4 道听图题。活动使用既有原图，支持路线、叠图、定位、放大和区间比较。此处仅统计包内题目。

## 还差多少

[原库年级表](../R849/coverage.csv)和[逐卡统计](interaction-coverage.csv)的分母是一至九年级 14 科的 18,192 项原库任务，其中含应用和查阅资料。同一知识点下可有多项任务。按下表顺序归类，每项只算一次。

| 原库任务 | R849 | R850 |
| --- | ---: | ---: |
| 具体任务或其题目已接入 | 116 | 671 |
| 仅可用所在知识卡的共享教具 | 1,577 | 1,963 |
| 尚无内置教具 | 16,499 | 15,558 |

本版已有内置教具的原任务净增 941 项。共用卡片的模型未必能演示该卡的每个变式。已接入数量不代表通过逐项教学质量验收。课标条数、加练、可选 API 入口和未核验的生成结果均不计入该表。旧版课标、原件和年级适配的缺口仍按[原有核验记录](../R848/README.md)处理。

## 可选生成

运行解压目录中的 `python3 coach.py`，配置兼容 Chat Completions 的服务地址、模型和密钥。打开终端显示的本机地址，在知识点页点击「定制互动」。只在点「生成互动」时发送课程内容，服务商可能收取费用。已有教具和已保存的活动可脱网使用。可用电路、细胞、分层图与变量曲线四种生成格式，其他新增教具仍由本地组件提供。[四份离线样例及验证边界](../R849/README.md#不接-api-也能试活动文件)

## 开发核验

构建依赖 SHA-256 固定的 R849 压缩包和仓库中的原始英语录音。生成脚本先核对原件与压缩录音，再提取波形。Chrome 测试需 Node 和 Playwright。

```sh
python3.13 handoff/R850/build.py
python3.13 -m zipfile -e handoff/R850/Knowhow-R850.zip target/r850-check
node tests/check_r849.cjs target/r850-check
node tests/check_r849_ui.cjs target/r850-check/index.html
node tests/check_r850_ui.cjs target/r850-check/index.html
node tests/check_r849_coach.cjs target/r850-check
```

`build.py --write` 重新生成波形、压缩包和校验值。教具匹配变化后，用 `node tests/check_r849.cjs target/r850-check --write` 从新包生成覆盖表，再构建、解压并检查一次。互动仅使用本地材料。[依赖许可](../../NOTICE.md)
