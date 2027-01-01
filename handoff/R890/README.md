# R890 · 球场接应、垛田水位与代数验算

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R890/Knowhow-R890.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 操作与观察 |
| --- | --- |
| [垛田水道](../../docs/screenshots/raised-field.png) · [农田叠图](../../docs/screenshots/field-overlay.png) · [亚马孙支流](../../docs/screenshots/river-tributaries.png) · [城镇用地](../../docs/screenshots/urban-footprint.png) | 调整水位和水道，比较垛面与水面的位置。再叠加农用地限制，改变支流流量与城市建设占地。 |
| [南北温差](../../docs/screenshots/seasonal-spread.png) · [水和沙](../../docs/screenshots/sand-warming.png) · [农牧交错带](../../docs/screenshots/land-transition.png) · [两极对照](../../docs/screenshots/polar-setting.png) | 切换冬夏读出南北温差，再看同等受热时水和沙的温升。移动降水参考范围，核对南北极图中的线索。 |
| [丝路往来](../../docs/screenshots/silk-directions.png) · [加入世贸](../../docs/screenshots/wto-sequence.png) · [巴黎公社](../../docs/screenshots/commune-events.png) · [联合国宪章](../../docs/screenshots/charter-dates.png) | 沿两个方向追踪丝路上的货物与物种。切换时间刻度，区分同年、同月和原资料能支持的事件顺序。 |
| [程序与结果](../../docs/screenshots/fair-procedure.png) · [建议整理](../../docs/screenshots/proposal-grid.png) · [活动轮换](../../docs/screenshots/rotation-duties.png) · [参观时间](../../docs/screenshots/museum-timing.png) | 改变复核和公布方式，比较程序与结果。把地点和诉求拆开记录，轮换值班，再换到相同日期比较两座展馆。 |
| [藏品观察](../../docs/screenshots/pot-evidence.png) · [影像许可](../../docs/screenshots/recording-rights.png) · [舞狮编排](../../docs/screenshots/lion-rehearsal.png) · [记录方式](../../docs/screenshots/media-choice.png) | 放大藏品，找出能亲眼观察的纹样。再查看影像许可、舞狮编排与风铃资料。 |
| [组号交换](../../docs/screenshots/group-neighbours.png) · [四舍五入](../../docs/screenshots/rounded-scales.png) · [三餐搭配](../../docs/screenshots/meal-planning.png) · [运动观察](../../docs/screenshots/activity-logbook.png) | 重新安排小组，检查同伴关系。比较取整前后的差别，切换搭配与运动观察记录。 |
| [九格等和](../../docs/screenshots/nine-sums.png) · [等式天平](../../docs/screenshots/substitution-balance.png) · [未知数简化](../../docs/screenshots/simplify-columns.png) · [多项式次数](../../docs/screenshots/degree-after-merge.png) | 交换数字观察行和，调整等式两侧的数，再看三次项能否完全抵消。 |
| [两个交叉项](../../docs/screenshots/twin-products.png) · [共轭消根](../../docs/screenshots/conjugate-grid.png) · [末段对齐](../../docs/screenshots/tail-digits.png) · [整体作差](../../docs/screenshots/polynomial-pair.png) | 点取每个乘积看它的两个来源。切换符号比较交叉项，换数后再用首末位检验。 |
| [方阵角点](../../docs/screenshots/square-frame-points.png) · [同心圆等分](../../docs/screenshots/equal-rings.png) · [纸盒六面](../../docs/screenshots/box-faces.png) · [受力面](../../docs/screenshots/pressure-grid.png) | 给方阵添一圈点，检查角点。调整分界圆和纸盒各边，比较实际的面积变化。 |
| [二十四点](../../docs/screenshots/four-cards-check.png) · [两支运算](../../docs/screenshots/expression-branches.png) · [括号符号](../../docs/screenshots/deduct-parts.png) · [绳段余量](../../docs/screenshots/rope-cut-parts.png) | 点取数字卡，检查四个数的使用次数。移动括号比较计算步骤，改变份数和绳段核对余量。 |
| [乘积偏差](../../docs/screenshots/product-spread.png) · [分母限制](../../docs/screenshots/denominator-ticks.png) · [两次开方](../../docs/screenshots/square-root-path.png) · [固定费用](../../docs/screenshots/base-charge.png) | 移动曲线与观测值对照，改变分母、初始面积和收费，观察输出有没有随之变化。 |
| [内角比例](../../docs/screenshots/angle-portions.png) · [促销达标](../../docs/screenshots/sales-threshold.png) · [两次消元](../../docs/screenshots/eliminate-twice.png) · [数位互换](../../docs/screenshots/swap-hundreds.png) | 点选扇形查看角度，调节利润要求，试着用两个式子同时消元。再移动首尾两张数卡。 |
| [跳皮筋](../../docs/screenshots/elastic-heights.png) · [镜面动作](../../docs/screenshots/mirrored-hands.png) · [落尺记录](../../docs/screenshots/ruler-starting-point.png) · [成绩与进步](../../docs/screenshots/score-improvement.png) | 对照两端高度、朝向、落尺起点和计数方式。切换面对面和同方向两种站位，核对左右手。 |
| [循环赛](../../docs/screenshots/round-robin-fixtures.png) · [同轮比赛](../../docs/screenshots/court-assignment.png) · [出场资格](../../docs/screenshots/player-eligibility.png) · [双打轮空](../../docs/screenshots/doubles-bye.png) | 逐场查看循环赛有没有漏掉对阵，切换球场数量。比较参赛资格和签位，追踪一对选手怎样轮空晋级。 |
| [三角接应](../../docs/screenshots/support-triangle.png) · [接应横移](../../docs/screenshots/open-support.png) · [协防补位](../../docs/screenshots/cover-shift.png) · [转移进攻](../../docs/screenshots/switch-play.png) | 拖动接应队员，寻找没被封住的传球线。调整防守位置，再比较补位前后的空当。 |
| [近网与远区](../../docs/screenshots/landing-band.png) · [球场翻转](../../docs/screenshots/court-reverse.png) · [跑位与球路](../../docs/screenshots/ball-and-player.png) · [截击时序](../../docs/screenshots/volley-timing.png) | 改变发球落点和传球路线。交换底线视角，对比位置号，再慢放球拍触球与落地时刻。 |
| [接力名次](../../docs/screenshots/relay-position.png) · [追平比分](../../docs/screenshots/tie-replay.png) · [两栏评分](../../docs/screenshots/score-components.png) · [次数与比例](../../docs/screenshots/hit-rate.png) | 切换接力棒次，比较某一棒和终点的名次。回放比分、调整体操评分和命中率的分母，核对可以得出的结论。 |

