# Cursor 工作区

从 Release 下载 `canva-cn-cursor-v*.zip`，解压后用 Cursor 打开包含 `.cursor` 的目录。在设置中连接 `canva-cn`，按提示完成可画中国版授权。

复用既有项目时，把 `.cursor/skills/` 中的技能目录复制到对应位置，将 `.cursor/mcp.json` 里的服务条目合并到项目配置。保留原有服务和技能。

仓库内的 `.cursor/skills` 是 Git 符号链接。Windows 未启用符号链接时使用发布包，其中已展开真实目录。
