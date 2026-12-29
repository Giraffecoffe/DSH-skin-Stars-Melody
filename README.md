# 星之鸣奏 · 杨玉环（Star's Melody）

> 英文名：**Star's Melody**
> 发布仓库：<https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody>

![星之鸣奏 · 杨玉环 — 真实新会话 hero（默认工作区；静态 CG 00:19.7 大眼睛）](docs/preview.svg)

![星之鸣奏 · 杨玉环 — 真实对话内容页（默认工作区；静态 CG 00:48.5 星核近景）](docs/preview-content.webp)

## 这套主题做了什么

- **两个静态界面**：首页为 CG 00:19.7 大眼睛静帧，对话页为 CG 00:48.5 星核近景静帧，整体始终暗色。
- **主题组件**：无框渐变标题、香槟金王者荣耀徽记圆章、星核发送/停止键、金环输入台光晕、星云侧栏与用户气泡。
- **沉浸／阅读模式**：输入台左侧开关可切换；沉浸模式无背板，阅读模式增加轻玻璃与 14px 模糊。
- **字号**：对话正文 18px、代码块 15px、终端 16px；标题与表格随宿主字号梯度。
- **其他**：无网络请求、不调用模型、不改宿主设置；停用插件即恢复原界面。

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
- **美术素材**：基于《王者荣耀》杨玉环「星之鸣奏」官方 CG 与壁纸修改制作（裁切、缩放、压缩、调色、羽化、编码等）；版权归腾讯 / 天美 / 王者荣耀及原权利人所有，**不随 MIT 许可**。素材来源与使用限制见 `NOTICE`。
- 官方视觉参考：[星之鸣奏-杨玉环](https://pvp.qq.com/coming/v2/skins/0131-xzmzyyh.shtml)、[皮肤爆料](https://pvp.qq.com/v/detail.shtml?G_Biz=18&tid=886837)。

## 免责声明

- **非官方同人作品。** 本主题为非官方同人作品，与腾讯（Tencent）、天美工作室群（TiMi Studio Group）、《王者荣耀》（Honor of Kings）及其关联公司不存在任何隶属、合作、赞助、授权或其他关系；相关名称与标识仅用于说明主题内容与素材来源，不代表上述权利人的立场或意见。
- **素材来源与权利归属。** 本主题中的美术素材（包括角色图像、CG 画面、壁纸、徽记、图标及其裁切、缩放、压缩、调色、羽化、编码等修改版本）均基于《王者荣耀》官方 CG、壁纸及相关视觉素材修改制作。相关著作权、商标权及其他权利归腾讯、天美工作室群、《王者荣耀》及/或原权利人所有；本项目及维护者不主张对上述官方美术素材享有任何权利。
- **仅限个人自用与爱好分享。** 本项目是作者出于个人自用与个人爱好而制作、分享的非营利同人项目，不提供付费版本、付费安装或商业授权，仅供个人学习、自用及非商业的爱好者交流分享。
- **禁止商用与售卖。** 严禁将本主题的美术素材、预览图、截图、修改版本或包含上述内容的主题成品用于任何商业用途，包括但不限于出售、转售、付费下载、付费分发、收费安装、会员专享、商业广告、带货宣传、商业代装，或将其纳入收费产品或服务；亦不得以本项目名义冒充官方或暗示获得官方、原权利人或维护者的授权。
- **许可范围。** 源代码、文档与配置按 MIT 许可证提供（见 `LICENSE`）；该许可仅适用于相应代码、文档与配置，不适用于美术素材、角色形象或相关商标，也不构成对原权利人权利的许可、放弃或转让。任何将美术素材用于商业目的的行为，均须另行取得原权利人的合法授权。
- **权利通知。** 本免责声明不构成法律意见。如原权利人认为本项目的任何内容不妥或涉嫌侵权，请通过 [Issues](https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody/issues) 联系维护者；核实后，维护者将及时删除、替换相关素材或停止分发。