## 内容和依据

- [体育与健康](topics.js)新增 48 个知识点、96 道原创题和 48 条跨卡关联，覆盖一至九年级。对照 12 册教材的 47 个印刷页和[课标](../../content/standards/physical-education.json)的 33 条水平要求。19 项使用学生用书的年级。29 项按教师用书的学习水平和单元安排学习页年级，保留教师用书说明，教材年级留空。比赛记录和教学情境均为新编。
- [八科互动](human.js)更新 250 项，含历史 97、道德与法治 68、地理 52、体育与健康 16、艺术 6、劳动 4、综合实践 4、信息科技 3。调节低地水位，比较水道连通与受阻两种情形。查史料时切换年、月和原始记录，查看资料能把先后顺序确定到哪一步。
- [数学](math.js)更新 85 项。改变等号两边的数，代入核对。把两个根号分开点，观察边长和面积的关系。改变内圆和外圈分界，比较等分半径与等分面积的差别。

## 范围与复核

[按登记条目倒查](register-coverage.csv)列出 13 科的 4,103 条现有义务教育登记，还有综合实践的 31 项活动和 125 个推荐主题。每行保留原任务和独立教具的统计，后半部分另列同目标加练、原清单之外的默认题组和实际打开的题号。表中数量按任务或题组计，不能跨条款相加当作新题数。

从「课标与原题」查条款时，先在所选年级内找有直接登记的题组。若只登记迁移题，点开就显示迁移题。原默认例题已有直接登记时继续沿用，手动选择和「部分」筛选保持原有顺序。

原清单按独立教具筛选会漏掉 502 条的原题对应。合并默认题组和同目标加练后，4,134 条课标或活动登记各有至少一道可直接核对的原题。全表去重得到 36,756 道登记原题。125 个推荐主题只作主题关联。核对使用[课标登记表](../../content/standards)、[科学逐题清单](../R848/questions.csv)及[文科更正表](../R848/corrections.csv)，同时检查撤回的对应。仅任务、学段和附录对照不算原题直引。仍保留其他原题各自的暂缓或证据说明。

原有 335 项沿用任务编号，新增 48 个补充入口。原题和九科图谱数字不变。本轮对 383 个模型检查了 26,042 组状态，并逐项检查了专项互动入口，仅有图片、音频或共用知识卡的条目不能通过。该检查不代表教材全部收齐或每个互动的教学质量相同。

| 原库主任务接入方式 | R889 | R890 |
| --- | ---: | ---: |
| 可直接打开专项互动 | 18,192 | 18,192 |
| 使用所在卡片的共用教具 | 0 | 0 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[分年级清单](grade-coverage.csv)按学习页年级列出 14 门学科的 92 组记录。另有补充入口 3,642 个，其中 3,642 个可打开专项互动，0 个未单独接入。

[加练规则](../R865/variants.js)按原任务编号、学习年级、标题和学习目标核对。1,400 组中，306 组已有独立专项互动。其余 1,094 组均可打开原任务的专用教具。加练保留自身的题目、资料和进度。复用数列在清单最后一栏，不计作新模型或新知识点。

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R889 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R890/build.py
python3.13 -m zipfile -e handoff/R890/Knowhow-R890.zip target/r890-check
node tests/check_r849.cjs target/r890-check
node tests/check_r890_models.cjs
node tests/check_r877_compare.cjs target/r890-check/index.html
node tests/check_r890_grades.cjs target/r890-check
node tests/check_r890_scope.cjs target/r890-check --check
node tests/check_r833_ui.cjs target/r890-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861 862 863 864 865 866 867 868 869 870 871 872 873 874 875 876 877 878 879 880 881 882 883 884 885 886 887 888 889 890
do
  node tests/check_r${version}_ui.cjs target/r890-check/index.html
done
node tests/check_r849_coach.cjs target/r890-check
node tests/check_r854_coach.cjs target/r890-check
node tests/check_r854_controls.cjs target/r890-check
```

更改映射时，运行 `python3.13 handoff/R890/build.py --preview target/r890-check` 和 `node tests/check_r849.cjs target/r890-check --write`，再执行 `python3.13 handoff/R890/build.py --write`。解压到新目录后重跑核验。
