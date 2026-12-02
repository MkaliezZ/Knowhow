# Knowhow

Knowhow 是供 Jenny 使用的中小学知识库。Rust 服务内嵌知识点、学科内及跨学科先修关系、诊断题和教材定位，可以独立运行。学生能按学科、年级或教材筛选知识点，作答后查看反馈并继续 SQLite 中保存的学习会话。

当前收录 15 个学科的 7,773 个知识点和 31,044 道诊断题。13,247 条关系中有 2,230 条跨学科。5,423 项已登记的课程标准与课程方案要求及示例有可追溯的题证。各课程的覆盖范围、尚缺的教材以及需要现场观察的实作分列在[课程覆盖进度](content/standards/STATUS.md)。

## 本地运行

安装 Rust 和 Cargo 后，在仓库根目录运行。首次构建需要下载锁定的依赖。

```sh
cargo run --release --locked -- check
cargo run --release --locked -- coverage --enforce
cargo run --release --locked -- serve knowhow.sqlite 8799
```

打开 `http://127.0.0.1:8799/` 使用学习界面。`GET /api/coverage` 给出当前覆盖统计，`GET /api/topics` 支持按学科、年级、教材和单元检索。诊断会话保存在启动命令指定的本地数据库中。

## 继续开发

知识点、诊断题和关系在 [content/subjects](content/subjects)，课标条款与题号的对应关系在 [content/standards](content/standards)。[教材定位](content/textbooks)保留版本和页码，[课堂活动](content/practice)说明应收集什么作品或操作证据。基础题、迁移题和学生实际完成的作品应分别核验。

```sh
cargo fmt --check
cargo test --release --locked
cargo clippy --release --locked --all-targets -- -D warnings
```

## 许可

项目原创代码和教学内容采用 MIT 许可证。外链课标和教材的权利归各自权利人。[许可全文](LICENSE) · [资料来源说明](NOTICE.md)
