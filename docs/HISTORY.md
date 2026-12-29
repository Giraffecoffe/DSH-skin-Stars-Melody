# 星之鸣奏 · 杨玉环（Star's Melody）

> 英文名：**Star's Melody**
> 发布仓库：<https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody>

![星之鸣奏 · 杨玉环 — 真实新会话 hero（默认工作区；静态 CG 00:19.7 大眼睛）](docs/preview.svg)

![星之鸣奏 · 杨玉环 — 真实对话内容页（默认工作区；静态 CG 00:48.5 星核近景）](docs/preview-content.webp)

## 0.3.x：从“海报背景”升级为成套界面

- **1.2.0（恢复最初的两个静态界面）**：用户反馈“恢复到最初的两个静态界面吧 动态看的太不自然了”。移除 1.0.6–1.1.3 的全部视频动效与相关素材：首页回到 **00:19.7 大眼睛静态静帧**（`artwork/cg-hero-eye-0019.webp`，无 3 秒开场、无 5 秒呼吸循环、无 hero 管理器或视频），对话页保持 **00:48.5 静态星核近景**（`artwork/cg-active-0048.webp`）。`client.js` 与测试恢复为 1.0.5 的对应版本（7 项测试）；`hero-eye-open.mp4`、`hero-eye-loop.mp4`、`hero-eye-closed.webp` 与 `active-star-core-loop.mp4` 已从本地/公开副本及 1.2.0 包中移除。标题、字号（18/15/16）、列宽、阅读模式、`engines.dsh: ^0.4.0-rc.1` 兼容与 1.0.5 的全部静态界面保持一致；1.0.6–1.1.3 的视频版本均未公开发布，旧包仅作历史保留。 上架预览拆成两张真实截图（均为默认工作区，已裁去侧栏/顶栏并遮去无关挂件）：`docs/preview.svg` 为真实新会话 hero（静态 00:19.7 大眼睛），`docs/preview-content.webp` 为真实对话内容页（静态 00:48.5 星核近景 + 问候/回复 + 输入台）。 英文展示名采用 **Star's Melody**（中文名仍为星之鸣奏；技术包名 `dsh-skin-star-symphony` 不变）；分发渠道为 GitHub 与 DSH 插件市场（dsh-market）：[Giraffecoffe/DSH-skin-Star-s-Melody](https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody)。

- **1.0.5（DSH 0.4.0-rc.1 兼容）**：DSH 升级后，旧的 `engines.dsh: ^0.3.0-rc.5` 不接受运行版本 `0.4.0-rc.1`，插件被拒绝加载。本次只把 `engines.dsh` 更新为 **`^0.4.0-rc.1`**（本地与公开包同步）、版本号升至 1.0.5；`client.js`、`index.js` 与 1.0.4 逐字节一致，视觉、素材、字号（正文 18 / 代码 15 / 终端 16px）、布局和交互均未改动。已核对 0.4.0 升级指南：`conversation-scroll-marks`（本主题不设置滚动标记属性）与 `transcript-width-variables`（本主题未使用那两条宽度变量）不适用于本主题；主题依赖的两个 slot、data 属性与 13 个编译类名在 0.4.0-rc.1 中仍存在。已在 0.4.0-rc.1 中重新启用，`list_plugins` 中 `include:ui-skin-star-symphony` 为 enabled / active，两个 slot 的占用者均为 active。

- **1.0.4（字号再上调）**：对话正文 16→**18px**，代码块 13→**15px**，终端 14→**16px**；标题、表格与行高继续随 DSH 的派生字号梯度自动增长。阅读／沉浸开关 13→14px、hero 工作区按钮 14→15px。其余视觉、素材与布局不变。

- **1.0.3（字号上调）**：对话正文 14→**16px**，代码块 11→**13px**，终端 13→**14px**；标题、表格以 DSH 原有字号梯度自动跟随，行高按同一 delta 增大。阅读／沉浸开关 12→13px、hero 工作区按钮 13→14px。其余视觉、hero/active 素材和布局不变。

