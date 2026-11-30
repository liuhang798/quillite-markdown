# 仓库结构 / Repository layout

从仓库根目录运行 `wails dev`、`wails build` 和 `go test ./...`。根目录是 Wails 工程入口，不是业务代码目录。

| 路径 / Path | 职责 / Responsibility |
| --- | --- |
| [main.go](../main.go)、[wails.json](../wails.json) | Desktop entry point、前端资源嵌入，以及稳定的 `window.go.main.App` 桥接入口。 |
| [internal/desktop](../internal/desktop/) | Desktop application service：文档会话、文件访问、Wails 操作和平台生命周期。 |
| [internal/ai/imageguard](../internal/ai/imageguard/) | 处理 AI 请求中的内嵌图片占位和还原上限，不访问用户配置或网络。 |
| [internal/exportimage](../internal/exportimage/) | 导出时的远程图片请求策略。 |
| [internal/platform/trash](../internal/platform/trash/) | 各系统的回收站实现；授权仍在桌面服务层检查。 |
| [frontend/src](../frontend/src/)、[frontend/tests](../frontend/tests/) | WebView 界面与前端测试；[frontend/wailsjs](../frontend/wailsjs/) 是生成绑定。 |
| [tests/contract](../tests/contract/) | 跨文件契约测试：检查编辑器、安装脚本与项目资源之间的约定。Go 业务单测与所在包放在一起。 |
| [build](../build/)、[cmd/installer-launcher](../cmd/installer-launcher/)、[packaging](../packaging/) | Wails 原生资源、Windows 安装器和平台打包输入；[PicGo](../packaging/picgo/) 包含锁文件及运行脚本。 |
| [scripts](../scripts/)、[.github/workflows](../.github/workflows/) | 构建、验证、发布自动化。仓库根目录的 Git 快捷脚本保留原入口。 |
| [reference](reference/)、[audits](audits/)、[设计验收](qa/)、[marketing](marketing/) | 内置示例、验证记录和宣传资料；[screenshots](../screenshots/) 保留 README 的公开图片路径。 |

### 桌面代码导航

在 `internal/desktop/` 按文件名前缀查找：

- `app.go`、`run.go`、`startup_window*`：应用状态、Wails 生命周期和启动窗口。
- `document_*`、`bundle_*`、`textpack*`、`textbundle_*`：打开、保存、冲突检测、文档包。
- `library_*`、`workspace_tools*`、`history*`、`recovery*`：文档库、搜索与恢复。
- `export_*`、`image_upload*`、`local_video*`、`ai*`：导出、媒体和 AI 服务。
- `update*`、`uninstaller_*`、`mac_*`、`windows_document_*`：更新、安全校验和系统集成。

新增业务行为时，与已有领域放在一起；可以不依赖 Wails 或桌面会话的逻辑，优先放进职责明确的 `internal/` 子包。不要为了分类把 Go 私有方法与它的接收者拆到不同包。平台专用文件继续使用 Go 的 OS 后缀和 build tags。

**Build notes:** The Go module and Wails configuration stay at the root. Build the frontend before running Go tests on a fresh checkout. Regenerate bindings with `wails generate module` when changing the Go API; see [testing notes](testing.md) and the [release guide](../RELEASING.md).
