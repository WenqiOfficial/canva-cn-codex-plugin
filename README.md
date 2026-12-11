<p align="center">
  <img src="plugins/canva-cn/assets/logo.png" width="80" height="80" alt="Canva 可画">
</p>

<h1 align="center">可画中国版</h1>

<p align="center">
  在 Codex 里用中文做海报、PPT、小红书和简历，也能用旧稿重新排版、画插图和批量填充模板。<br>
  <sub>社区维护的 Codex 插件 · 使用 canva.cn 账号登录</sub>
</p>

<p align="center">
  <a href="https://github.com/WenqiOfficial/canva-cn-codex-plugin/releases/latest"><img alt="最新版本" src="https://img.shields.io/github/v/release/WenqiOfficial/canva-cn-codex-plugin?style=flat&amp;label=release&amp;color=6956E8"></a>
  <a href="#技能一览"><img alt="19 个 Codex 技能" src="https://img.shields.io/badge/Codex-19%20skills-008F99?style=flat"></a>
  <a href="https://github.com/WenqiOfficial/canva-cn-codex-plugin/actions/workflows/sync-release.yml"><img alt="上游同步状态" src="https://img.shields.io/github/actions/workflow/status/WenqiOfficial/canva-cn-codex-plugin/sync-release.yml?branch=main&amp;label=sync&amp;style=flat"></a>
</p>

<p align="center">
  <a href="#安装"><strong>安装</strong></a>　·　<a href="#试一试">试一试</a>　·　<a href="#常见问题">常见问题</a>　·　<a href="https://github.com/WenqiOfficial/canva-cn-codex-plugin/issues/new/choose">反馈</a>
</p>

## 安装

任选一种方式安装，再用可画中国版账号授权。

### 从插件市场安装

在 Codex 的插件页面选择 **添加插件市场**，把下面的 GitHub 仓库名粘贴到 **来源**。

```text
WenqiOfficial/canva-cn-codex-plugin
```

点击 **添加**，再找到 **可画中国版**，点击 **安装**。

### 让 AI 帮你安装

把这句话发给能操作本机终端的 AI 助手。

```text
请在 Codex 添加这个 GitHub 插件市场，
安装「可画中国版」并引导我登录。
WenqiOfficial/canva-cn-codex-plugin
```

<details>
<summary>使用命令行或下载 ZIP 安装</summary>

**Codex CLI**

```sh
codex plugin marketplace add WenqiOfficial/canva-cn-codex-plugin
codex plugin add canva-cn@canva-cn-skills
```

**ZIP 安装**