- **1.0.2（标识 / 响应式 / 阅读模式 / 测试加固）**：
  - 公开发布副本的 package、cordis 行名、client 的 ModuleLoader ID 与 token SOURCE 统一为 `dsh-skin-star-symphony`；本地包仍为 `@local/dsh-skin-star-symphony`。
  - hero 移除固定 `translateY(160px)`，改为正常文档流中按 16:9 图宽度联动的 `padding-top: calc(39.4% + 4px)`；1280×720 / 1440×900 / 1920×1080 / 1024×768 夹具测量通过。
  - 输入台左侧工具行新增可操作的 **沉浸／阅读** 切换（`conversation.input.left`，id `star-symphony-reading-toggle`）。默认沉浸保持无背板；阅读模式给 active 对话加 0.60 轻玻璃 + 14px 模糊，保证长回复、代码块、表格与 thinking 可读；停用会清理按钮、属性、样式与 token。
  - `prefers-reduced-motion: reduce` 下关闭全部动画/过渡，并取消品牌徽记与星核发送键的缩放/旋转。
  - 随包 `node:test` 测试：`node --test test/star-symphony.test.mjs`。不再引用 /tmp 的 jsdom 测试作为通过依据。详见 `docs/ACCEPTANCE.md`。

- **1.0.1（按截图回退 active 舞台）**：按你的要求把活跃对话页回退到上一版 **00:48.5 星核近景**（hero 00:19.7 眼睛、无框排版、香槟金徽记、原列宽、无背板都保留）。00:35 星轨帧留作备选。

- **1.0.0（正式版 · 本地）**：用户确认的最终视觉：hero 00:19.7 眼睛特写 + 无框发光标题 + 香槟金王者荣耀徽记圆章；active 00:35 星轨全身舞台；无背板文字阴影。版本号升至 1.0.0。本包仍是 `@local/...` 的本地私有包，**尚未上架公共插件市场**；公开发布副本与发布材料后来已单独准备。

- **0.4.3（圆徽改金色）**：hero 的王者荣耀圆徽从白色改成**香槟金渐变**（左上 #FFF6D5 → #F2CE7A → #C28A38），保留深靛圆底与金边；仍是只取徽记、不带字标。

- **0.4.2（hero 品牌标换成王者荣耀圆徽）**：hero 标题左侧的小圆章原来是壁纸全身图缩到 40px，细节会糊；现在换成从 4K 帧 00:19.7 官方 logo 里只取 **徽记**（不含「HONOR OF KINGS」字标）做的深空金边圆章 `hero-mark-hok.webp`。字标在这个尺寸读不出来，所以只留图形徽记。`icon.png` 插件图标不变。

- **0.4.1（active 对话也换成你选的星轨全身帧）**：active 舞台换成 CG **00:35.0** 的星轨全身镜头（`artwork/cg-active-0035.webp`，裁掉左侧官方水印的 2140×1204 16:9）。相比 00:48.5 大脸近景，这张图把杨玉环的全身放在右侧、大片星轨留在左边和中间，正适合原宽度居中对话列；无背板/文字阴影设置不变。00:48.5 保留作备选。

- **0.4.0（hero 换成你选的眼睛帧）**：hero 背景换成 CG **00:19.7** 的睁眼特写（`artwork/cg-hero-eye-0019.webp`，2560×1440）。画面以原比例铺满上半屏，在约 3/4 处渐隐进深空；标题、工作区行和输入台整体从下移 36 增到 **160px**，落到眼睛下方，不再压住虹膜。无背板排版保持。

- **0.3.5（hero 排版重做）**：把 hero 的**标题玻璃铭牌**和**工作区玻璃条**都去掉——不再做两块宽窄不一、上下漂浮的胶囊；标题改为直接在 00:32.5 星海上发光的渐变字 + 暗影，工作区/模式行用纯文字 + 暗影，只留下方输入台。控制台下移 49→36px（无玻璃边后不用留那么多空）。

