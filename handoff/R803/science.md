# 科学课标的书影与整册对照

[查页表](science.json)把 [R759 核过的书影](../R759/standard-summary.json)与慧教云托管的[《义务教育科学课程标准（2022 年版 2025 年修订）》](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf)逐页对照。516 条登记从 67 个不同的印刷页开始，12 条跨页，合计用到 68 张书影。所核范围内，PDF 文件页比印刷页大 3。

例如第 464 条涉及第四学段对材料用途与环境影响的判断。打开[整册第 27 文件页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf#page=27)，从印刷第 24 页学业要求末段读到[下一页的续表](https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743118985778.webp)。第 25 页没有新条目起始，仍须保留。查页表的 `starts` 统计起始条数，`entries` 含上页续文，`spans` 列出 12 处衔接位置。页号仅指科学课标。

## 离线复核

在仓库根目录运行第一条命令可对照现有课标登记与 R759 记录。若本地备有原件，将整册放在 `target/R803/science/junior.pdf`，书影按印刷页命名为 `7.webp` 等并放在同目录，用装有 Pillow、NumPy 和 pypdfium2 的 Python 运行第二条命令。脚本不会联网。

```sh
python3 -B handoff/R803/verify_science.py
python3 -B handoff/R803/verify_science.py --sources target/R803
```

本轮逐张核对了 WebP 的 SHA-256，目视检查页脚和跨页续文。脚本将 PDF 按 1.5 倍渲染，与书影分别缩放为 128 × 180 灰度图，逐张比较 68 个候选页。对应页须唯一最高且相关系数至少为 0.99。本次实测为 0.997481 至 0.999298。该指标用来查错页，不能证明两个文件逐字相同。
