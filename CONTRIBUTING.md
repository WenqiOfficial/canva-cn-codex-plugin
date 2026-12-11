# 参与维护

[返回首页](README.md) · [提交问题](https://github.com/WenqiOfficial/canva-cn-codex-plugin/issues/new/choose) · [同步记录](https://github.com/WenqiOfficial/canva-cn-codex-plugin/actions/workflows/sync-release.yml)

## 反馈与改进

遇到错误时，请说明使用的客户端、出错步骤和报错原文。公开提交前，请移除账号信息、私有设计链接、完整授权链接和令牌。建议新功能时，给出一句你希望对 Codex 说的话，以及希望得到的结果。

提交改动前先从 `main` 新建分支。一个拉取请求只解决一件事，说明改动前后的行为和已做的验证。纯文档改动不需要升级插件版本。

## 文件位置

| 想改什么 | 修改位置 |
| --- | --- |
| 首页与安装说明 | [README.md](README.md) |
| 适配技能的中文说明和步骤 | [adapters/skills.mjs](adapters/skills.mjs) |
| 多个技能共用的中国版操作规则 | [adapters/workflows.mjs](adapters/workflows.mjs) |
| 四个中国版增强技能 | [adapters/extensions.mjs](adapters/extensions.mjs) |
| 官方操作段落和中国版对应写法 | [adapters/overrides.json](adapters/overrides.json) |
| Git 源码快照和差异检查 | [scripts/upstream.mjs](scripts/upstream.mjs) |
| 完整输入定义 | [adapters/cn-schemas.json](adapters/cn-schemas.json) |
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
2. **保存源码**　读取正式标签对应提交的完整 Git 树。路径、模式和 blob ID 逐个记录在 [快照](upstream/snapshot.json) 中。文本以保留末尾换行的行数组保存，二进制以 Base64 保存，软链接只保存目标字符串。相同内容共用一个 blob。读取时核对 Git 对象哈希，不检出或运行上游脚本。
3. **生成技能**　按 Codex、Cursor、Claude、Antigravity 的顺序选择同名技能，当前为 4 个 Codex 和 11 个 Cursor。原始元数据保存在快照中，安装包使用中文触发说明。正文按完整段落精确替换，保留其它设计指南和示例。纸张和渠道尺寸表随包提供，国际版发布链接改为中国版交付说明。独立 CLI 技能和未启用草稿仅存档。四个中国版增强技能独立维护。
4. **检查变化**　比对文件清单、工具引用、授权与写操作、版本、参考资料、登录地址和中国版参数。安全的内容更新直接生成。遇到新增文件、工具、敏感操作或替换规则失效时，工作流停止发布，将完整候选快照放在审查分支的 `upstream/pending.json` 中并尝试创建草稿 PR。失败日志和比较链接在任务摘要里。
5. **发布**　上游 Release ID 或提交变化时自动递增中国版补丁号。打包前重复生成并检查差异。插件 ZIP 和官方原始源码 ZIP 各附 SHA-256。上游 Codex 版本与 ChatGPT 上传包版本分别记录。仅发布中国版更新时，单独发版本 PR，更新锁文件的 `version`、重新生成，再添加 `.github/releases/v版本号.md` 触发发布。

### 处理审查分支

1. 对照 [当前版本](upstream.lock.json) 的 revision、候选提交和生成日志，核实更新影响。不要直接合并待审快照。若仓库限制 Actions 创建 PR，维护者可通过任务摘要的比较链接创建，或配置仅有本仓库拉取请求读写权限的 `SYNC_PR_TOKEN`。
2. 调整对应的中文步骤、工具映射和精确替换。每个 `from` 必须匹配一段完整且唯一的原文。确认敏感变化后，将本次完整提交 SHA 加入 [已审查提交](adapters/reviewed-revisions.json)。该记录不会跳过许可、工具、参数和安装包校验。
3. 按上面的命令重新生成并核对。提交前移除待审文件，保留正式快照及锁文件。合并后手动运行同步任务或等待次日计划。若上游又有新发布，以新的候选差异为准。

## 核对中国版能力

当前快照来自 2026-12-11 经 OAuth 发现的 30 个工具。工具出现在列表中，并不保证每个账户都能调用。更新快照时，在本机已授权环境中复核参数、权限与实际响应，只保留必要的工具定义。仓库和 Actions 都不需要可画凭据。

修改登录流程时，同时确认新安装的授权跳转和已有授权的升级。中国版从 v1.0.2 起使用插件专属的本机回调路径，背景见 [Codex 的 MCP 授权说明](https://learn.chatgpt.com/docs/extend/mcp?surface=cli#oauth-client-registration)。