- **0.3.4（按你的“去掉框的背部”试装）**：active 对话的整块玻璃背板、金色描边和 `backdrop-filter` 全部去掉，00:48.5 的星海、脸和发丝不再被模糊/压暗；保留原皮肤内容宽度与居中占位，改用更深的暗色文字阴影维持阅读边缘。

- **0.3.3（按图1/图2再调）**：active 对话列恢复 DSH 原皮肤默认宽度与居中占位（删除 `--dsh-chat-content-width` 覆盖与左移）；对话玻璃从 0.42 降到 **0.30**、模糊 16→10px，并给对话区文字加暗色阴影，让杨玉环透出来仍可读。hero 的标题铭牌与工作区玻璃条拉出间距（margin-top 16px），整块控制台下移至 49px；不再互相叠住。

- **0.3.2（hero 换 CG 镜头）**：开场不再用海报壁纸，改为 CG **00:32.5「蓝色星海」** 的 2560×1440 帧；标题/工作区行/输入台整体下移 42px 避开脸部，工作区行加一块紧凑的深空玻璃条保证可读。
- **0.3.1（按你的截屏微调）**：active 背景重新裁成不含官方水印的 16:9 画面并把横向焦点移到最左，杨玉环右移、整张脸完整落在聊天列右侧；对话列收至 `min(620px, 58%)`；聊天玻璃不透明度从 0.64 降到 **0.42**，左侧暗幕也减轻（0.82→0.68 起），仍保留 `backdrop-filter`。整幅文字复算最低 **5.38:1**。

- **开场标题不再套玻璃框**：标题直接以香槟金→冰青的星光渐变落在 CG 上，配暗色光晕/阴影；hero 的鱼形标换成王者荣耀徽记圆章（通过 `conversation.hero.brand.mark` slot）。下面工作区行同为无背板排版，整组只与下方输入台形成两级结构。
- **活跃对话舞台**：进入已有对话后整屏切回上一版的 CG **00:48.5** 星核近景（2560×1440 原帧），杨玉环在右侧；对话列保持 DSH 原皮肤默认宽度与居中占位。**不再给对话区加背板/模糊**——人物和画面保持清晰，白字用多级暗色文字阴影维持阅读边缘。
- **发送/停止键 = CG 星核**：取自 **00:43.5** 的蓝白星核宝珠，圆形裁切 + 冰青/金环外光，不再是一颗平涂的圆按钮；所有 primary 按钮也换成香槟金星冠金渐变。
- **输入台**：深靛玻璃上叠 **01:17** 的同心金环（alpha 羽化）与金色星雾；聚焦时亮起星冠金内缘。加号键变成小轨道光井。
- **侧栏与用户气泡**：侧栏用 **00:05** 的深空星云做低对比纹理（选中行有金色书脊）；用户气泡改用星云细纹 + 冰青描边的“星纱信笺”，不再是平面蓝胶囊。
- **Hero 主体是 CG 00:19.7 眼睛特写**：开场使用你选定的 CG **00:19.7** 睁眼帧（`artwork/cg-hero-eye-0019.webp`，2560×1440）。16:9 画面以 100% 宽铺在上半屏，底部渐隐到 `#030919`；无框标题/工作区/输入台下移到眼睛之下。海报壁纸只保留作插件图标来源；旧「蓝色星海」`cg-hero-0032.webp` 留作备选。

## 设计

