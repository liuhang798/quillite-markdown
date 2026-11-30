# 轻阅 Markdown · AI 开发入口

本文件面向修改这个仓库的代码助手，不是应用内 AI 服务的配置。开始修改前，先完整阅读[维护手册](docs/maintainer-guide.md)；其中的保存、权限、更新与安装安全规则同样适用。面向使用者的说明从 [README](README.md) 开始。

## 接手任务

1. 在要修改的目录运行 `git rev-parse --show-toplevel` 和 `git status --short --branch`。确认路径、分支及已有修改；不要拿另一份工作副本覆盖当前文件。
2. 以 [wails.json](wails.json) 的 `info.productVersion` 为当前源码版本，与 [app.go](internal/desktop/app.go) 中的 `appVersion` 核对。旧安装包和历史计划不是当前实现的依据。
3. 按下表定位源码和最近的回归测试。只改任务涉及的文件，保留未提交和未跟踪的用户工作。

| 任务 | 从哪里看 |
|---|---|
| 桌面启动、窗口与前后端连接 | [入口](main.go) → [窗口与平台配置](internal/desktop/run.go)；前端经[统一桥接](frontend/src/main.js)调用 `window.go.main.App`。接口变更要重新生成并核对 [Wails 绑定](frontend/wailsjs/go)。 |
| 文件打开、保存、恢复、导出和更新 | [桌面后端](internal/desktop)及同目录的 `*_test.go`；跨文件行为另见[契约测试](tests/contract)。 |
| 编辑器、预览与公式 | [前端源码](frontend/src)、[前端回归测试](frontend/tests)。切换文档后不能沿用旧的撤回历史；不要用过期保存结果覆盖新输入。 |
| **产品内**的 AI 请求 | [后端请求处理](internal/desktop/ai.go)、[内嵌图像隔离](internal/ai/imageguard)、[前端隐私提示](frontend/src/ai-privacy.js)。不要把文档、令牌或图片编码写入日志。 |
| 安装、更新和发布 | [发布指南](RELEASING.md)、[Windows 启动器](cmd/installer-launcher)与[风险清单](UNINSTALLER_RISK_MANIFEST.md)。不得在日常电脑上执行安装／升级／卸载生命周期测试。 |

## 验证与交付

- 从干净副本运行[基础检查](docs/testing.md)：在 `frontend` 安装锁定依赖、测试并构建，再回根目录运行 Go 测试、`go vet` 和发布安全检查。顺序不能颠倒：Go 入口需要嵌入 `frontend/dist`。
- 用户可见变化同步中英文 README、界面文案与更新日志。只改文档也要核对相对链接、示例路径和命令；不要因此改版本号。
- Windows 本地交付必须是 **NSIS 核心包 + 自定义启动器** 的完整安装程序。核对文件尾标记、大小、修改时间及 SHA-256。仅要求重新打包时，不推送、不打标签、不上传官网。
