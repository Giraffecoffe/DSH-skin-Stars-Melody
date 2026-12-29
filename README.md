# 星之鸣奏 · 杨玉环（Star's Melody）

> 英文名：**Star's Melody**（官方皮肤英文名）；中文名：星之鸣奏。只发布在 GitHub（npm、插件市场均不发布）。
> 发布仓库：<https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody>

> 为 DeepSeek Harness Web UI 打造的 **暗色沉浸式杨玉环「星之鸣奏」角色主题**。  
> 非官方同人主题，与腾讯 / 天美 / 王者荣耀没有隶属关系。

![星之鸣奏 · 杨玉环 — 真实新会话 hero（默认工作区；静态 CG 00:19.7 大眼睛）](docs/preview.svg)

![星之鸣奏 · 杨玉环 — 真实对话内容页（默认工作区；静态 CG 00:48.5 星核近景）](docs/preview-content.webp)

**发布地址：<https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody>。** 只发布在 GitHub（不发布 npm、不提交插件市场）。本版本（1.2.0）是 GitHub 发布版本；英文展示名 **Star's Melody**（官方皮肤英文名），技术包名 `dsh-skin-star-symphony`；美术授权已由项目所有者确认不存在问题。

## 这套主题做了什么

- **开场 Hero**：CG 00:19.7 的眼睛特写铺在上半屏并渐隐到深空；无框渐变标题、香槟金王者荣耀徽记圆章、工作区行与输入台位于眼睛下方。控制台位置由与 16:9 图宽度联动的流式上边距决定，不再用固定像素位移。
- **回到两个静态界面（1.2.0）**：移除 1.0.6–1.1.3 的全部视频动效（首页 3 秒开场与 5 秒呼吸循环、对话页的全部循环/发丝/眨眼/光晕尝试）；首页固定为 CG 00:19.7 大眼睛静帧，对话页固定为 CG 00:48.5 星核近景。标题、字号（18/15/16）、列宽、阅读模式与 `engines.dsh: ^0.4.0-rc.1` 兼容均与 1.0.5 相同。
- **活跃对话**：00:48.5 的星核近景，杨玉环在右侧；保留 DSH 原皮肤内容宽度与居中，默认不设聊天背板或模糊。
- **字号 1.0.4**：对话正文 18px、代码块 15px、终端 16px（主题作用域内覆盖 DSH 字号变量）；标题与表格按宿主字号梯度自动跟随。阅读／沉浸开关与 hero 工作区标签也各再加 1px。
- **兼容性 1.0.5**：仅把 `engines.dsh` 从 `^0.3.0-rc.5` 更新为 `^0.4.0-rc.1`，以适配 DSH 0.4.0-rc.1；主题代码、视觉、字号与布局和 1.0.4 完全相同。
- **沉浸／阅读模式**：输入台左侧工具行里有切换按钮（id `star-symphony-reading-toggle`）。默认沉浸保持无背板；阅读模式给对话加 `rgba(4,12,30,.60)` 轻玻璃与 14px 模糊，方便长回复、代码块、表格与 thinking。停用插件时会移除按钮、属性、样式与 token。
- **组件**：00:43.5 星核作为发送/停止键；01:17 金环作为输入台光晕；侧栏和用户气泡用 00:05 星云材质；选中项为金色书脊。
- **减少动态效果**：`prefers-reduced-motion: reduce` 下关闭全部动画/过渡，并取消品牌徽记与星核发送键的缩放、旋转。
- **始终暗色**：113 项主题 token 在亮/暗外观下一致；停用插件即恢复原界面。

## 安装

- **只发布在 GitHub**：不发布到 npm，也不提交插件市场 / dshmarket。
- **推荐（Git 源，可更新）**：在 DSH 的 **插件 → 添加插件** 填入 `https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody`，并固定到一个**完整 40 位 commit**（例如 `github:Giraffecoffe/DSH-skin-Star-s-Melody#<40位commit>` 或 `git+https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody.git#<40位commit>`，具体格式以 DSH 插件页实际支持为准）。DSH 的插件管理器对固定在完整 commit 的 Git 源提供更新通道；只写分支、标签或版本范围不是可更新形式。后续发布新 commit 后，在插件页更新到新 commit 即可。
- **手动（无自动更新）**：从 [Releases](https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody/releases) 下载 `dsh-skin-star-symphony-1.2.0.zip`（或 `.tgz`），解压后在 **插件 → 添加插件** 填入解压目录。以后更新需重新下载并替换。
- 本地发布包的技术包名：`dsh-skin-star-symphony`；入口：`cordis.patch.yml` + `client.js`。英文展示名为 **Star's Melody**（中文名星之鸣奏）。
- 自动化测试：在本目录运行 `node --test test/star-symphony.test.mjs`（只依赖 Node 内置模块；当前 Node 24.22.3）。

## 兼容性

- 当前构建与验证环境：**DSH 0.4.0-rc.1**（`engines.dsh: ^0.4.0-rc.1`）；1.0.2–1.0.4 的记录基于 DSH 0.3.0-rc.5。
- 样式依赖 DSH 的 `theme`、`slots` 以及若干 data 属性 / 编译类名；slot 与类名清单见 [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)。已在 0.4.0-rc.1 中重新启用并确认两个 slot 为 active；新版本仍可能改动这些内部名称，升级后需要重新验证。
- 已在真实 DSH 0.4.0-rc.1 窗口确认主题在活跃对话中生效（截图含当前会话内容，不随公开发布候选分发），并于 2026-12-29 在**默认工作区**新开会话制作两张展示图：`docs/preview.svg` 为 hero（静态 00:19.7 大眼睛、无视频），`docs/preview-content.webp` 为内容页（静态 00:48.5 星核近景 + 提问「你今天过得怎么样？」、真实回复与输入台）；均裁去侧栏/顶栏并遮去无关挂件，未出现其他工作区、文件路径或 dsh皮肤 工作区。阅读切换的实机点击等未验证范围详见 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。 **1.2.0 已移除全部视频动效**，`client.js` 与 1.0.5 逐字节一致（无 `<video>`/`.mp4`）；热重载后只读复核对话页为静态 00:48.5 星核近景，随包测试 7/7。

## 文件

- `client.js` — 主题运行时：113 项 token、作用域样式表、hero 品牌标与阅读模式开关。
- `index.js` — 空的 Host 入口；无网络请求、无模型调用。
- `artwork/` — WebP 素材原件；`icon.png`、`docs/preview.svg`；`NOTICE` 记录来源。
- `docs/DETAIL.zh.md` / `DETAIL.md` — 插件详情页图文。
- `test/star-symphony.test.mjs` — 随包 Node 测试（标识、token、清理、切换、包一致性、安全与 CSS 约束）。
- `locale/` — 中英文标题与描述。

## 素材与许可

- **代码与文档**：MIT，见 `LICENSE`；`docs/HISTORY.md` 保留开发记录。
- **美术素材**：来自用户提供的《王者荣耀》杨玉环「星之鸣奏」官方 CG / 壁纸；版权归原权利人，**不随 MIT 许可**。来源与使用声明见 `NOTICE`；项目所有者已确认美术授权不存在问题（2026-12-28）。发布地址：<https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody>。
- 官方视觉参考：[星之鸣奏-杨玉环](https://pvp.qq.com/coming/v2/skins/0131-xzmzyyh.shtml)、[皮肤爆料](https://pvp.qq.com/v/detail.shtml?G_Biz=18&tid=886837)。
