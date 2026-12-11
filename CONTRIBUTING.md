# 参与维护

[返回首页](README.md) · [提交问题](https://github.com/WenqiOfficial/canva-cn-codex-plugin/issues/new/choose) · [同步记录](https://github.com/WenqiOfficial/canva-cn-codex-plugin/actions/workflows/sync-release.yml)

## 反馈与改进

遇到错误时，请说明使用的客户端、出错步骤和报错原文。公开提交前，请移除账号信息、私有设计链接、完整授权链接和令牌。建议新功能时，给出一句你希望对 Codex 说的话，以及希望得到的结果。

提交改动前先从 `main` 新建分支。一个拉取请求只解决一件事，说明改动前后的行为和已做的验证。纯文档改动不需要升级插件版本。

## 文件位置

| 想改什么 | 修改位置 |
| --- | --- |
| 首页与安装说明 | [README.md](README.md) |
| 上游选段、技能触发描述和执行步骤 | [adapters/skills.mjs](adapters/skills.mjs) |
| 多个技能共用的中国版操作规则 | [adapters/workflows.mjs](adapters/workflows.mjs) |
| 工具名称和顶层参数 | [adapters/cn-tools.json](adapters/cn-tools.json) |
| 插件名称、图标、登录配置和生成检查 | [scripts/sync.mjs](scripts/sync.mjs) |
| 同步计划、打包和发布 | [sync-release.yml](.github/workflows/sync-release.yml) |

`plugins/` 和 `.agents/plugins/marketplace.json` 由生成器管理。修改对应的源文件后重新生成，避免下次同步丢失改动。

## 本地生成

维护插件需要 Git 和 Node.js 24 或更高版本。生成器只使用 Node.js 标准库。以下命令在源码仓库根目录执行，示例使用 Bash。

```sh
mkdir -p .cache
curl -fsSL https://api.github.com/repos/canva-sdks/canva-skills/releases/latest -o .cache/release.json
node scripts/sync.mjs .cache/release.json
node scripts/sync.mjs .cache/release.json --check
git diff --check
```

如果本地已有包含对应发布标签的上游仓库，可以把仓库路径作为第二个参数，例如 `node scripts/sync.mjs .cache/release.json ../canva-skills --check`。`--check` 只对比生成结果，不会改写插件。可安装的 Release ZIP 不包含维护脚本。

## 同步与发布

[GitHub Actions](.github/workflows/sync-release.yml) 每天计划于北京时间 **08:17** 检查[上游最新正式发布](https://github.com/canva-sdks/canva-skills/releases/latest)，也支持从默认分支手动运行。GitHub 可能延迟调度，长期无活动的公开仓库也可能需要[重新启用计划任务](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)。

1. **识别发布**　上游会重建 `chatgpt-zip` 标签，所以同时核对 Release ID 和标签指向的提交。一天内若覆盖多次，只能同步检查时仍可见的最新正式版。
2. **提取内容**　生成器读取指定提交中的文件，不运行上游脚本。四个技能取自 Codex 包，其余十一个取自 Cursor 包。只选用已核对的段落、尺寸表和官方图标，不引入依赖独立客户端的 Canva CLI 技能。
3. **应用规则**　保留中文步骤和选定的英文原文，生成每个技能的参数速查表。遇到新增技能、关键段落变化或不支持的工具时，先检查失败日志和上游差异，再调整规则。原始文件和选段的哈希保存在 [upstream.lock.json](upstream.lock.json)。
4. **发布版本**　新的上游正式版会使中国版补丁号递增。若单独发布中国版修复，先更新 `upstream.lock.json` 的 `version` 再生成。检查通过后，工作流推送生成结果，并发布 ZIP 与 SHA-256 文件。已发布的版本不会重复发布。

## 核对中国版能力

当前快照来自 2026-12-11 经 OAuth 发现的 30 个工具。工具出现在列表中，并不保证每个账户都能调用。更新快照时，在本机已授权环境中复核参数、权限与实际响应，只保留必要的工具定义。仓库和 Actions 都不需要可画凭据。

修改登录流程时，同时确认新安装的授权跳转和已有授权的升级。中国版从 v1.0.2 起使用插件专属的本机回调路径，背景见 [Codex 的 MCP 授权说明](https://learn.chatgpt.com/docs/extend/mcp?surface=cli#oauth-client-registration)。
