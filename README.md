# Knowhow

简体中文 · [English](README.en.md) · [更新记录](CHANGELOG.md)

Knowhow 是面向一至九年级的离线学习工具。按年级和学科查找知识点，用互动教具试一试，再做基础题和迁移题，看看换个情境还能不能用上。

**[下载 R848 离线学习包（开发版，23 科，约 75 MB）](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R848/Knowhow-R848.zip)** · [使用说明](handoff/R848/README.md) · [SHA-256](handoff/R848/SHA256SUMS.txt) · [最新正式版 R744（数学与英语）](https://github.com/MkaliezZ/Knowhow/releases/latest)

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

首页截图来自 R848 学习包，左下角仍显示旧版界面标识 R833。

在首页的「知识点教具」中选择「越过山脊看通视」。把山脊从 80 米降到 50 米，观察两点之间的视线有什么变化。做完基础题，核对解析，再试试迁移题。

<p align="center">
  <a href="docs/screenshots/line-of-sight.png"><img src="docs/screenshots/line-of-sight.png" alt="地理互动教具，80 米高的山脊挡住了 60 米高的视线" width="380"></a>
  <a href="docs/screenshots/practice.png"><img src="docs/screenshots/practice.png" alt="通视判断基础题，答题后显示解析及迁移题入口" width="380"></a>
</p>

[24 个教具索引](handoff/R848/tools.csv) · [互动示例](handoff/R848/interaction.md) · [文科知识点](handoff/R848/lessons.csv) · [新增练习](handoff/R848/practice.csv)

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
