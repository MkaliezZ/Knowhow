# R855 · 把画面和推理连起来

[下载完整学习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R855/Knowhow-R855.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [离线编排活动或接入自己的 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页和导航保留原布局和 R833 标识。在知识库找主题，或在「课标与原题」按编号找具体任务。可先试操作，再看推理，原有共用教具仍可展开。教具不计分，作答后按原流程判分。打开外部原件和调用在线模型才需要联网。

## 试一试

| 主题 | 先动手 | 再回答 |
| --- | --- | --- |
| [最大射门角](../../docs/screenshots/tangent-shot.png) | 在九年级数学中沿路线拖动 P，再把横坐标调到 2，展开推理。 | 为什么这时门柱、射门点和辅助圆能确定 90°？ |
| [分数的意义](../../docs/screenshots/equal-areas.png) | 将长方形分成四块，右移第一条分割线。 | 金色部分还能用四分之一表示吗？ |
| [平分彩带](../../docs/screenshots/ribbon.png) | 把 3/4 米的彩带分给三人，再分给四人。 | 每一小段占整米的几分之一？ |
| [逐格搭积木](../../docs/screenshots/stack-table.png) · [增加一块](../../docs/screenshots/hidden-block.png) | 在前堆顶加一块，再分别看正面和上面。 | 哪些改动只看这两个方向发现不了？ |
| [英语动作分镜](../../docs/screenshots/english-film.png) | 进入 `english.progressive-in-progress`，选 They、提问，来回切换时间。 | 为什么 now 用 Are 开头，every day 用 Do？ |
| [动词三态](../../docs/screenshots/verb-rail.png) · [规则拼写](../../docs/screenshots/past-ending.png) | 比较 drove 和 driven 的位置，试着给 play 与 study 加过去式词尾。 | 怎么从句子结构或词尾找到线索？ |
| [看图问答](../../docs/screenshots/photo-quiz.png) · [比较身高](../../docs/screenshots/comparison.png) | 只换问题中的动作，或只改变一个人的身高。 | 画面支持原来的说法吗？ |
| [保护色](../../docs/screenshots/mimicry.png) · [蚂蚁寻路](../../docs/screenshots/ants.png) | 在 `science.r855.003` 切换树皮，在 `.008` 隐藏或移走气味信号。 | 看不见和实际不存在有什么区别？ |
| [蜂舞](../../docs/screenshots/bee-dance.png) | 在 `science.r855.010` 点远处花丛，慢慢拉动进度。 | 路径中哪一段反复经过？ |
| [开花日历](../../docs/screenshots/flowering.png) | 在 `science.r855.020` 比较第 2、4 组，把时间推进到第 32 天。 | 两组改变了哪项条件？哪一组先开花？ |

## 内容与依据

- [小学数学](mathplus.js)按任务接入 104 项分数活动和 33 项立体观察。[初中数学](geometry.js)接入 90 项，涉及作图、弦与圆周角、切线和函数。图中长度与角度为模型计算后的显示值，精确结论需结合几何关系判断。
- [英语](englishplus.js)接入 209 项，含看图问答、逐帧观察、动词词形、过去叙事、比较范围等。情境和试填均用于练习，先按「核对」再记下句子。多项任务可复用同一种操作方式。
- [科学](deepen.js)新增 20 个知识点，均有独立教具、两道原创新题和一条可双向查看的关联，共 40 题和 20 条关联。模拟观测数据用于解释关系，不能作为物种的实测资料。
- `science.r855.001` 至 `.015` 依据武汉出版社《科学》七年级下册[第 5 章](https://jks-ai.bdfz.net/pdf/5207ced9-7649-47b0-ac6f-75339de54ede#page=119)，印刷第 112–129 页，PDF 页码加七。`.016` 至 `.020` 依据浙江教育出版社《科学》九年级上册[第 3 章第 3 节](https://jks-ai.bdfz.net/pdf/938d733b-8948-4e76-9712-9b5ad873e11a#page=131)，印刷第 125、128、130 页，PDF 页码加六。对应课标印刷第 62 页第四学段 7.1 ②（动物行为）和 7.1 ①（植物的感应性）。这些都是教学示例，课标条文未增加。

## 覆盖与限制

[原库一至九年级 14 科主任务](../R849/coverage.csv)每项只计一次。原库按任务接入净增数学 225 项、英语 112 项。另有 99 项是学习包补充记录，20 个新科学要点也单独计算。九科知识图谱和原题数量不变。

| 主任务接入方式 | R854 | R855 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 2,094 | 2,431 |
| 使用所在卡片的共用教具 | 16,098 | 15,761 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

任务数包含资料和不同情境的练习。同一知识点可有多个任务，是否接入教具不能代替对每个变式的质量检查。分年级教材及知识点仍在补查。[缺件记录](../R848/README.md)

## 核验

脚本固定使用 R854 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R855/build.py
python3.13 -m zipfile -e handoff/R855/Knowhow-R855.zip target/r855-check
node tests/check_r849.cjs target/r855-check
node tests/check_r855_english.cjs
node tests/check_r833_ui.cjs target/r855-check/index.html --r848
for version in 849 850 851 852 853 854 855
do
  node tests/check_r${version}_ui.cjs target/r855-check/index.html
done
node tests/check_r849_coach.cjs target/r855-check
node tests/check_r854_coach.cjs target/r855-check
node tests/check_r854_controls.cjs target/r855-check
```

改变映射时，先执行 `python3.13 handoff/R855/build.py --preview target/r855-check` 和 `node tests/check_r849.cjs target/r855-check --write`，再执行 `python3.13 handoff/R855/build.py --write`。解压到新目录后重跑核验。
