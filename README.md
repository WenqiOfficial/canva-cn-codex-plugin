# 可画中国版

[下载最新版本](https://github.com/WenqiOfficial/canva-cn-codex-plugin/releases/latest) · [同步记录](https://github.com/WenqiOfficial/canva-cn-codex-plugin/actions/workflows/sync-release.yml) · [上游 Canva Skills](https://github.com/canva-sdks/canva-skills)

用可画中国版账号在 Codex 里做设计、改稿、检查品牌规范或批量填充模板。这款社区插件包含 **15 个技能**，只连接 `https://mcp.canva.cn/mcp`。

## 安装

在支持插件和 DCR 登录的 Codex CLI 中执行以下命令。若安装时已在浏览器完成授权，可跳过最后一行。

```sh
codex plugin marketplace add WenqiOfficial/canva-cn-codex-plugin
codex plugin add canva-cn@canva-cn-skills
codex mcp login canva-cn --oauth-client-registration dcr
```

从 v1.0.2 起，插件使用专属的本机回调路径，让兼容的 Codex 版本自动选择 DCR。授权页面应跳转到 `www.canva.cn`，授权完成后浏览器会返回本机。已有有效登录时无需重新授权。

如果看到 `Internal Server Error`，请关闭报错页面，执行上面的最后一行重新登录。若当前对话仍未出现可画工具，请新开一个对话。曾配置同名 `canva-cn` 测试服务时，请确认实际加载的是本插件。

也可以下载 Release 附件中的 `canva-cn-codex-plugin-v*.zip`，完整解压，保留以点开头的配置目录。进入解压后的 `canva-cn` 目录，把第一行换成 `codex plugin marketplace add .`，再执行后两行。可用同一版本的 `.sha256` 文件核对 ZIP。

通过 GitHub 安装后，可以刷新插件市场并安装新版本。

```sh
codex plugin marketplace upgrade canva-cn-skills
codex plugin add canva-cn@canva-cn-skills
```

## 可以这样用

- “把这份提纲做成 8 页演示文稿，先给我看候选方案。”
- “检查这个设计里的字体、颜色和 Logo，按页列出与品牌手册不一致的地方，先别修改。”
- “用这份 CSV 填充活动海报模板，先做第一行给我确认。”
- “把主海报做成小红书竖图和方图，保留原稿。”

## 技能清单

前四项来自上游 Codex 包。其余十一项取自 Cursor 包中可复用的同名流程，结合中国版工具重新编排。不包含依赖独立客户端的 Canva CLI 技能。

| 技能 | 用途 |
| --- | --- |
| [canva-apply-brand](plugins/canva-cn/skills/canva-apply-brand/SKILL.md) | 用已核实的字体、色值和原始标志改稿 |
| [canva-instagram-post](plugins/canva-cn/skills/canva-instagram-post/SKILL.md) | 单图、轮播和静态限时动态 |
| [canva-social-media-campaign](plugins/canva-cn/skills/canva-social-media-campaign/SKILL.md) | 多渠道静态活动素材和小红书系列图 |
| [canva-thumbnail-maker](plugins/canva-cn/skills/canva-thumbnail-maker/SKILL.md) | 用真实截图和关键帧设计视频封面 |
| [canva-agent-guide](plugins/canva-cn/skills/canva-agent-guide/SKILL.md) | 生成海报、PPT、小红书、简历，管理与导入导出设计 |
| [canva-autofill](plugins/canva-cn/skills/canva-autofill/SKILL.md) | 填充带字段的品牌模板或已有设计 |
| [canva-brand-check](plugins/canva-cn/skills/canva-brand-check/SKILL.md) | 只读核查品牌一致性 |
| [canva-bulk-create](plugins/canva-cn/skills/canva-bulk-create/SKILL.md) | 先确认样例，再按表格逐行创建 |
| [canva-create-flyer](plugins/canva-cn/skills/canva-create-flyer/SKILL.md) | 核对活动信息与纸张尺寸，制作传单 |
| [canva-design-feedback](plugins/canva-cn/skills/canva-design-feedback/SKILL.md) | 逐页评审，给出可执行的修改建议 |
| [canva-edit-design](plugins/canva-cn/skills/canva-edit-design/SKILL.md) | 事务内编辑，预览后保存或放弃 |
| [canva-implement-feedback](plugins/canva-cn/skills/canva-implement-feedback/SKILL.md) | 汇总评论、落实改稿并跟踪讨论 |
| [canva-product-ad](plugins/canva-cn/skills/canva-product-ad/SKILL.md) | 用真实商品素材及模板制作广告 |
| [canva-resize-for-social-media](plugins/canva-cn/skills/canva-resize-for-social-media/SKILL.md) | 一份原稿生成多种画布尺寸 |
| [canva-template-autofill-setup](plugins/canva-cn/skills/canva-template-autofill-setup/SKILL.md) | 在固定页面副本上标注文字和图片字段 |

## 中国版能力边界

- `generate-design` 支持 `poster`、`presentation`、`xiaohongshu`、`resume`。候选方案可能只有链接和缩略图，后续编辑有时需要用户打开并提供编辑链接。指定素材、品牌标志或精确尺寸时采用模板、编辑与改尺寸流程。
- 编辑在预览后明确批准才保存。每次合并或删页均单独确认。批量填充默认创建副本。发评论和回复会对协作者可见。
- 只能直接导入本来就公开的 HTTPS 素材。私有文件请先在可画中上传。没有视频生成、自动抠图、品牌套件写入或社交平台一键发布能力。
- 参数速查表来自 2026-12-11 通过 OAuth 发现的 30 个工具，记录顶层参数名、生成类型及编辑操作。实际参数、账户权限和额度由在线服务决定。登录由本机 Codex 管理，仓库与 Actions 不需要可画账号或授权令牌。

## 自动同步与发布

[工作流](.github/workflows/sync-release.yml) 每天北京时间 **08:17** 计划运行，也可在 GitHub Actions 的默认分支手动运行。它查询 [上游最新正式 Release](https://github.com/canva-sdks/canva-skills/releases/latest)，跳过草稿和预发布。上游会重建同名的 `chatgpt-zip` 标签，因此用 **Release ID 和标签对应的提交 SHA** 共同判断更新。一天内若连续覆盖多次，只能同步检查时仍可见的最新版本。

1. 只读取官方发布标签对应的 Git 文件，不执行上游脚本，不下载或重新分发 ChatGPT 上传包。
2. 按 [技能映射](adapters/skills.mjs) 提取指定的检查清单、设计步骤和尺寸表，叠加[中国版调用流程](adapters/workflows.mjs)。每个技能保留中文步骤和部分英文原文。上游非选定章节的变化记录在来源哈希里，不会直接覆盖本地流程。
3. 按[工具快照](adapters/cn-tools.json)生成每个技能的参数速查表，检查技能清单、选段、工具、内部引用和服务地址。遇到未知技能、关键章节更名或不支持的调用时中止，保留上一个可用版本。可画工具定义需由维护者在已授权环境中复核更新。
4. 通过后更新 [来源锁定文件](upstream.lock.json) 和安装目录，推送到本仓库的 `main`，自动发布 ZIP 及 SHA-256。中国版从 `v1.0.0` 起独立编号，每个新的上游正式发布递增补丁号。已发布的版本不会重复发布；如果推送后发布中断，下次检查会继续尝试。

GitHub 的定时任务可能排队。公开仓库长期没有活动时，GitHub 可能停用计划任务，可在 Actions 页重新启用。详见 [GitHub 定时工作流说明](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)。

## 本地维护

完整源码仓库需要 Git 和 Node.js 24 或更高版本。生成器只依赖 Node.js 标准库。在仓库根目录执行以下命令。

```sh
mkdir -p .cache
curl -fsSL https://api.github.com/repos/canva-sdks/canva-skills/releases/latest -o .cache/release.json
node scripts/sync.mjs .cache/release.json
node scripts/sync.mjs .cache/release.json --check
```

已检出对应发布标签的官方仓库时，可以把其路径作为第二个参数。修改 `adapters/` 后重新生成，勿直接修改 `plugins/` 中的生成结果。发布 ZIP 仅含可安装插件和许可、文档、来源记录，维护脚本请从 GitHub 源码仓库获取。

## 许可

本项目根据 [Apache License 2.0](LICENSE) 复用并修改 Canva Skills 的部分内容，见 [NOTICE](NOTICE)。Canva 和可画的商标归各自权利人所有。
