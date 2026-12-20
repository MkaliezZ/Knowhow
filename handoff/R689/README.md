# R689 · 数学和英语跨科查阅与五科教材选练

## 一至九年级数学与英语

[分年级题包](Knowhow-R689-grades-1-9.zip)含 18 组学生题和教师资料，共 21,105 道去重题。下载版录音需联网。先用“同页选练”表按册次选题，再查“同页课标”表。8,390 组的两道题同条登记，82 组一、二年级英语配预备级课堂观察。原页对应和题号核验沿用 [R688](../R688/README.md)。

[一至九年级索引](Knowhow-R689-grade-routes.zip)列出数学 3,717 个、英语 4,755 个知识点。教师在“选练”表中可按路径逐步查阅同科和跨科内容。[131 条变化](routes.json)涵盖数学 130 条和英语 1 条。以二年级断尺量长为例，先在图中区分刻度线与间隔，再通过语文里的动作和上下文理解步长单位。路径可双向查阅，先修关系保留方向。原来需四步的路径均缩短为一至两步，其他路径均未变长。

| 到达另一科的步数 | 知识点 |
| --- | ---: |
| 一步 | 5,662 |
| 两步 | 1,898 |
| 三步 | 912 |

[高中索引](Knowhow-R689-senior-routes.zip)另列 3,066 个知识点。九科目录版本 493379552 的 1,050 条记录各有至少一组原页练习。具体教材出处还需核对 21 条，含[六下英语新版 20 条](pep-check/README.md)和高中生物学 1 条。目录可见、试教材料和旧版同名栏目都不能单独证明新版正式页码。

## 数学网页拓展

[15 项网页复核](math-web.json)列出 11 种资料的栏目、网址、30 道已有配套题的题号和选练提示。六年级按比分配先算总份数，再讨论额外赠票该在哪一步计入。其余 14 项为高三拓展。交接包内的 teacher/数学网页与选练.csv 列出网页定位和选练提示，学生题与答案分别按六年级和十二年级存放。每项都有基础题和迁移题，网页无印刷页码，仍在按册统计的原页待配列中。已核对 14 个不同页面，其中同一聚类分析网页有两个不同小节。

## 五科补充包

解压 [R689 交接包](Knowhow-R689-handoff.zip)，按 teacher/原页与选练.csv 的教材年级、版本和课题选练。只将 student 下的对应题目发给学生。按题号在 teacher 下查参考答案、提示和解析。表中同科与跨科理由可用于追问或复习。[逐页清单](pages.json)保留 43 条教材记录的 102 个不同原页链接。五科新增的 208 道题均为原创，限定教材选练。教学指南和教师用书按材料性质使用。

| 学科 | 原页题组 | 有具体课标条目 | 后续核对 |
| --- | ---: | ---: | --- |
| 科学 | 33 | 33 | 711 个在库点均有同页题组，实验与作品需课堂检查 |
| 信息科技 | 43 | 43 | 义教 2 组、高中 41 组，另有 29 个高中点待配 |
| 体育与健康 | 12 | 12 | 沪教五四制羽毛球和网球，随堂观察动作和回合选择 |
| 艺术 | 8 | 8 | 小学美术需结合制作、展示或观察记录 |
| 技术与工程 | 8 | 5 | 5 组引用 2020 年修订版。其余 3 组仅据 2025 年修订组解读，正式条款和页码待核 |

主年级保留知识点原登记年级。体育按教师用书分为二至三、四至五、六至八和九年级。高中模块按必修从高一、选择性必修从高二建议选练，例如主年级为高三的灌溉测量题可在高二电子控制技术模块练习。开课次序以学校为准。

义教信息科技与艺术课标的原站本次返回 403。信息科技沿用既有课标核验记录，历史整件摘要记为 standard_prior_sha256。美术另附 7 个公开转录页面及摘要。教材原图和第三方课标原件均未打包。可将本次取得的 102 份教材原页、15 份封面、22 份课标资料、7 份转录和 14 份数学拓展网页按 SHA-256 命名，放在同一目录后向核验脚本传入 `--sources 目录`。

## 复核与接手

在仓库根目录使用 Python 3.11 或更高版本。导出路径需为新文件。仅核对下载包时，第一条命令即可运行。单独解压交接包后可在该目录运行 `python3 verify.py 交接包路径`。

```sh
python3 handoff/R689/verify.py handoff/R689/Knowhow-R689-handoff.zip --routes handoff/R689/Knowhow-R689-grade-routes.zip --grades handoff/R689/Knowhow-R689-grades-1-9.zip --previous handoff/R688/Knowhow-R688-grade-routes.zip
mkdir -p target/recheck689
python3 tests/export_page_batch.py handoff/R689 target/recheck689/supplement.zip
python3 tests/export_grade_practice.py target/recheck689/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck689/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck689/senior.zip
python3 handoff/R689/verify.py target/recheck689/supplement.zip --routes target/recheck689/routes.zip --grades target/recheck689/offline.zip --previous handoff/R688/Knowhow-R688-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck689/core.zip
python3 tests/export_core_practice.py . target/recheck689/practice.zip
python3 handoff/R688/verify.py target/recheck689/core.zip target/recheck689/practice.zip --routes target/recheck689/routes.zip --grades target/recheck689/offline.zip --senior target/recheck689/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r689_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```

[进度与摘要](state.json)中顶层的题量和关联数按九科统计，五科新增内容另列在 supplement。下一批继续查证六下英语与高中生物学的指定版本，逐册核查数学、英语和其余学科。按知识点去重，八门普通学科仍有 438 个点待配，含体育与健康 229 个、艺术 180 个、信息科技 29 个。按册次统计另见[全科覆盖表](../../content/standards/STATUS.md)。
