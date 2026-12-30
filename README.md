# Knowhow

简体中文 · [English](README.en.md) · [更新记录](CHANGELOG.md)

Knowhow 是面向一至九年级的离线学习工具。按年级和学科查找知识点，用互动教具试一试，再做基础题和迁移题，看看换个情境还能不能用上。

**[下载 R865 离线学习包（开发版，23 科，约 82 MB）](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R865/Knowhow-R865.zip)** · [使用说明](handoff/R865/README.md) · [SHA-256](handoff/R865/SHA256SUMS.txt) · [最新正式版 R744（数学与英语）](https://github.com/MkaliezZ/Knowhow/releases/latest)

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

调节都江堰内江的通量，看看剩余来水流向哪里。再逐层搭起木亭，试着加长出檐。

<p align="center">
  <a href="docs/screenshots/dujiang-flow.png"><img src="docs/screenshots/dujiang-flow.png" alt="都江堰分流示意" width="380"></a>
  <a href="docs/screenshots/roof-beams.png"><img src="docs/screenshots/roof-beams.png" alt="木构亭子与出檐" width="380"></a>
</p>

[方差变化](docs/screenshots/spread-new.png) · [本机听辨](docs/screenshots/speech-replay.png) · [远山浓淡](docs/screenshots/distant-mist.png) · [鱼体内部](docs/screenshots/fish-spine.png) · [电路实验](docs/screenshots/flashlight-wiring.png)

<details>
<summary>更多互动截图</summary>

[赵州桥](docs/screenshots/bridge-flood.png) · [表决规则](docs/screenshots/vote-basis.png) · [比较占比](docs/screenshots/survey-shares.png) · [双条件筛选](docs/screenshots/shirt-criteria.png) · [镂空灯](docs/screenshots/lamp-face.png)

[三角形旋转](docs/screenshots/triangle-turn.png) · [两次反射](docs/screenshots/double-mirror.png) · [英语推断](docs/screenshots/clue-caps.png) · [表格对读](docs/screenshots/reading-gap.png) · [蜗牛路线](docs/screenshots/snail-trace.png)

[卫星轨道](docs/screenshots/ellipse-velocity.png) · [传粉](docs/screenshots/pollen-flight.png) · [电动机](docs/screenshots/motor-spin.png) · [英语接话](docs/screenshots/reply-orbit.png)

[打开细胞](docs/screenshots/cell-cutaway.png) · [打开子房](docs/screenshots/flower-ovules.png) · [板块挤压](docs/screenshots/plates-push.png) · [电流](docs/screenshots/voltage-ratio.png) · [电路图](docs/screenshots/flashlight-wiring.png)

[山脊通视](docs/screenshots/line-of-sight.png) · [地轴倾角](docs/screenshots/tilt-orbit.png) · [英语图注](docs/screenshots/moon-caption.png) · [史料对读](docs/screenshots/archive.png) · [表决规则](docs/screenshots/vote.png)

[本版 77 张截图与操作说明](handoff/R865/README.md) · [往期示例](CHANGELOG.md)

</details>

**定制互动**　在支持的知识点打开「定制互动 → 离线编排对照」，每次只改一个条件，记下两至四组，保存后可断网导入。有两套教具时，可用「编排教具」切换。想让模型帮忙编排，可在解压目录运行 `python3 coach.py` 接入自己的 API。[使用说明](handoff/R854/README.md#定制互动) · [逐卡覆盖](handoff/R865/interaction-coverage.csv) · [分年级清单](handoff/R865/grade-coverage.csv)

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
