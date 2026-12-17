# Knowhow R648 开发交接 · 2026-12-16

## 给下一位 Agent

请在 [Knowhow 公库](https://github.com/MkaliezZ/Knowhow) 根目录接手。先读本文件、state.json 和仓库中的 content/standards/STATUS.md。核对 git status -sb、git log -1 和远端 main，保留已有改动。R648 内容提交为 b8352d662fb2798dcf694de0fcdd95b9806d421c。当前交接覆盖旧版 Windows 进度记录，旧记录可作历史参考。后续开发由接手方继续，本次没有启动 R649 内容提交。

用户要求优先完成语文、数学、英语、物理、化学、生物、历史、地理、道德与法治及高中思想政治。小语种留待后续。补充知识点时同时检查同科与跨科关联、基础与迁移题、年级和来源。及时更新中英文 README、公库和交接记录。清理过期生成物，保留来源 JSON、教材证据与验收记录。

## 可以交付的范围

- R648 图谱搭配 R606 九科练习包。25,822 个登记知识点，151,980 道诊断题，31,727 条同科与 18,931 条跨科关联。25,740 个知识点直接登记课标，82 个英语预备级点走课堂观察。教师查阅路径可能超年级，布置作业用 support-index.csv。
- 五四学制 22,064 条登记主路线全部使用五四题组。可选短路线可能用通用题。历史年级依照高格庄校本安排。通用教材路线的 8 个物理起点需教师确认进度后使用独立题，见 routes/physics-independent/。
- 图谱内 politics/ 单列高中思想政治，154 个知识点、384 道诊断题、182 条原页选练。四册另有 18 组共 36 道跨模块题，不能当作本册原页题。学生卷与教师答案分开发放。
- 上述数字只证明已登记内容的覆盖。尚未完成全版本逐页、全课标原文反查及课堂验收。本次未重建或验收 Windows 程序，不能把 R420 预览包标成 R648。

## 下一步

1. 从交接 ZIP 的 pending-catalog.csv 开始。国家平台目录版本 493379552 选取 1,050 条，363 个编号已引用，687 个待用书名、出版社、学制、册次、修订年份核对。编号不是整册覆盖率。五四道德与法治优先查一年级上册、三年级下册、五年级下册，见 next-books.csv。下载尝试已停止，无新原页结论。按正文标记印刷页和 PDF 页，核对题干与迁移任务，不能直接复制六三学制的页码。再查英语 331 条、数学 154 条及其余科目。
2. review/textbooks.csv 有 21 条已登记原页待核，其中 20 条是人教版 PEP 新六下英语，试教项目及旧版不能替代新版正文。另 1 条为浙科版生物选择性必修 1。网页记录在 review/web-evidence.csv 单独核对。原页缺口与平台目录核对可能重叠，不能相加。
3. 课标从 content/standards/ 各学科来源逐项反查，现有 outcome-gaps 只核已登记要求。新增内容后复核 tests/export_core_nine.py、tests/export_core_practice.py 及 tests/audit_core.py。按 tests/edge-smoke.mjs 和 tests/edge_smoke_process.py 的受控入口运行浏览器，保持静音、限时和退出清理。不要批量结束浏览器或其他工作进程。
4. 发布前用当前提交重建学生与教师包、Windows 包并复查音频、检索、跨科跳转和课堂样例。公开仓库遵守 当前分支的 LICENSE 和 NOTICE.md。交接压缩包保留发布时的许可说明，勿上传教材原件、凭据或个人目录。

## 复现与核验

在仓库根目录使用 Python 3.13。项目文件以 Git 为准，ZIP 中的表格是固定快照。以下输出路径须为空，避免覆盖其他人的产物。

```powershell
python -B tests/audit_core.py --head HEAD --enforce
New-Item -ItemType Directory -Path target/handoff-rebuild
python -B tests/export_core_nine.py . target/handoff-rebuild/Knowhow-R648-core-nine.zip
python -B tests/export_core_practice.py . target/handoff-rebuild/Knowhow-R606-practice.zip
python -B handoff/R648/verify.py target/handoff-rebuild
```

只核验原始发布文件时在 verify.py 的目录参数后加 --exact。重新导出会改变 ZIP 时间戳，默认按内容关系核验。若要复现旧版本，先使用单独克隆检出交接提交，避免改动活动工作树。完整源码、音频和测试均在公库。交接 ZIP 提供知识点、关联、课标统计和待核清单，未内嵌大型题库或 Windows 安装包。
