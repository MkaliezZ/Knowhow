# R891 · 纸盒接缝、直方图与英语听说

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R891/Knowhow-R891.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 操作与观察 |
| --- | --- |
| [裁口配对](../../docs/screenshots/net-edge-match.png) · [七巧板拼帆](../../docs/screenshots/tangram-sail.png) · [纸盒封盖](../../docs/screenshots/net-lids.png) · [帐篷用料](../../docs/screenshots/tent-slopes.png) | 在六格纸样上选接缝找配对的棱，按同样大的小三角形比较拼块，再判断两盖会不会重叠、帐篷两端要不要算布料。 |
| [影点反推](../../docs/screenshots/shadow-source.png) · [三边和三角](../../docs/screenshots/angle-side-match.png) · [圆的界限](../../docs/screenshots/circle-bounds.png) · [露出的面](../../docs/screenshots/exposed-crate.png) | 沿影点反推光源、量直角三角形、用方格估圆面积，再只把箱子外露的面计入总数。 |
| [直方图区间](../../docs/screenshots/histogram-span.png) · [等方差比较](../../docs/screenshots/equal-variance.png) · [去一高一低](../../docs/screenshots/score-cut.png) · [箱线图共尺](../../docs/screenshots/shared-scale.png) | 拖动直方图两个端点改变统计区间，跟踪原始记录，看看同均值同方差的数据中段是否也一样宽。 |
| [两次转盘](../../docs/screenshots/spinner-pairs.png) · [抽签不放回](../../docs/screenshots/draw-diagonal.png) · [平局重来](../../docs/screenshots/replay-odds.png) · [扇形标签](../../docs/screenshots/sector-labels.png) | 把转盘的每一次结果列入表格，换成不放回、平局重来和换标签的情境，逐格核对哪些份额变了。 |
| [划船返回](../../docs/screenshots/boats-return.png) · [合运趟数](../../docs/screenshots/two-vans.png) · [中途加入](../../docs/screenshots/joining-work.png) · [共用田界](../../docs/screenshots/shared-border.png) | 拖动数量或更换时刻，比较先后两次船数、车次和工作量。移动田界看两块地的总产量如何变化。 |
| [角度退位](../../docs/screenshots/borrow-degrees.png) · [拨珠移位](../../docs/screenshots/bead-exchange.png) · [日期对称](../../docs/screenshots/calendar-mirror.png) · [数独核对](../../docs/screenshots/sudoku-scope.png) | 按顺序退位减角、移动计数珠、改变日历对称方向，再换数独检查范围核对各组数字。 |
| [水量相同](../../docs/screenshots/matched-water.png) · [混合比](../../docs/screenshots/blend-ratio.png) · [团体票价](../../docs/screenshots/group-fares.png) · [经停航程](../../docs/screenshots/stopover-difference.png) | 改变对比条件，看等水量、混合比、团体票价和两段航程各要用哪一组数。 |
| [气球指令](../../docs/screenshots/balloon-directions.png) · [猜礼物](../../docs/screenshots/gift-reveal.png) · [水面和岸边](../../docs/screenshots/on-the-bank.png) · [动作短语](../../docs/screenshots/action-objects.png) | 听说活动中按指令给气球换色、猜礼物位置、看水面和岸边、配动作和物品。前两年级只作课堂观察。 |
| [家庭关系](../../docs/screenshots/cousin-route.png) · [一周频率](../../docs/screenshots/weekly-frequency.png) · [舞台变脸](../../docs/screenshots/stage-masks.png) · [椅子归位](../../docs/screenshots/chair-directions.png) | 顺着亲属图找同辈、读一周记录、看舞台动作，再把椅子放回指定的地方。 |
| [果汁答复](../../docs/screenshots/juice-reply.png) · [两城日历](../../docs/screenshots/cities-calendar.png) · [周末时段](../../docs/screenshots/weekend-span.png) · [旧校园图](../../docs/screenshots/campus-rebuild.png) | 把倒入量和答复对照，比较南北两城同一个月份的季节，辨别时间带的长短，按旧照片重建校园。 |
| [时段与钟点](../../docs/screenshots/club-schedule.png) · [顾客和摊主](../../docs/screenshots/stall-roles.png) · [疑问句移位](../../docs/screenshots/be-in-motion.png) · [描述雨势](../../docs/screenshots/english-rain.png) | 把社团日程放大到钟点，分辨发问的位置。改变说话人、语序和雨势，观察句子里哪些词必须跟着变。 |
| [代词指代](../../docs/screenshots/that-reference.png) · [圈定比较对象](../../docs/screenshots/tree-comparison.png) · [动作重叠](../../docs/screenshots/overlapping-actions.png) · [缩写还原](../../docs/screenshots/contraction-context.png) | 展开代词指代内容，圈出比较范围。调整两个动作的时段，核对时间线。再把缩写展开，听一听完整形式。 |
| [寄信路径](../../docs/screenshots/note-route.png) · [设计与生产](../../docs/screenshots/design-production.png) · [逐个编号](../../docs/screenshots/each-player.png) · [追平与超过](../../docs/screenshots/catch-up-race.png) | 选出信件的路径和寄件人，比较发明与生产，再看队员编号。把比赛进度从落后调到并排、领先，分辨追平和超过。 |

