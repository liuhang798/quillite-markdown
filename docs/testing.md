# 测试说明 / Testing notes

本文整理当前回归入口；脚本覆盖特定场景，不代表所有 Markdown 语法、操作系统或输入法组合均已完整验收。

These are focused regression entry points, not a claim of exhaustive coverage of every syntax, operating system or IME combination.

## 基础检查 / Core checks

生产错误回归：在 frontend 内运行 `node tests/browser-production-errors.mjs`。使用普通合成文档和模拟解析异常，覆盖读取预处理、完整原文回退、编辑目录、继续打开下一篇，以及剪贴板图片读取过程中切换文档不写旧附件。`tests/error-recovery.test.mjs` 验证读取权限丢失、恢复与冲突保护；`tests/expected-ai-quota.test.mjs` 区分 AI 限流和应保留的服务故障。

该浏览器用例还会延迟一次后台读取，实际编辑并点击保存，再返回旧快照，验证正文和撤回历史保留；模拟整篇目录解析失败后继续编辑并恢复目录。运行 `go test ./internal/desktop -run TestDocumentReadBridgeErrorUsesNativeCause` 验证文件名含错误关键字时仍按原生错误分类。

Issue #23：`go test ./internal/desktop -run TestIndexedTextPackRoundTrip -count=1 -v` 验证首次打开、加图保存、重开与恢复，核对附件、正文及第三方元数据。设置环境变量 `QUILLITE_LARGE_BUNDLE_TEST=1` 切换至约 170 MiB 的 226 图样例，检查各阶段累计分配（测试临时目录需约 1 GiB 空间）。前端运行 `node tests/browser-bundle-images.mjs`，分别设置 `BUNDLE_BROWSER=chromium` 和 `webkit`，检查 DPR=2 下的包内主图、读取中授权、跨屏重复图片和导出。

同一条反馈的图片授权与离线保存回归：在上述两种浏览器中检查单击加载、重新打开已授权文档、同名文档隔离、「管理图片权限」的全局选项和撤销单张替换。运行 `go test ./internal/desktop -run TestOffline -count=1 -v`，使用模拟图片服务核对单张暂存后保存、三种来源的部分成功另存、重复引用、原包元数据、拒绝覆盖及中途取消。失败图片不能破坏正文，也不能把输出报告为完全离线。

上述 Go 回归也覆盖 HTTP 200 但图片截断、GIF/WebP 后续帧、解码限额，以及 TextPack/TextBundle 选择目标前或下载中的同正文保存。修改正文或外部只修改包内附件时，仍须报告冲突且不生成目标。浏览器回归通过实际按键检查：确认时 Esc 只返回导出面板，下载中连按 Esc 只请求一次取消。

Go 1.26.11、Node.js 22、Wails 2.13。从仓库根目录运行 / Run from the repository root:

```bash
cd frontend
npm ci
npm run build
npm test
cd ..
go test ./...
go vet ./...
node scripts/test-release-safety.mjs
```

先构建前端，确保 Go 嵌入的 `frontend/dist` 存在。安全回归中的 Go 可执行文件可由 `GO_EXECUTABLE` 指定。

Build the frontend before Go tests so embedded assets exist. `GO_EXECUTABLE` can select the Go binary used by the release safety gate.

## 浏览器回归 / Browser regressions