- **杨玉环是唯一主角**：开场/对话使用 CG 中杨玉环的单人镜头，插件图标来自《王者荣耀》官方壁纸的裁切修改，不采用其他歌姬、女仆或旧衍生元素。
- **暗色星夜，仅此一套**：113 个 token 的亮/暗值完全相同；无论 DSH 的系统外观是浅色还是暗色，页面都保持深靛蓝星夜，也不会改你的外观偏好。
- **浅色设置下也不漏光**：另外在主题作用域补全了 DSH 只在暗色模式定义的 127 个变量（DeepSeek 思考状态、JSON 树、悬浮卡片、file diff、Shiki 语法色、onboarding、thinking 渐变等），并把关键的 JSON / 状态色改成冰青、薰衣草、星冠金。
- **可读性与模式**：hero 标题用大字 + 多层暗色 drop-shadow，工作区行用暗色文字阴影；active 默认为沉浸模式（无背板 + 文字阴影），输入台左侧的「沉浸／阅读」按钮可切到阅读模式：`rgba(4,12,30,.60)` 轻玻璃 + 14px 模糊，模拟复算九类文本最低约 5.56:1（实机观感未验证）。hero 使用流式上方空间而非固定位移。
- **主机零改动**：通过 `ctx.theme.overrideTokens()`、一个作用域样式表和一个 hero 品牌标 slot 生效；未改 DSH 原生布局结构或设置，停用即还原。
- **图标**：`icon.png` 是从主角壁纸裁出的脸部/星冠头像；hero 品牌标改用 `artwork/hero-mark-hok.webp`（王者荣耀徽记圆章，只取图形、不带字标）；旧 `artwork/hero-mark.webp` 留作备选。
- **素材清单**见 [artwork](artwork/)：`cg-hero-eye-0019.webp`、`cg-hero-0032.webp`（备选）、`cg-active-0048.webp`、`cg-active-0035.webp`（备选）、`star-core.webp`、`gold-halo.webp`、`nebula-sidebar.webp`、`nebula-square.webp`、`hero-mark-hok.webp`、`hero-mark.webp`（备选）；`yuhuan-wallpaper.webp` 仅保留作头像来源与参考。

## 使用

本包名 `@local/dsh-skin-star-symphony`，当前 profile 已更新为 **1.2.0** 并启用。侧栏 **插件** 页搜索「星之鸣奏」可开关；切换立刻应用/移除。公开发布仓库是 GitHub **[Giraffecoffe/DSH-skin-Star-s-Melody](https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody)**（`release/dsh-skin-star-symphony` 为发布源目录；技术包名 `dsh-skin-star-symphony`，英文展示名 **Star's Melody**）。分发渠道：GitHub 与 DSH 插件市场（dsh-market）；不发布 npm。

- 不需要切到暗色外观也能看到星夜；它不跟随浅色/暗色两套 token。
- 需要恢复原界面时停用本插件即可；原「深海女仆工坊」仍安装但停用。
- 给其他 profile 安装：在 **插件 → 添加插件** 填入 `https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody`（并固定到完整 40 位 commit，Git 源更新方式），或从 [Releases](https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody/releases) 下载 `dsh-skin-star-symphony-1.2.0.zip` 解压后填目录（手动更新）；也可继续使用本目录绝对路径。

## 验证范围

目标环境：DSH `0.4.0-rc.1`，profile `desktop`（1.0.2–1.0.4 的记录在其发布时基于 DSH 0.3.0-rc.5）。