## 内容和依据

- [图形与统计](stats.js)更新 25 项图形和 91 项统计。点展开图外侧的一段，找折叠后贴在一起的另一段。拖动直方图两端，读出区间内的记录数和比例。两端在同一组时仍能分别移动。
- [数量关系](quantity.js)更新 82 项。拨动计数珠，观察总颗数不变时读数如何改变。移动田界，检查不同单产下的总产量和平均单产。给两杯糖水换算到同样多的水，再比较糖的质量。
- [英语](topics.js)新增 91 个知识点、91 条关联。对照 17 册教材的 91 个印刷页。一、二年级有 12 项听说活动，配 24 道课堂观察提示，显示参考答案，不计分。三至九年级有 79 项，配 158 道原创题。共使用 [英语课标](../../content/standards/english.json)的 57 条学段或语法附录对照，年级按教材确定。

## 范围与复核

[按登记条目倒查](register-coverage.csv)列出 13 科的 4,103 条现有义务教育登记，还有综合实践的 31 项活动和 125 个推荐主题。每行保留原任务和独立教具的统计，后半部分另列同目标加练、原清单之外的默认题组和实际打开的题号。表中数量按任务或题组计，不能跨条款相加当作新题数。

从「课标与原题」查条款时，先在所选年级内找有直接登记的题组。若只登记迁移题，点开就显示迁移题。原默认例题已有直接登记时继续沿用，手动选择和「部分」筛选保持原有顺序。

原清单按独立教具筛选会漏掉 502 条的原题对应。合并默认题组和同目标加练后，4,134 条课标或活动登记各有至少一道可直接核对的原题。全表去重得到 36,756 道登记原题。125 个推荐主题只作主题关联。核对使用[课标登记表](../../content/standards)、[科学逐题清单](../R848/questions.csv)及[文科更正表](../R848/corrections.csv)，同时检查撤回的对应。仅任务、学段和附录对照不算原题直引。仍保留其他原题各自的暂缓或证据说明。

原有 198 项沿用任务编号，新增 91 个补充入口。原题和九科图谱数字不变。本轮对 289 个模型检查了 18,468 组状态，并逐项检查了专项互动入口，仅有图片、音频或共用知识卡的条目不能通过。该检查不代表教材全部收齐或每个互动的教学质量相同。

| 原库主任务接入方式 | R890 | R891 |
| --- | ---: | ---: |
| 可直接打开专项互动 | 18,192 | 18,192 |
| 使用所在卡片的共用教具 | 0 | 0 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[分年级清单](grade-coverage.csv)按学习页年级列出 14 门学科的 92 组记录。另有补充入口 3,733 个，其中 3,733 个可打开专项互动，0 个未单独接入。

[加练规则](../R865/variants.js)按原任务编号、学习年级、标题和学习目标核对。1,400 组中，306 组已有独立专项互动。其余 1,094 组均可打开原任务的专用教具。加练保留自身的题目、资料和进度。复用数列在清单最后一栏，不计作新模型或新知识点。

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R890 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R891/build.py
python3.13 -m zipfile -e handoff/R891/Knowhow-R891.zip target/r891-check
node tests/check_r849.cjs target/r891-check
node tests/check_r891_models.cjs
node tests/check_r877_compare.cjs target/r891-check/index.html
node tests/check_r891_grades.cjs target/r891-check
node tests/check_r891_scope.cjs target/r891-check --check
node tests/check_r833_ui.cjs target/r891-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861 862 863 864 865 866 867 868 869 870 871 872 873 874 875 876 877 878 879 880 881 882 883 884 885 886 887 888 889 890 891
do
  node tests/check_r${version}_ui.cjs target/r891-check/index.html
done
node tests/check_r849_coach.cjs target/r891-check
node tests/check_r854_coach.cjs target/r891-check
node tests/check_r854_controls.cjs target/r891-check
```

更改映射时，运行 `python3.13 handoff/R891/build.py --preview target/r891-check` 和 `node tests/check_r849.cjs target/r891-check --write`，再执行 `python3.13 handoff/R891/build.py --write`。解压到新目录后重跑核验。