对照阅读（[#26](https://github.com/liuhang798/quillite-markdown/issues/26)）：在 `frontend` 运行 `node tests/browser-comparison-reader.mjs`。阅读页「更多」应在宽窄窗口都可用；只展开菜单、取消选择、选中当前文档，均不得读取第二份正文或创建对照内容。选择不同文件后才读取一次；切换主文档后返回的旧选择作废。右栏继续只读。独立双窗口编辑仍是单独需求，不在本次实现内。

对照阅读的长文档用例直接滚动右栏：先验证末尾代码块尚未高亮，滚动后再验证关键字实际高亮。Windows 的 Playwright WebKit 对 Shadow DOM 内代码元素调用自动滚动时曾返回成功，但右栏仍停在顶部。Chromium 和 WebKit 均应运行完整用例；本机 WebKit 不能代替 macOS 真机验收。

正文排版与段落对齐：在 `frontend` 运行 `node tests/browser-body-typography.mjs`，实测即时编辑、预览、导出正文、跨段撤销和清除，以及明暗主题下的设置预览、取消、保存和恢复默认。`tests/paragraph-layout.test.mjs` 覆盖结构边界；Go 回归 `TestExportParagraphAlignmentIsPresentationIndependent` 和 `TestBuildDOCXParagraphAlignment` 检查 HTML、PDF 打印输入与 Word 段落属性。

测试使用隔离浏览器上下文与合成文档，不应连接真实用户文件或已登录的日常浏览器。需要 Playwright 模块与 Chromium；默认从模块路径查找 Playwright，可用 `PLAYWRIGHT_MODULE` 指定绝对路径，并用 `BROWSER_EXECUTABLE` 指定浏览器。

Use isolated contexts and synthetic documents, not real user files or a daily signed-in browser. Install Playwright and Chromium, or select them through `PLAYWRIGHT_MODULE` and `BROWSER_EXECUTABLE`.

从 `frontend` 运行下表脚本，例如 / From `frontend`, for example:

```bash
node tests/browser-mode-preview-link.mjs
```

截图输出可通过 `AUDIT_OUTPUT` 指定一个已创建的独立目录；部分脚本要求该变量。不要把测试输出提交到 Git。Windows 本地临时验证目录统一放在 `D:\工作\CodexTemp` 的项目／用途／日期子目录下。

Set `AUDIT_OUTPUT` to an existing isolated output directory for screenshots; some suites require it. Do not commit generated output. Local Windows temporary runs use project/purpose/date subdirectories under `D:\工作\CodexTemp`.

| 脚本 / Script | 覆盖 / Coverage |
|---|---|
| [browser-reading-suite.mjs](../frontend/tests/browser-reading-suite.mjs) | 表格和跨段标注、私人笔记、搜索片段与草稿、跨文档续读、前进后退 / Reading notes, excerpts, unsaved results and navigation. Run `node tests/browser-reading-suite.mjs` from `frontend`; set `READER_BROWSER=webkit` to repeat in WebKit. |
| [browser-reading-annotations.mjs](../frontend/tests/browser-reading-annotations.mjs) | 跨段与嵌套列表选色、单段换色和删除、重开恢复、整批保存或拒绝、导出不含标注 / Cross-block and nested list selections, individual edits, persistence, atomic saves and private exports. Set `ANNOTATION_BROWSER=webkit` to run with WebKit. |
| [browser-mode-preview-link.mjs](../frontend/tests/browser-mode-preview-link.mjs) | 模式自动开关、独立预览控制、明暗主题、左右布局、选区、撤回与重新进入编辑 / Mode defaults, manual overrides, themes, orientations, selection, undo and reentry |
| [browser-presentation-switch.mjs](../frontend/tests/browser-presentation-switch.mjs) | 模式切换器、键盘操作及布局 / Segmented switch, keyboard and layout |
| [browser-editor-only.mjs](../frontend/tests/browser-editor-only.mjs) | 全宽编辑、隐藏预览暂停刷新、恢复最新内容 / Full-width editing, suspended preview and fresh restoration |
| [browser-preview-line-sync.mjs](../frontend/tests/browser-preview-line-sync.mjs) | 普通换行、预览定位和不同宽度 / Line breaks, preview positioning and widths |
| [browser-image-heading.mjs](../frontend/tests/browser-image-heading.mjs) | 图片后的标题格式及撤回 / Headings after images and undo |
| [browser-image-table-boundary.mjs](../frontend/tests/browser-image-table-boundary.mjs) | 表格前后插图、单元格图片与历史 / Image/table boundaries, cell images and history |
| [browser-formula-roundtrip.mjs](../frontend/tests/browser-formula-roundtrip.mjs) | 公式模板插入、源码往返、取消及历史隔离 / Template insertion, source round trips, cancellation and history isolation |
| [browser-formula-structures.mjs](../frontend/tests/browser-formula-structures.mjs) | 13 个结构工具与 4 个矩阵操作；`AUDIT_FORMULA_MODE=inline/block/numbered` / Structure tools, matrix actions and output modes |
| [browser-chart-series-paste.mjs](../frontend/tests/browser-chart-series-paste.mjs) | CSV／TSV、数据行与系列编辑；`AUDIT_THEME=dark`、`AUDIT_CONTRAST=strict` / Data paste, rows, series and contrast |
| [browser-chart-source-roundtrip.mjs](../frontend/tests/browser-chart-source-roundtrip.mjs) | ECharts 模板及复杂配置往返、非法 JSON、取消和撤回 / ECharts source retention, invalid JSON, cancellation and undo |
| [browser-mermaid-roundtrip.mjs](../frontend/tests/browser-mermaid-roundtrip.mjs) | 22 种模板、源码往返及可视化模板编辑；`AUDIT_THEME=dark` / Mermaid templates and visual edits |
| [browser-diagram-feedback.mjs](../frontend/tests/browser-diagram-feedback.mjs) | 过期校验提示清理与主题；`AUDIT_STRICT=1`、`AUDIT_THEME=dark` / Validation feedback cleanup and theme checks |

测试需要可见分栏时，应显式恢复预览：点击“即时渲染”现在会自动关闭分栏，不能继续假设切换模式不改变预览可见性。

Tests requiring a visible split must explicitly restore it after clicking Live editing. Mode actions now change preview visibility; manual overrides remain independent.

## 发布与安装安全 / Release and installation safety

- Windows 成品必须完成 NSIS 构建和自定义启动器封装，并校验文件大小、SHA-256 与 `QUILLITE_PAYLOAD`。完整命令见 [发布指南](../RELEASING.md)。
- `scripts/test-windows-install-lifecycle.ps1` 仅允许 GitHub 托管的一次性 Windows runner，禁止在用户电脑或自托管 runner 上解除保护运行。
- 源码测试通过不等于安装生命周期已验证；实际安装、升级、卸载失败时不得跳过后发布。
- Windows deliverables require both NSIS and launcher wrapping, with size, SHA-256 and payload-marker checks. See the [release guide](../RELEASING.md).
- Installer lifecycle tests require disposable GitHub-hosted Windows runners. Never disable the guard on a personal or self-hosted machine.
- Source tests do not replace real installation/upgrade/uninstallation checks; lifecycle failures must block publication.

## 文档变更 / Documentation changes

仅修改说明时，核对中英文对应关系、模式行为、版本与模板数量、Markdown 渲染及相对链接。保留既有更新日志与发布标签，不因文档编辑而重打安装包。

For documentation-only changes, check language parity, behavior, versions/template counts, Markdown rendering and relative links. Preserve release notes and tags; do not rebuild installers solely for documentation edits.
