# R695 · 八上数学、九下英语与初中跨科练习

## 选择题包

[本期补充包](Knowhow-R695-handoff.zip)收录 78 组基础题与迁移题，共 156 道。数学和英语各 4 道，也收入[一至九年级分年级题包](Knowhow-R695-grades-1-9.zip)。另有 148 道体育与健康题，按教材选练。两个包都收录本次的 76 项关联练习，重复的题和活动只计一次。学生用 student 目录，教师用 teacher 目录。

分年级题包按年级与学科分为 18 组，覆盖数学 3,719 个和英语 4,757 个在库点。保留上版全部题号，新增 8 道，共 21,113 道去重题。8,394 组同页题的两道题对应同一课标条目，另有 82 组一、二年级英语使用预备级课堂观察。下载版的录音链接指向已核对内容的 Git 提交，离线版生成方法见下文。

## 四个新知识点

| 教材和印刷页 | 学习任务 | 课标定位 | 关联练习 |
| --- | --- | --- | --- |
| 北师大版数学八上 152 | 同一组气温读数换一下次序，比较两条折线、均值和方差 | 第四学段统计与概率，抽样与数据分析（5），第 74 页 | MA8-L01 |
| 北师大版数学八上 156 | 构造均值相同的两组数据，检验能否保证每个读数都不超限 | 同节（4），第 73–74 页 | MA8-L02 |
| 人教版英语九下 58 | 按所给音标数音节，检查诗行的长短顺序 | 三级，表 9 语音知识第 5 项，第 19 页 | EN9-L25 |
| 人教版英语九下 67 | 根据剧本的动作提示逐次记下物品交到谁手里 | 三级，表 8 语篇类型第 8 项，第 18 页 | EN9-L26 |

[四组原页题](new.json)列教材书影、课标原文、同科与跨科关联及题号。[相邻页](related.json)用于核实跨页的活动或情节。九下英语用公开书影核对，诗歌练习另写诗行，剧本练习另拟场景。第 58 页是第二首诗，第 59 页的任务引导比较两首诗的音节数。可把 EN9-L25 和 MA8-L01 放在一起，先问重排前后哪些统计量相同，再问节奏是否改变。

[校订记录](corrections.json)保留原链接和原题号。八上数学第 152 页比较一天内的气温，第 153 页延续跳远选拔，第 156 页比较两种作物的高度。按月记录、跳高和同均值幼苗数据都是迁移练习另设的情境。九下英语《项链》第一幕第二场始于第 66 页，邀请、礼服及借首饰的对话续见第 67 页。

## 同科与跨科查阅

[七至九年级英语](english.json)按年级各复核 24 组原页题，涉及 53 个课标条目。每组新增一条跨科关联和一项任务，51 组联系数学。每份材料的原页内容与课堂改编在教师表分列。听辨活动由教师按准备栏朗读。

[关联练习](lessons.json)共新增 76 项。七、八、九年级的 EN7-L01 到 EN9-L24 按各年级 01–24 编号，其余四项见上表。EN7-L08 的教材题对应七年级表 17 理解性技能第 2 项，选练索引题对应同表第 1 项。补充包“数英关联练习参考”同时列出两组课标和题号。分年级题包可按“同页课标”和“选练”分别检索。

一至九年级数英关联练习共 1,001 项，其中数学 859 项、英语 142 项。[选练索引](Knowhow-R695-grade-routes.zip)中 6,039 个点一步可查到另一科，2,437 个需要两步。与上版相比，72 个英语点和 2 个数学点缩短一步。查阅允许双向，先修仍按箭头方向。各步只使用同年级或低年级的知识点。另有[高中索引](Knowhow-R695-senior-routes.zip)。

## 其余教材核对

[体育与健康 74 组](others.json)来自 62 个不同的印刷页。按“原页与选练”中的教材选练年级选题，主年级用来检索知识点。教师可将纸面判断和实际动作表现分开记录。

- [沪教版教师用书 22 组](pe-a.md)按适用年级展开共 59 个入口。
- [高中运动项目与健康教育 25 组](pe-b.md)按高一选练。
- [高中防身避险、体能与评价 27 组](pe-c.md)有 3 组主年级为高一，按教材学习情境分别安排到高二和高三。

[PEP 六下版本核对](pep-check/SOURCE.md)另查 2 个电子课本入口、13 张书影和 7 个教师资源页面，均为旧编排。2024 年审定本仍有 14/34 项可定位，另 20 项继续使用[原课堂任务](../R694/pep-check/teacher.csv)。高中生物学仍有 1 项原页待核。下一批优先查证[高山滑雪和轮滑 18 个在库点](pending.json)对应的原页、教学年级和配套练习。

## 复核

[进度及文件摘要](state.json)的顶层统计九科，其他学科增量见 supplement，全库汇总见 all_subjects。在仓库根目录运行下列命令，导出路径须为新文件。verify.py 可另加 --sources 并指向按 SHA-256 命名的原件目录，核验 123 份教材、课标等文件和 21 份六下版本核对材料。交接包保留链接与校验值，不附第三方教材书影。

```sh
python3 handoff/R695/verify.py handoff/R695/Knowhow-R695-handoff.zip --routes handoff/R695/Knowhow-R695-grade-routes.zip --grades handoff/R695/Knowhow-R695-grades-1-9.zip --previous handoff/R694/Knowhow-R694-grade-routes.zip
mkdir -p target/recheck695
python3 tests/export_page_batch.py handoff/R695 target/recheck695/supplement.zip
python3 tests/export_grade_practice.py target/recheck695/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck695/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck695/senior.zip
python3 handoff/R695/verify.py target/recheck695/supplement.zip --routes target/recheck695/routes.zip --grades target/recheck695/offline.zip --previous handoff/R694/Knowhow-R694-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck695/core.zip
python3 tests/export_core_practice.py . target/recheck695/practice.zip
python3 tests/verify_core_release.py target/recheck695/core.zip target/recheck695/practice.zip --routes target/recheck695/routes.zip --grades target/recheck695/offline.zip --senior target/recheck695/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r695_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```