从 [最新版本](https://github.com/WenqiOfficial/canva-cn-codex-plugin/releases/latest) 下载 `canva-cn-codex-plugin-v*.zip`，完整解压并保留隐藏目录。在包含 `.agents` 和 `plugins` 的 `canva-cn` 目录中执行以下命令。

```sh
codex plugin marketplace add .
codex plugin add canva-cn@canva-cn-skills
```

如果没有弹出登录页面且尚未授权，执行以下命令。

```sh
codex mcp login canva-cn --oauth-client-registration dcr
```

</details>

## 试一试

新开一个 Codex 对话，复制下面这句话。第一张海报不需要准备模板或素材。

```text
用可画中国版做一张「旧书交换会」海报。
周六下午两点，梧桐书店。
用暖黄色背景和手绘书本，主标题写
“带一本书，换一个故事”。先给我看候选稿。
```

| 想做什么 | 可以这样说 |
| --- | --- |
| 把大纲变成 PPT | 用可画把这份大纲做成 6 页演示文稿，每页只讲一个观点，保留所有数字。 |
| 适配小红书 | 把这张海报做成 1080 × 1440 的小红书竖图，检查标题有没有被裁掉，保留原稿。 |
| 审稿和修改 | 先列出这份设计里最难读的三处，再改第二页。给我看预览，等我确认再保存。 |
| 批量做邀请函 | 用这份表格填充邀请函模板。先用第一行做样例，我确认后再处理其余行。 |

### 不打开浏览器，用旧稿做新海报

已有可编辑设计时，可以让可画直接复制母版、重排文字和图形。把下面的稿名换成你自己的。

```text
用「旧书交换会」做母版，保留原稿，全程不打开浏览器。
复制后改成「蓝桉萤火夜读会」海报，尺寸 1080 × 1440。
用可编辑的矢量图形画蓝桉叶和萤火虫，清除旧活动信息。
先校对并给我看预览，等我确认保存后导出 PNG 和 PDF。
```

## 技能一览

直接说出你想做的事即可。点击技能名称可以查看具体步骤。

| 任务 | 包含的技能 |
| --- | --- |
| 中国版增强 | [母版重排](plugins/canva-cn/skills/canva-cn-native-design/SKILL.md) · [矢量插画](plugins/canva-cn/skills/canva-cn-vector-illustration/SKILL.md) · [母版管理](plugins/canva-cn/skills/canva-cn-template-manager/SKILL.md) · [内容校对](plugins/canva-cn/skills/canva-cn-content-check/SKILL.md) |
| 创建与导出 | [通用设计与文件管理](plugins/canva-cn/skills/canva-agent-guide/SKILL.md) · [宣传单](plugins/canva-cn/skills/canva-create-flyer/SKILL.md) · [商品广告](plugins/canva-cn/skills/canva-product-ad/SKILL.md) |
| 社交媒体 | [系列活动](plugins/canva-cn/skills/canva-social-media-campaign/SKILL.md) · [Instagram 图文](plugins/canva-cn/skills/canva-instagram-post/SKILL.md) · [视频封面](plugins/canva-cn/skills/canva-thumbnail-maker/SKILL.md) · [多尺寸适配](plugins/canva-cn/skills/canva-resize-for-social-media/SKILL.md) |
| 审阅与改稿 | [设计点评](plugins/canva-cn/skills/canva-design-feedback/SKILL.md) · [编辑设计](plugins/canva-cn/skills/canva-edit-design/SKILL.md) · [按评论修改](plugins/canva-cn/skills/canva-implement-feedback/SKILL.md) |
| 品牌规范 | [检查品牌一致性](plugins/canva-cn/skills/canva-brand-check/SKILL.md) · [应用品牌样式](plugins/canva-cn/skills/canva-apply-brand/SKILL.md) |
| 模板与数据 | [设置填充字段](plugins/canva-cn/skills/canva-template-autofill-setup/SKILL.md) · [填充模板](plugins/canva-cn/skills/canva-autofill/SKILL.md) · [批量创建](plugins/canva-cn/skills/canva-bulk-create/SKILL.md) |

## 常见问题

<details>
<summary>没有看到“添加插件市场”，或安装后找不到插件</summary>

可以改用[命令行或 ZIP 安装](#安装)。已添加市场后，还需要在市场中安装并启用 **可画中国版**。完成授权后新开一个对话。如果曾经手动配置过同名的 `canva-cn` 服务，请确认当前使用的是本插件。

</details>

<details>
<summary>登录时出现 Internal Server Error</summary>

关闭旧的报错页面，在本机终端执行下面的命令，再到新打开的可画中国版页面完成授权。

```sh
codex mcp login canva-cn --oauth-client-registration dcr
```

从 v1.0.2 起，插件使用专属的本机回调路径，让兼容的 Codex 版本自动选择 DCR。已经能正常使用时，无需重复登录。

</details>

<details>
<summary>为什么生成后还需要我提供编辑链接？</summary>

AI 生成时，可画可能只返回候选链接和缩略图。插件会先检查有没有可读取的设计 ID。仍然没有时，若想继续编辑那张候选稿，需要在可画里打开它并提供编辑链接。

已有可编辑母版时，可以直接用纯 MCP 完成复制、排版、预览、保存和导出，无需打开网页。首次账号授权仍需登录。

</details>

<details>
<summary>能直接使用本地照片吗？会覆盖我的原稿吗？</summary>

请先把本地或私有素材上传到可画，再提供含该素材的设计链接。插件只能直接导入已公开的 HTTPS 素材。做商品广告时请提供真实商品图和可编辑模板。

编辑有预览，确认后才保存。改尺寸会创建副本，批量填充默认生成新设计。合并或删页需要单独确认。评论和回复对协作者可见。

</details>

<details>
<summary>如何更新？</summary>

通过 GitHub 添加市场的用户，可以在终端执行以下命令刷新市场并更新插件。

```sh
codex plugin marketplace upgrade canva-cn-skills
codex plugin add canva-cn@canva-cn-skills
```

通过 ZIP 安装的用户，请下载[新版安装包](https://github.com/WenqiOfficial/canva-cn-codex-plugin/releases/latest)，解压到原来的本地市场目录，再执行第二行命令。

</details>

<details>
<summary>能生成视频、抠图或直接发布吗？</summary>

暂不支持生成视频、自动抠图、写入品牌套件或一键发布到社交平台。可以用已有图片制作视频封面。插件只连接 `https://mcp.canva.cn/mcp`，具体可用功能和额度取决于可画账户。

</details>

## 官方更新怎么同步

每天北京时间 **08:17** 检查 [Canva Skills 正式发布](https://github.com/canva-sdks/canva-skills/releases/latest)。仓库保存该提交的完整源码，插件加载 15 个官方适配技能和 4 个中国版增强技能。官方设计指南保留可复用的英文原文，中国版操作步骤和差异说明使用中文。

兼容更新通过检查后自动发布。新增工具、授权和保存流程等敏感变化会转入审查，现有版本保持可用。每个版本分别提供插件安装包和官方源码包，安装只需下载名称以 `canva-cn-codex-plugin-` 开头的 ZIP。

[查看同步记录](https://github.com/WenqiOfficial/canva-cn-codex-plugin/actions/workflows/sync-release.yml) · [查看本版来源与变更](upstream.lock.json)

## 反馈与贡献

[报告问题](https://github.com/WenqiOfficial/canva-cn-codex-plugin/issues/new?template=bug.yml) · [建议新功能](https://github.com/WenqiOfficial/canva-cn-codex-plugin/issues/new?template=idea.yml) · [参与维护](https://github.com/WenqiOfficial/canva-cn-codex-plugin/blob/main/CONTRIBUTING.md)

本项目基于 [Canva Skills](https://github.com/canva-sdks/canva-skills) 适配，独立维护中国版增强功能。采用 [Apache 2.0](LICENSE) 许可，详见 [NOTICE](NOTICE)。Canva 和可画商标归各自权利人所有。
