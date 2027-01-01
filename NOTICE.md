# Knowhow 许可与资料来源

Knowhow 的原创 Rust 服务、界面及随程序发布的原创资源采用 AGPL-3.0-only。通过网络向用户提供修改版服务时，使用 `/source` 公布所运行版本的对应源码。[AGPL 许可全文](LICENSE)

本版原创教学内容随项目采用同一许可。资料来源中列出的许可只适用于相应的第三方材料。此前发布的版本及 R648 交接包保留各自的[原有授权说明](https://github.com/MkaliezZ/Knowhow/blob/f590b8f4fcdd70840806a9fa69f75b1e1cfbd525/NOTICE.md)。

各学科保留课程标准、教材、出版机构和页码等定位，供教师核对。第三方作品、教材、外部页面及依赖沿用各自权利与许可。依赖版本可在 `Cargo.lock` 核对，原创合成录音的脚本和制作来源见录音说明。[录音来源](content/audio/AUDIO-SOURCES.md)

## 互动教具

R848 的月相、昼长和影长计算使用 [SunCalc 1.9.0](https://github.com/mourner/suncalc/tree/v1.9.0)，作者为 Vladimir Agafonkin。项目保留其 [BSD 两条款许可和免责声明](handoff/R848/vendor/suncalc/LICENSE)，同时将全文嵌入服务端与离线包的脚本。[来源与使用范围](handoff/R848/interaction.md)

R877 的留图对照使用 [Panzoom 4.6.2](https://github.com/timmywil/panzoom)。Copyright 2016-2019 Timmy Willison。随网页和离线包提供的[代码和 MIT 许可全文](handoff/R877/panzoom.js)取自 npm 的 `@panzoom/panzoom@4.6.2`。本库为脚本添加局部作用域，保留原许可并清理行尾空格。

R849 在排序活动中使用 [SortableJS 1.15.7](https://github.com/SortableJS/Sortable/tree/1.15.7)。Copyright (c) 2019 All contributors to Sortable. [MIT 许可全文](handoff/R849/vendor/sortable/LICENSE)随网页脚本与离线包提供。脚本来自 npm 的 `sortablejs@1.15.7`，仅统一换行。其他教具的[设计参考与适用范围](handoff/R849/README.md)另列。

## 历史版本与使用示例

[许可变更提交](https://github.com/MkaliezZ/Knowhow/commit/4cbe9d7dbd99a4c7ff6491b271012f90f1b53b84)记录了从 MIT 到 AGPL 的变更。此前按 MIT 发布的版本保留[原许可](docs/licenses/MIT-historical.txt)。当前版本不提供 MIT 选项。

[查看分发、网络部署和教学改编示例](docs/licensing.md)。部署修改版时，将 `KNOWHOW_SOURCE_URL` 指向实际运行版本的完整对应源码。
