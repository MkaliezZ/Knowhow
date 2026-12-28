# R809 · 七册地理选修与科学原页选练

[学生版下载](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R809/Knowhow-R809-student.zip) · [完整练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R809/Knowhow-R809-handoff.zip) · [书影清单](scans.csv) · [逐页查题](pages.csv) · [题号与课标](standards.csv) · [返回首页](../../README.md)

## 从同一张书页读出两种信息

解压后打开 `index.html`。默认显示 **E044 / V205**。打开[选修 1 第 59 页](https://www.dljs.net/uploads/allimg/rjxx1/59.jpg)，先遮住图题，找出水位曲线上相邻的高点。横轴没有给出这一天的钟点，不能凭图报出当天高潮时刻。题目用的具体数值来自题干。再查 `G1-59-1`，从同页上方的记录表查月相与观察时间。科学知识点的主年级为六年级，这组拓展题使用高三登记的旧版选修教材。

| 搜索 | 核对要点 |
| --- | --- |
| `选修3 目录66` | 《旅游地理》第一节的目录起页为 66。查看活动设计所用的补充书影，保留未见印刷页脚的说明。 |
| `G3-76-1` | 从石窟受损照片出发，区分原物、记录和数字展示。目录起页为 76，整册附件缺少这张图。 |
| `G5-63-1` | 书影右下角可见 63，整册在第 61 页后跳到第 64 页。查预警练习时用原图。 |

练习、题图和打印可以离线使用。切换登记会清空作答。学生版没有答案文件，完整包的 `teacher.html` 提供答案和解析。查原图需联网，包内不收录教材。学校附件可能要求验证码，请优先点每条登记的书影链接。

## 登记与证据

[旧版七册](../R789/README.md)含宇宙与地球、海洋地理、旅游地理、城乡规划、自然灾害与防治、环境保护及地理信息技术应用。本次重新取得全部 **258 张书影和 7 个校方附件说明页**，逐个比对 [R789 的文件摘要](../R789/originals.json)。本次直接访问整册附件返回验证页，PDF 页号沿用上次整册比对结果。255 张有对应 PDF 页，另 3 张按上表分别处理。实印页共 256 张，目录起页 2 张。未从书影编号推算印刷页，未推定印次。

- 191 个知识点共 336 处登记，含 205 处配题、131 处只读。[逐页表](pages.csv)按阅读顺序展开成 460 行，保留原登记和补充图。题组沿用原编号，按题号去重共 407 题，含 51 道图题。
- [课标表](standards.csv)列出 405 道题与 100 个不同条款的 421 条直接对应。另 2 题没有题号直引。
- 另查 [V031–V033 课程讲解与电池原表](energy.md)和 [V135、V146 名录与展陈报道](public.md)。配套文件的页码只归对应文件。[待核表](../R792/remaining.csv)排除英语、数学后仍有 76 处，其中理科和信息科技 55 处。[原 21 处](../R754/priority.csv)均属英语或数学，保持原样。

## 复验

用 Python 3.11 以上版本、Node.js 和 jsdom 26，从仓库根目录运行。给 `build.py` 加 `--write` 可重建压缩包和表格。

```sh
python3 -B handoff/R809/electives.py
python3 -B handoff/R809/build.py
node tests/check_r809_reader.js
```

| 文件 | SHA-256 |
| --- | --- |
| Knowhow-R809-student.zip | `832a6a8b6d88275cf1be1e268c943c8db5c727ea2c1b3008aa4ac0a6413fab14` |
| Knowhow-R809-handoff.zip | `1e1a917a1cdf880c0f45f5ffc2d0c6c34c61ebb04d6fe00c8c78caf975c4f559` |
