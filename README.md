# Knowhow

简体中文 · [English](README.en.md) · [更新记录](CHANGELOG.md)

Knowhow 是面向一至九年级的离线学习工具。按年级和学科查找知识点，用互动教具试一试，再做基础题和迁移题，看看换个情境还能不能用上。

**[下载 R854 离线学习包（开发版，23 科，约 75 MB）](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R854/Knowhow-R854.zip)** · [使用说明](handoff/R854/README.md) · [SHA-256](handoff/R854/SHA256SUMS.txt) · [最新正式版 R744（数学与英语）](https://github.com/MkaliezZ/Knowhow/releases/latest)

完整解压 ZIP，用浏览器打开 `index.html`。讲解、习题、教具和录音都能离线使用，查看外部教材和课标原页需要联网。

<details>
<summary>数学与英语单独下载 · R744 正式版与 R828 订正包</summary>

| 一至九年级 | 网页选练 | 分年级题包 |
| --- | --- | --- |
| R744 含离线录音 | [下载网页](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-handoff-offline.zip) | [下载题包](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-grades-1-9-offline.zip) |
| R744 在线录音 | [下载网页](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-handoff.zip) | [下载题包](https://github.com/MkaliezZ/Knowhow/releases/download/R744/Knowhow-R744-grades-1-9.zip) |
| R828 订正包，在线录音 | [下载网页](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R828/Knowhow-R828-handoff.zip) | [下载题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R828/Knowhow-R828-grades-1-9.zip) |

[R744 校验值](https://github.com/MkaliezZ/Knowhow/releases/download/R744/SHA256SUMS.txt) · [九年级数学 Q21216 勘误](handoff/R744/README.md#q21216) · [R828 修订的五道题](handoff/R828/README.md#r744-题包勘误)

</details>

## 界面预览

![学习首页，可按学科选课、搜索知识点或打开互动课堂](docs/screenshots/home.png)

点选细胞核，打开剖面看内部，再转动细胞，找出被遮住的结构。试试移开发电机的一个电刷，观察回路和电流指示怎样变化。

<p align="center">
  <a href="docs/screenshots/cell-cutaway.png"><img src="docs/screenshots/cell-cutaway.png" alt="剖开细胞并放大细胞核" width="380"></a>
  <a href="docs/screenshots/brushes.png"><img src="docs/screenshots/brushes.png" alt="提起电刷观察回路通断" width="380"></a>
</p>

[旋转细胞](docs/screenshots/cell-rotation.png) · [草履虫](docs/screenshots/ciliate.png) · [气道切面](docs/screenshots/airway.png) · [指南针](docs/screenshots/compass.png) · [温泉与断裂带](docs/screenshots/hot-spring.png) · [季风](docs/screenshots/monsoon.png) · [编排对照](docs/screenshots/guided-comparison.png) · [简支梁](docs/screenshots/beam.png) · [鱼鳃水流](docs/screenshots/fish.png)

[不倒翁回正](docs/screenshots/tumbler.png) · [血液的组成](docs/screenshots/blood.png) · [地方太阳时](docs/screenshots/solar-noon.png) · [沿溪观察](docs/screenshots/stream.png) · [平面镜成像](docs/screenshots/mirror.png) · [显微镜调焦](docs/screenshots/microscope.png)

[电子层与周期表](docs/screenshots/atomic-shells.png) · [小车在谁的左边](docs/screenshots/reference.png) · [史料对读](docs/screenshots/archive.png) · [英语方位](docs/screenshots/prepositions.png) · [血液循环](docs/screenshots/blood-flow.png)

[积木三视图](docs/screenshots/projection.png) · [四季与昼长](docs/screenshots/seasons.png) · [表决规则](docs/screenshots/vote.png) · [山脊通视](docs/screenshots/line-of-sight.png)

[欧姆定律](docs/screenshots/circuit.png) · [打开细胞](docs/screenshots/cell.png) · [细胞核剖面](docs/screenshots/nucleus.png) · [听力选段](docs/screenshots/listening.png) · [听图走路线](docs/screenshots/picture.png) · [追踪原子](docs/screenshots/particles.png) · [历史证据](docs/screenshots/timeline.png) · [做题与反馈](docs/screenshots/practice.png)

**定制互动**　在支持的知识点打开「定制互动 → 离线编排对照」，每次只改一个条件，记下两至四组，保存后可断网导入。想让模型帮忙编排，可在解压目录运行 `python3 coach.py` 接入自己的 API。[使用说明](handoff/R854/README.md#定制互动) · [逐卡覆盖](handoff/R854/interaction-coverage.csv)

## 数据与开发

仓库的九科知识图谱收录 **27,434 个知识点**和 **157,048 道诊断题**。学习包按教学主题合并展示，首页数量与图谱条目数口径不同。

[知识点与题目](content/subjects/) · [教材索引](content/textbooks/) · [课标与覆盖记录](content/standards/STATUS.md) · [历次交接包](CHANGELOG.md#开发与交接)

开发者可用 Rust 1.85 或更高版本和 Cargo 在仓库根目录启动本地服务。

```sh
cargo run --release --locked -- check
cargo run --release --locked -- serve knowhow.sqlite 8799
```

打开[本地学习页](http://127.0.0.1:8799/)，诊断记录保存在 `knowhow.sqlite`。详见[运行与接口参考](docs/usage.md)。提交内容时请注明来源、适用年级和题号，并运行 `cargo test --release --locked`。

## 许可

服务、界面和原创资源采用 [AGPL-3.0-only](LICENSE)。第三方资料的授权与署名见 [NOTICE](NOTICE.md)。
