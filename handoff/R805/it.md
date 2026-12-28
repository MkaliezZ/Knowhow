# V016 · 哪张图能说明点击标志后的行为？

在 [Mobile CSP 学生版第 1.4 节](https://runestone.academy/ns/books/published/mobilecsp/Unit1-Getting-Started/App-Inventor-Setup.html)中，先看截图里的项目名，再看事件名。**原模板点击标志时会先改背景色，再弹出提示。** 课堂若只测提示和声音，记录的结论也只覆盖这两项。

## 用原图核对

| 在哪里看 | 可直接核到 | 不能据此判定 |
| --- | --- | --- |
| [设计器](https://runestone.academy/ns/books/published/mobilecsp/_static/assets/img/DesignTab.png)与[积木编辑器](https://runestone.academy/ns/books/published/mobilecsp/_static/assets/img/BlocksTab.png) | 两图项目名都是 New。点击 Button1 后调用朗读组件读取文本框内容 | WelcomeApp 点击标志会朗读 |
| [切换界面示意](https://runestone.academy/ns/books/published/mobilecsp/_static/assets/img/testappdesigner.png)与[连接菜单](https://runestone.academy/ns/books/published/mobilecsp/_static/assets/img/testappselect.png) | 前一张展示 TestAppButton 和切换到积木编辑器的按钮。后一张高亮 AI Companion，另列 Emulator | 已在模拟器成功运行 |
| [模板内置教程](https://templates.appinventor.mit.edu/trincoll/csp/tutorials/Unit1Welcome.html)的[修改积木动图](https://templates.appinventor.mit.edu/trincoll/csp/tutorials/images/setup/ChangeCode.gif) | 首帧是点击标志后设为浅黄色并显示 Hello。末帧改成紫色和 Hello World! | 修改后的程序已经在设备上得到同样的结果 |

四张学生页截图逐一比对了 [2023 年源稿](https://github.com/MobileCSP/MobileCSP/blob/baef9917ca568229900af904f4aaecb623c5a14b/_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L55-L84)、[2026 年源稿](https://github.com/MobileCSP/MobileCSP/blob/a2a17347b9619df8728594b17bb83af2a78a7d1e/_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L54-L83)指向的文件和 Runestone 在线图片。每张截图的三份文件各自逐字节相同。[原件清单](it.json)中 `images[].copies` 共用该图的字节数与 SHA-256。课文版本的文字比较见 [R803](../R803/mobile.md)。

## 对照同一版程序

[WelcomeApp 模板](https://templates.appinventor.mit.edu/trincoll/csp/tutorials/aias/WelcomeApp.asc)和其中的 `Screen1.bky` 均与 [R775 记录](../R775/mobile.json)的摘要相同。按每个事件的语句顺序，同时查看属性赋值和方法调用。

| 事件 | 按顺序核对的动作 |
| --- | --- |
| 启动 Screen1.Initialize | 设置说明文字，设置标志图片，调用 Player1.Start 请求播放 |
| 点击 ButtonLogo.Click | 把 Screen1.BackgroundColor 设为 `#ffff66`，调用 Notifier1.ShowAlert 显示 Hello |

**课堂追问**　同伴只交了一张点击后的截图。怎样区分启动时已有的画面与点击才引起的变化？

**参考判断**　先记程序版本和设备，再分别记启动、首次点击时的背景和提示。若连续两次都设为同一个颜色，第二次看不到颜色差别也可能执行了赋值。要验证声音，还需在可播放的环境下观察。[R782 课堂模拟](../R782/emulator.html)用于比较提示与声音。原登记迁移题中的振动是另给情境，不能从这个模板推出真机振感。

## 哪些页码可以引用

[教师源稿第 28 行](https://github.com/MobileCSP/teach-mobilecsp/blob/06513ae8314df9893691476c42ea0fb1885e4523/_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L28)中标作 IT Checklist 的链接实际打开[一份三页的设备经费建议](https://docs.google.com/document/d/1qu5lI732Pea6sZZkxBp6ZtPuw9iugOgwBSK8NuqGZzA/export?format=pdf#page=1)。印刷第 1 页、文件第 1 页另列清单入口，二级链接本次返回 HTTP 410。另一份[排障讲义](../R782/mobile.json)单独核对。两份教师资料都不能为学生任务补页。

本次查阅源码、截图和配套资料，未运行应用。学生原版仍按网页小节定位，未核到固定分页。
