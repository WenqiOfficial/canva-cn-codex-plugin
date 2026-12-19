# 通用 Agent Skills 安装

1. 将 `skills/` 下需要的技能目录放入客户端的技能目录。每个目录中的 `SKILL.md` 和 `references/` 必须一起保留。建议一次导入全部 19 个技能，以便在技能间转交任务。
2. 在客户端中添加名为 `canva-cn` 的远程 MCP 服务，地址为 `https://mcp.canva.cn/mcp`。选择 Streamable HTTP，使用可画中国版账号完成 OAuth。支持 Agent Plugins 格式的客户端可参考包内 `mcp.json`，合并已有设置时保留其他服务。
3. 刷新技能后试用“仅查看我最近的可画设计，列出三份标题，不创建或修改”。

能读取技能文件的客户端还需要支持远程 MCP 和 OAuth 才能执行设计操作。没有这些能力时只能使用指南和检查表。请勿把个人令牌写入项目。