- **随包自动化测试**：`node --test test/star-symphony.test.mjs`（Node 24.22.3）全部通过；覆盖本地/公开标识、本地与公开 `engines.dsh` 均为 `^0.4.0-rc.1`、113 项 token 与亮暗一致、`apply()`/停用清理、hero slot 与 `conversation.input.left` 切换注册、阅读模式属性/标签/清理、当前 ZIP/TGZ 与源码逐文件一致、无远程请求与危险动态执行 API、响应式/reduced-motion 约束。完整命令与输出见 `docs/ACCEPTANCE.md`。
- **四尺寸夹具测量（历史记录）**：1.0.2 时按 DSH 0.3.0-rc.5 的 hero flex/宽度公式复刻（侧栏 280、顶栏 48），以 headless Chrome 测 1280×720、1440×900、1920×1080、1024×768，四处均无标题/工作区/输入台互相重叠或水平越界，均在眼睛下缘以下，且无纵向溢出。1.0.5 未改主题 CSS，本次没有重做夹具，也没有真实 0.4.0 窗口测量；已比对 0.4.0-rc.1 的 hero 布局规则（新增 `.workspaceMarks` 的 `display: contents` 包裹与 workspace 宽度约束，`.body` 增加宽度变量重置），主题依赖的 hero 响应式规则仍在。结果见 `docs/ACCEPTANCE.md`。**这是 headless 夹具测量，不是 DSH 窗口截图。**
- **真实 DSH 状态（0.4.0-rc.1，1.2.0）**：`Runtime.getVersion` 返回 `0.4.0-rc.1`；`plugin_manager` 重新启用后 `list_bundles` 显示 `@local/dsh-skin-star-symphony` 为 **1.2.0**、enabled 且没有 error；`conversation.hero.brand.mark` 与 `conversation.input.left`（`star-symphony-reading-toggle`，order 30）slot 占用者为 active（此前核对）。**1.2.0 恢复最初的两个静态界面**：`client.js` 与 1.0.5 逐字节一致，无 `<video>`、`.mp4`、`HERO_VIDEO`/`HERO_LOOP`、`setupHeroWake()` 或 active 循环管理器；首页为 00:19.7 静态大眼睛，对话页为 00:48.5 静态星核近景。随包测试 **7/7**；热重载后在真实窗口只读复核，对话页仍为静态 00:48.5 星核近景、无视频层。1.0.5 的真实窗口证据（`verification/dsh-0.4.0-rc.1-theme-1.0.5-active.webp`，含会话内容，不随包分发）仍然适用；**两张上架预览图已在真实窗口复核**（2026-12-29）：均取自在**默认工作区**中新开的会话（未使用 dsh皮肤 工作区；为内容页发送了「你今天过得怎么样？」并得到真实回复，未改设置）。`docs/preview.svg` 为默认工作区新会话 hero（静态 00:19.7 大眼睛、无视频）；`docs/preview-content.webp` 为默认工作区内容页（静态 00:48.5 星核近景 + 问候/回复 + 输入台）；均裁去侧栏/顶栏并遮去无关挂件，未出现其他工作区名或文件路径。原始/裁切证据见 `verification/listing-1.2.0-default-workspace/`，审阅图 `verification/listing-1.2.0-hero.png`（1280×720）与 `verification/listing-1.2.0-content.png`（1280×814）。阅读切换的实机点击未单独验证，切换逻辑由随包测试覆盖。
- **阅读模式可读性（模拟）**：在 00:48.5 原帧、999px 宽、九类正文/状态 token 下，0.60 轻背板 + 14px 模糊最低约 **5.56:1**；hero 默认与沉浸模式为无背板 + 文字阴影，不再按 4.5:1 宣称，以实机为准。
- **静态安全**：`client.js` / `index.js` 无远程 URL、`fetch`/XMLHttpRequest/WebSocket/sendBeacon、`eval`/`new Function`/`document.write`/`innerHTML`。
- **兼容性**：见下方“兼容性依赖”与 `docs/COMPATIBILITY.md`；已核对 0.4.0-rc.1 的两个 slot、data 属性与 13 个编译类名仍存在，DSH 后续升级仍可能变动。

## 兼容性依赖

- **稳定 data-* 选择器**：`[data-conversation-scroll]`、`[data-conversation-content]`、`[data-content-phase="hero"|"active"]`、`[data-chat-flow]`、`[data-step-process-content]`、`[data-composer-card]`、`[data-global-panel]`；插件自有 `data-dsh-star-symphony` / `data-dsh-star-symphony-reading` / `data-star-symphony-*`。
- **仍依赖的编译类名**（无法用 data-* 替代）：`_8tPydW_stack`、`_8tPydW_headline`、`_8tPydW_previewBadge`、`_8tPydW_fishHitbox`、`composerHero`、`heroWorkspaceRow`、`ktNy9a_bubble`、`kiGsTW_header`、`kB3qhq_root`、`kB3qhq_newSession`、`JoiKIa_selected`、`JZLxKW_add`、`_primary`。
- **slot**：`conversation.hero.brand.mark`、`conversation.input.left`。

