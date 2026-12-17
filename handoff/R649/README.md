# R649 · 五四学制道德与法治原页选练

从 R648 的 next-books.csv 取三条资源。逐册核对国家平台封面、版权信息、目录、活动页与同编号 PDF。三册均为人民教育出版社统编五四学制教材。下表只登记实际选练的页面，学生题目为原创，未收录教材原件。

| 册次及封面年份 | 教材印刷页 / PDF 页 | 课标印刷页 / PDF 页 | 课堂观察 |
|---|---|---|---|
| 一上，2024 年审核通过 | [3 / 8](https://jks-ai.bdfz.net/pdf/f3aae044-a6fe-4141-a778-7f57df62673f#page=8) | 18 / 21 | 入校时回应老师的问候。换成放学遇到同桌，看学生能否换对称呼和用语。可由教师读题。 |
| 三下，2024 年审核通过 | [4 / 9](https://jks-ai.bdfz.net/pdf/feed11fe-4e18-4ff0-9567-9df9eb5314db#page=9) | 26 / 29 | 从配套设施变化说明生活便利。用菜店和书屋两个场景考查能否给出同一件事前后的证据。 |
| 五下，2019 年审定 | [5 / 8](https://jks-ai.bdfz.net/pdf/2b637f8b-046b-449f-be01-16f26e4a8c64#page=8) | 28 / 31 | 根据调查范围说明长椅、饮水机的可用情况，指出尚未调查的地点。只取调查活动。 |

[道德与法治课标](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694507c3c22f1/1766131651_7953_76375.pdf)按原登记的三个学段分别核对。教材 PDF 字节数和国家平台详情的 ti_size 相符，三下、五下按 MD5 核对，一上按 8 MiB 分三段计算各段 MD5 后拼接二进制摘要再取 MD5，与平台 ti_md5 相符。年份取封面，不能据此推断印次。

## 后续教材核查

国家平台详情可用资源编号替换 `https://s-file-1.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/{编号}.json` 中的占位符，封面和版权信息见 custom_properties.preview 的 Slide1 和 Slide3。

- 人教大同版英语三上，人民教育出版社与大同出版传媒有限公司，ISBN 978-7-5233-0033-6，2024 年 8 月第 1 版。三条记录对应不同印次。2024 年 8 月第 1 印为 `f38f12ef-f856-54dc-0064-af0a6441a88b`，2025 年 8 月第 2 印为 `85abe93c-f91e-0b0a-0afa-ebe2655e03a0`，2026 年 8 月第 3 印为 `be006a8b-9219-af51-5af4-659a04a2baae`。三次印刷的国家平台第 7 图均为印刷第 2 页，Starter A 用班级名册对应英文数字、姓名与人物。仅核对了此活动，尚未配题。
- PEP 六下 `1417c7bc-52d9-4c4d-92fd-796a92a6d275` 封面标 2013 年审定。仍保留新版 20 条待核记录。
- 冀教版数学七上 `bd6e3358-ba9e-455d-8042-53a9780287da`，河北教育出版社，封面标 2024，平台 PDF 文件名含 9787554587744。国家平台第 8 图为印刷第 3 页，图 1.1-2 用收支与温度说明相反意义的量，随后练习方向、盈亏与水位的符号约定。尚未配题。

## 复核 R649

在本批次仓库根目录使用 Python 3.13，输出到空目录。旧版 R606 练习包不含本次六道题。原始交接快照仍在 R648 目录，后续核查请从新导出的 review/smartedu.csv 筛选同编号知识点数为零的记录。

```sh
python3.13 -B tests/test_civics_54.py
python3.13 -B tests/audit_core.py --head HEAD --enforce
mkdir -p target/R649-rebuild
python3.13 -B tests/export_core_nine.py . target/R649-rebuild/Knowhow-R649-core-nine.zip
python3.13 -B tests/export_core_practice.py . target/R649-rebuild/Knowhow-R649-practice.zip
python3.13 -B handoff/R649/verify.py target/R649-rebuild
```

原始两包可以加 `--exact` 核对 SHA-256。重新生成的 ZIP 时间戳可能变化，默认检查内容。图谱和练习包均为数据导出，课堂试用与 Windows 应用验收仍需另行进行。
