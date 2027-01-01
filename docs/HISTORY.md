# 星之鸣奏 · 杨玉环（Star's Melody）

一套给 DeepSeek Harness（DSH）使用的暗色主题。画面取自杨玉环「星之鸣奏」CG，整体以深蓝和金色为主，首页与对话页各有一张静态背景。

![首页预览](docs/preview-hero.webp)
![对话页预览](docs/preview-content.webp)

## 主题特点

- 从 CG 中截取两帧静态画面，分别作为首页和对话页背景。
- 标题、侧栏、用户气泡和输入框都换成星夜风格。
- 输入框左侧可以切换「沉浸」和「阅读」模式。
- 对话正文为 18px，代码为 15px，终端为 16px。
- 停用插件后即可恢复原界面。

## 安装

在 DSH 插件市场搜索「星之鸣奏」，也可以从 [GitHub 仓库](https://github.com/Giraffecoffe/DSH-skin-Stars-Melody)安装。

技术包名是 `dsh-skin-star-symphony`，英文展示名是 **Star's Melody**。

## 兼容性

已按 DSH `0.4.0-rc.1` 验证，`engines.dsh` 为 `^0.4.0-rc.1`。

## 测试

```sh
node --test test/star-symphony.test.mjs
```

## 许可与素材

代码、文档和配置使用 MIT 许可证。美术素材基于《王者荣耀》官方 CG 与壁纸修改制作，相关权利归原权利人所有，不包含在 MIT 许可中。

本项目是非官方同人作品，仅供个人使用和非商业分享。详细说明见 [NOTICE](NOTICE)。
