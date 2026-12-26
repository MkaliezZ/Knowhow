# R735 · 沪教五四制数学六下与英语阅读

[下载六下离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R735/Knowhow-R735-handoff.zip) · [下载一至九年级数学与英语题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R735/Knowhow-R735-grades-1-9.zip) · [校验值与题量](state.json)

## 怎样选题

完整解压六下离线练习包。教师打开 `index.html`，学生只需整个 `student` 文件夹。数学打开 `数学.html`，英语阅读打开 `英语阅读.md`。按数字检索印刷页，按组号定位同页的不同任务。打印只输出当前题组。

| 输入 | 任务 | 观察重点 |
| --- | --- | --- |
| `H003` | 换成同一单位再求比值 | 保留原有第 3 页的题组和题号 |
| `H105` | 检验一组数是否为整个方程组的解 | 两条等式是否用了同一组数 |
| `H120` | 三元一次方程组 | 选学，回代时检查是否还漏了一个量 |
| `H129` | 插入一个惰轮 | 分别判断转动方向和末轮转速 |
| `H130` | 计算两级传动的转速比 | 区分同轴固定和直接啮合 |
| `133` | 两组任务共用一个印刷页 | H133A 区分零值与未提供的数据，H133B 确定增长率的比较基数 |

每组可切换本页、同科复习和跨科复习。教师可查登记条目、印刷页、原图、解析和关联理由。要在本机保存作答，启动[当前版本服务](../../docs/usage.md)，在教师页展开“教材、课标与复习路径”，点“本机按页练习”。学生页不保存答案。离线包内含配图和两段复习录音。访问教材和课标原页需要联网。

## 教材与年级

[沪教版五四制六下](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=3e205dcb-0b51-85c2-8b66-4b623ccc3988&catalogType=tchMaterial&subCatalog=dzjc)按初中六年级使用。核对[目录上页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3e205dcb-0b51-85c2-8b66-4b623ccc3988.t/zh-CN/1772437051110/transcode/image/5.jpg)及[下页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3e205dcb-0b51-85c2-8b66-4b623ccc3988.t/zh-CN/1772437051110/transcode/image/6.jpg)后，按页脚记录 84 个不同印刷页的 85 组练习。此册已核对的题页图号比印刷页大 7。其他教材需另核封面、目录及页脚。

| 教材位置 | 本次新增 | 保留 |
| --- | ---: | ---: |
| 第 5 章 比与比例 | 15 | 1 |
| 第 6 章 圆与扇形 | 11 | 0 |
| 第 7 章 可能性与统计图表 | 14 | 0 |
| 第 8 章 圆柱与圆锥 | 14 | 0 |
| 第 9 章 二元一次方程组 | 22 | 0 |
| 综合与实践 · 旋转的齿轮 | 3 | 0 |
| 综合与实践 · 中国的能源生产与消费 | 5 | 0 |

- [逐页清单](lessons.json)中的 `index` 从 0 开始。原题库新增 4 个知识点、8 道普通题和 160 道教材专项题。每组都有同一课标条目登记的基础题和迁移题。170 道本页题与 256 道复习题重合 2 道，离线包共 424 道去重题库题。85 组对应 81 个不同知识点。
- 主年级为六年级的有 58 组。另有 1 组三年级和 4 组五年级复习。第 9 章的 22 组用七年级主知识点提前选练，保留第四学段的[方程与方程组要求](https://tiesto-math.com/standard-2025.pdf#page=58)。[印刷第 56 页④](https://tiesto-math.com/standard-2025.pdf#page=59)对应第 120 至 122 页三组，标明选学，不作考试要求。教材年级、主年级和课标学段分列。
- 新增 17 条同科、22 条跨科关联。85 条同科复习和 85 条跨科复习均可用六年级及以前的普通题练习。其中 11 条跨科路径先经过一个数学点。已核对的[原件索引](sources.json)包含题页和识别本册所需的辅助页。包内不分发书影。
- [六下英语阅读](reading.md)有两组基础题和迁移题，共 4 题、8 分。按陈述中的数量、动作和说话人给分。登记条目供教师备课，题量独立于题库。[同 ISBN 访谈复核](note.md)记录两份书影的图号差异。仍未取得足以判断金币数量的同版正式证据。

## 一至九年级题包

数学 4,290 个知识点，英语 5,269 个。主表 23,279 道，分册补充 1,050 道，合计 24,329 道去重题。9,477 组同页题的两题登记在同一课标条目下。英语预备级的 82 组按课堂观察使用。235 个知识点的同页题和选练题须分条查阅。见[使用说明](../../docs/usage.md#grades-1-9)。

两份下载有重合。分年级题包覆盖主年级路径，录音链接固定到本批开始前的提交。沪教版六下新增的 160 道教材专项题在六下离线包中按页提供。R715 仍是[最新正式版](https://github.com/MkaliezZ/Knowhow/releases/latest)。

## 验收与重建

在仓库根目录运行以下命令。重建需要 Python 3.13、仓库已有交接目录和基线提交。界面测试使用 Node.js 和 jsdom 26。服务测试启动本机临时服务及 SQLite 数据库。

```sh
python3.13 -I -B handoff/R735/verify.py
python3.13 -B -m unittest discover -s tests -p 'test_r735*.py'
node tests/check_r735_ui.cjs
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3.13 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3.13 -B tests/check_r735_sessions.py target/release/jenny-knowledge
```

`verify.py --folder 目录` 校验已下载的两个 ZIP。若本地留有原图，可加 `--originals 目录`，按摘要检查 91 份数学原图和 9 份英语书影。运行 `python3.13 -B handoff/R735/build.py` 重建包和状态表。R725、R727、R729 的历史比对仅在完整匹配本批新增定位和题号后还原原有索引，R735 单独核查现行目录。

## 接手事项

继续核查沪教版六上其余章节和五四制其他版本。六下英语保留[人教新版 20 组待核记录](../R732/pep.md)，公开旧版目录不能证明新版正文。教师目录中的 `备课参考复核.csv` 保留 R729 的 58 条备课参考及逐类原因。先补原页与对应能力证据，再决定是否登记。现有覆盖数字仅统计已入库内容。
