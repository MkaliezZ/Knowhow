# R804 高三地理选修资料页码对照

三处原登记均为只读资料。下表按原文件逐页核对 8 页正文，保留原入口，不增加题组，也不改变 [R792 待核清单](../R792/remaining.csv)。点击文件页可直达原文。若阅读器忽略链接末尾的页号，请按 PDF 文件页跳转。

| 资料与版次依据 | 印刷页 | PDF 文件页 | 阅读提示 |
| --- | --- | --- | --- |
| 世界卫生组织《Protecting surface water for health》[2016 年出版页](https://www.who.int/docs/default-source/food-safety/arsenic/9789241510554-eng.pdf#page=4) | 70 | [86](https://www.who.int/docs/default-source/food-safety/arsenic/9789241510554-eng.pdf#page=86) | 表 15 哪些措施减少侵蚀，哪些拦截径流？教材登记中的虚构流域另设，表中未给出它的具体布点。 |
| 湄公河委员会[第三版汇编](https://www.mrcmekong.org/wp-content/uploads/2024/08/MRC-1995-Agreement-n-procedures.pdf#page=6)所收[1995 年协定](https://www.mrcmekong.org/wp-content/uploads/2024/08/MRC-1995-Agreement-n-procedures.pdf#page=11) | 6–8 | [16](https://www.mrcmekong.org/wp-content/uploads/2024/08/MRC-1995-Agreement-n-procedures.pdf#page=16)、[17](https://www.mrcmekong.org/wp-content/uploads/2024/08/MRC-1995-Agreement-n-procedures.pdf#page=17)、[18](https://www.mrcmekong.org/wp-content/uploads/2024/08/MRC-1995-Agreement-n-procedures.pdf#page=18) | 第 5 条从支流写到干流，跨两页。比较雨季和旱季的规定，再查第 6 条流量要求。印刷第 7 页末提到第 8 条，损害责任条文本身在第 8 页。 |
| 国际红十字与红新月运动[章程，2006 年修订本](https://www.ifrc.org/sites/default/files/2021-07/statutes-en-a5.pdf#page=1) | 7–8、11–12 | [7](https://www.ifrc.org/sites/default/files/2021-07/statutes-en-a5.pdf#page=7)、[8](https://www.ifrc.org/sites/default/files/2021-07/statutes-en-a5.pdf#page=8)、[11](https://www.ifrc.org/sites/default/files/2021-07/statutes-en-a5.pdf#page=11)、[12](https://www.ifrc.org/sites/default/files/2021-07/statutes-en-a5.pdf#page=12) | 第 3 条讲各国红会，第 6 条讲国际联合会。对照第 3 条第 3 款与第 6 条第 4、5 款，谁负责本地协调，谁组织国际救援？ |

前两份看页脚，章程看页眉。章程第 3 条与第 6 条之间的第 9、10 页不计入本次核页。

在仓库根目录运行 `python3 -B handoff/R804/verify_geography.py`，可离线核对[逐页记录](geography.json)、原登记和链接。复查原件时，按记录的 `reference` 下载整份 PDF，在同一个目录下依 `file` 分别存为 `stem/case4.pdf`、`stem/case8.pdf`、`stem/case10.pdf`。用装有 `pypdfium2` 的 Python 运行 `python3 -B handoff/R804/verify_geography.py --sources target/R804`，将目录参数换为本地存放这三个文件的 `stem` 上级目录。脚本会校验完整文件的 SHA-256、总页数、版本信息、页号和正文定位。