以上 slot、data 属性与编译类名均已在 **DSH 0.4.0-rc.1** 中核对存在（1.0.5 核对；1.2.0 恢复为同一 client.js 代码）。

## 素材与许可

- **运行时角色美术**：基于《王者荣耀》杨玉环「星之鸣奏」官方 CG 与壁纸修改制作（裁切、缩放、压缩、调色、羽化、编码等）；`icon.png` 为壁纸局部，`artwork/hero-mark-hok.webp` 为 CG 中徽记的圆章修改（不含字标），`artwork/hero-mark.webp` 为旧头像标；`cg-hero-eye-0019.webp`、`cg-hero-0032.webp`、`cg-active-0035.webp`、`cg-active-0048.webp`、`star-core.webp`、`gold-halo.webp`、`nebula-sidebar.webp`、`nebula-square.webp` 为 CG 对应时间点的裁切/压缩/羽化版本。相关著作权、商标权及其他权利归腾讯 / 天美 / 王者荣耀及原权利人所有，不随 MIT 许可；禁止商业使用与售卖。
- **代码文档**：MIT，见 [LICENSE](LICENSE)。CG 素材明细、权利归属与使用限制见 [NOTICE](NOTICE)。
- 官方视觉参考：[星之鸣奏-杨玉环](https://pvp.qq.com/coming/v2/skins/0131-xzmzyyh.shtml)、[皮肤爆料](https://pvp.qq.com/v/detail.shtml?G_Biz=18&tid=886837)。

## 免责声明

- **非官方同人作品。** 本主题为非官方同人作品，与腾讯（Tencent）、天美工作室群（TiMi Studio Group）、《王者荣耀》（Honor of Kings）及其关联公司不存在任何隶属、合作、赞助、授权或其他关系；相关名称与标识仅用于说明主题内容与素材来源，不代表上述权利人的立场或意见。
- **素材来源与权利归属。** 本主题中的美术素材（包括角色图像、CG 画面、壁纸、徽记、图标及其裁切、缩放、压缩、调色、羽化、编码等修改版本）均基于《王者荣耀》官方 CG、壁纸及相关视觉素材修改制作。相关著作权、商标权及其他权利归腾讯、天美工作室群、《王者荣耀》及/或原权利人所有；本项目及维护者不主张对上述官方美术素材享有任何权利。
- **仅限个人自用与爱好分享。** 本项目是作者出于个人自用与个人爱好而制作、分享的非营利同人项目，不提供付费版本、付费安装或商业授权，仅供个人学习、自用及非商业的爱好者交流分享。
- **禁止商用与售卖。** 严禁将本主题的美术素材、预览图、截图、修改版本或包含上述内容的主题成品用于任何商业用途，包括但不限于出售、转售、付费下载、付费分发、收费安装、会员专享、商业广告、带货宣传、商业代装，或将其纳入收费产品或服务；亦不得以本项目名义冒充官方或暗示获得官方、原权利人或维护者的授权。
- **许可范围。** 源代码、文档与配置按 MIT 许可证提供（见 `LICENSE`）；该许可仅适用于相应代码、文档与配置，不适用于美术素材、角色形象或相关商标，也不构成对原权利人权利的许可、放弃或转让。任何将美术素材用于商业目的的行为，均须另行取得原权利人的合法授权。
- **权利通知。** 本免责声明不构成法律意见。如原权利人认为本项目的任何内容不妥或涉嫌侵权，请通过 [Issues](https://github.com/Giraffecoffe/DSH-skin-Star-s-Melody/issues) 联系维护者；核实后，维护者将及时删除、替换相关素材或停止分发。
