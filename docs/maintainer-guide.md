# 轻阅 Markdown 维护手册

从 [AI 开发入口](../AGENTS.md) 进入。本手册保存产品约束、数据流和平台安全规则；文中的代码路径以仓库根目录为基准。测试命令见[测试说明](testing.md)，安装包构建与对外发布见[发布指南](../RELEASING.md)。

## 1. 项目概览

- 项目名称：轻阅 Markdown / Quillite Markdown
- 仓库：`https://github.com/liuhang798/quillite-markdown`
- 当前工作副本版本：读取仓库根目录 `wails.json` 中的 `info.productVersion`，不要从旧安装包名称推断。
- 开源协议：MIT
- 产品定位：极度轻量、美观、跨平台的 Markdown 阅读与编辑工具
- 支持平台：Windows x64、macOS Universal、Linux x64
- Windows 安装包：约 13 MB
- UI 语言：简体中文、繁體中文、English、日本語、한국어、Español、Français、Deutsch、Português (Brasil)、Italiano 和 Русский。界面语言与 AI 译文目标、拼写词典无关；新增外语语言包按需从应用内加载。

核心产品体验是“阅读优先、编辑顺手”：普通状态显示沉浸式阅读页面；编辑器默认使用“即时渲染”，也可切换“源码”。显式点击“即时渲染”关闭分栏预览，点击“源码”恢复上次分栏方向；“恢复预览”和预览关闭按钮独立控制显示，不改变编辑模式，后续输入与退出再进入编辑保留手动选择。分栏可通过预览标题栏或“更多 → 编辑布局”交换左右位置；三种布局偏好保存在 localStorage 的 `editorLayout` 中。`Ctrl/⌘ + E` 切换完整预览与编辑，不是源码模式切换；仅编辑时禁止实时预览调度/光标同步渲染，取消待处理图表并释放实例，恢复分栏与显式导出必须使用最新编辑内容。

## 2. 技术栈

| 层级 | 技术 | 主要职责 |
|---|---|---|
| 桌面框架 | Wails 2.13 | Go 与 WebView 前端绑定、窗口、文件拖放、平台集成 |
| 后端 | Go 1.26.11 | 文件读写、最近记录、草稿、图片读取、系统操作、更新检查 |
| 前端 | 原生 HTML、CSS、JavaScript | 页面结构、交互、状态管理、多语言界面 |
| 构建 | Vite 7 | 前端打包，输出到 `frontend/dist` |
| 编辑器 | CodeMirror 6 | Markdown 编辑、语法高亮、学科公式、流程图可视化画布与 22 类 Mermaid 图表生成器、撤回历史、快捷键 |
| Markdown | marked | Markdown 转 HTML |
| 科学公式 | KaTeX + mhchem | 本地渲染 LaTeX 行内/块级公式、化学式与公式编号 |
| 安全清理 | DOMPurify | 清理渲染后的 HTML |
| 代码高亮 | highlight.js | Markdown 代码块高亮 |
| Windows 安装 | NSIS | 分步安装、快捷方式、文件关联、覆盖升级 |
| CI/CD | GitHub Actions | Windows、macOS、Linux 构建及 GitHub Release 发布 |

项目没有 React、Vue、Electron、数据库或远程业务服务。不要为了小功能引入大型前端框架。

## 3. 运行时架构

```text
用户操作
  ↓
frontend/index.html + frontend/src/renderer.js
  ↓ window.quilliteMarkdown
frontend/src/main.js（统一桥接层）
  ↓ Wails 生成绑定
main.App → internal/desktop（Go 后端）
  ↓
本地文件系统、Windows/macOS/Linux 系统能力、轻阅 Markdown 官网服务
```

`main.go` 使用 `//go:embed all:frontend/dist` 将前端产物嵌入最终可执行文件。正常构建必须先生成 `frontend/dist`；常规 `wails build` 会按 `wails.json` 自动执行前端安装和构建步骤。

## 4. 目录与文件职责

完整导航见 [仓库结构](repository-layout.md)。前端调用入口仍为 `window.go.main.App`，不要把业务方法加到只负责嵌入资源和绑定的根入口。

| 路径 | 职责 |
|---|---|
| `main.go` | Wails 应用入口、前端资源嵌入和稳定的 JS 桥接命名空间 |
| `internal/desktop/run.go` | 窗口尺寸、单实例、拖放、macOS 菜单和平台窗口配置 |
| `internal/desktop/app.go` | 文档、文件夹、偏好设置、最近阅读、临时草稿、本地图片和系统集成 |
| `internal/desktop/export_docx.go` | 将前端安全渲染后的文档转换为标准 DOCX（OOXML），处理文字样式、列表、表格、代码、链接和图片 |
| `internal/desktop/export_html.go` | 将安全渲染后的文档导出为独立 HTML，保留主题、公式、代码和图片，并过滤可执行内容 |
| `internal/desktop/export_center.go` | 保存导出预设、检测本机 Pandoc、执行扩展格式转换及保存 PNG/JPEG 长图 |
| `internal/desktop/export_pdf.go` | 使用本机 Edge／Chrome／Chromium 无头打印生成带标题书签的 PDF，并在引擎间自动容错 |
| `internal/desktop/updates.go` | 官网版本库更新检查、版本比较、一句话摘要及跨版本更新记录、暂停提醒 |
| `internal/desktop/app_test.go` | 后端单元测试、版本一致性和关键业务规则回归测试 |
| `frontend/index.html` | 标题栏、侧栏、阅读页、分栏编辑器、菜单及弹窗结构 |
| `frontend/src/main.js` | Wails 后端桥接、浏览器预览降级、平台检测 |
| `frontend/src/renderer.js` | 前端状态、编辑器、Markdown 渲染、文件列表和全部交互 |
| `frontend/src/math-rendering.js` | Typora/Pandoc 风格公式分隔符解析、KaTeX/mhchem 安全渲染 |
| `frontend/src/styles.css` | 主题、布局、响应式、macOS/Windows 差异和打印样式 |
| `frontend/wailsjs/` | Wails 自动生成绑定；Go 公开方法变化后需要重新生成 |
| `build/` | 应用图标、Windows 资源及 NSIS 安装器配置 |
| `build/windows/installer/project.nsi` | 自定义 Windows 安装、升级清理、快捷方式和卸载逻辑 |
| `build/windows/installer/wails_tools.nsh` | Wails 生成文件，通常不要手工修改 |
| `packaging/linux/` | DEB、AppImage、桌面文件和 MIME 配置 |
| `.github/workflows/release.yml` | 三平台构建、产物命名、Release 更新与发布说明提取 |
| `README.md` | GitHub 默认显示的简体中文项目主页 |
| `README.en.md` | English 项目主页 |
| `README.zh-CN.md` | 旧中文版链接的兼容入口，指向默认中文主页 |
| `CHANGELOG.md` | 中英文版本升级日志，也是应用更新弹窗和 Release notes 的来源 |
| `RELEASING.md` | 版本发布操作指南 |
| `push-to-github.bat` | Windows 双击自动拉取、提交并推送源码（仅 GitHub） |

`frontend/dist`、`frontend/node_modules`、`build/bin` 是生成目录，已被 `.gitignore` 排除，不应提交。

## 5. 主要功能

### 阅读

- 不得仅因文档字符数或 Base64 图片体积强制切换只读、分页源码或禁止编辑/打印/导出。大文档保留完整内容和原有能力，通过无标记解析快路径、公式有界前缀检查、视口外布局/高亮延迟和图片延迟解码减轻负担。显式目录跳转、全文搜索、打印/导出须恢复所需完整布局和图片加载；不得截断或改写源文件。
- Markdown 渲染、代码高亮、表格、引用、列表和图片。
- 自动生成右侧本页目录，支持标题搜索、层级／平铺切换、折叠记忆和准确章节定位；目录字号和默认宽度按显示器物理短边适配。
- 正文独立一行的 `[TOC]` 在阅读页与编辑预览中生成动态可点击目录，并随标题变化刷新。
- 当前章节跟随、阅读进度、阅读时长和字数估算。
- 阅读滚动只调度一个待处理动画帧；目录在渲染时缓存标题和链接，每帧以二分及少量实时位置读取定位，不能恢复为全标题测量／全目录 class 重写。不要永久缓存高度：图片、字体与宽度会变。完整目录保留折叠章节，但定位列表须排除关闭 details 的非 summary 内容及 hidden 祖先；toggle 时重建结构过滤，关闭文档释放缓存。
- 文档内搜索、打印、定位文件、回到顶部。
- 明暗主题和阅读字号缩放。

### 编辑

- CodeMirror 即时渲染／源码编辑，可选左右分栏预览或全宽仅编辑。
- Markdown 语法颜色高亮。
- `Ctrl/Cmd + B` 加粗、`Ctrl/Cmd + I` 斜体、`Ctrl/Cmd + K` 链接。
- 标题、引用、有序列表、无序列表、任务列表；可视化表格设计器支持编辑单元格、增删／拖动行列、列对齐和持久列宽，并可原位编辑已有 GFM 表格。
- 从网页或 Word 粘贴富文本时自动将剪贴板 HTML 转换为 Markdown，保留常见结构并过滤危险地址；编辑器选区右键支持复制为 Markdown 或纯文本。
- 离线英文拼写检查提供错词波浪线、美式／英式词典、右键候选纠错、本文忽略和持久个人词典；代码、URL、公式等非正文区域不参与检查，文档内容不离开本机。
- 行内代码、代码块、表格行列选择、图片选择。
- 图片选择、拖拽和粘贴默认复制到文档旁的 `assets`；可选直接登录 PicGo Cloud 在线上传，或通过本机 PicGo 服务兼容其他图床，失败均自动回退本地相对路径。
- “学科公式”工具（按基础数学、代数与函数、几何、微积分、线性代数、概率统计、物理、基础化学和化学反应分类 95 种模板；名称和分类随界面语言切换，可按译名、英文或 LaTeX 关键词搜索；界面标签不参与生成公式。支持参数填写、行内/块级/编号输出、实时预览和弹窗内教程入口）、LaTeX 行内/块级公式、mhchem 化学公式和 `\tag{…}` 公式编号。
- 工具栏撤回和 `Ctrl/Cmd + Z`。
- 编辑时每 10 秒自动保存。
- `Ctrl/Cmd + S` 保存、`Ctrl/Cmd + Shift + S` 另存为。

### 文档管理

- 打开单个 Markdown 或文本文件。
- 新建 Markdown 文档后立即进入编辑。
- 打开文件夹并使用资源浏览器集中查看文档。
- 左下角和软件首页均提供“图表范例”“公式范例”“格式范例”三份内置参考文档；内容由当前 41 类图表与 95 种学科公式注册表自动生成，打开后不写入最近阅读。首页还展示完整快捷键指南，阅读页“关闭预览”可返回首页且不删除最近阅读记录。
- 打开文档后立即进入最近阅读，支持多条持久置顶、拖动排序和删除单条记录。
- 单实例：再次打开 `.md` 文件时交给已有窗口处理。
- 支持拖放文件和系统文件关联。
- 最近阅读、收藏和资源浏览器共用两行文档项：名称去后缀仅供显示，第二行固定类型标签加可省略路径。不得改写真实 name/path 或影响选择、置顶、收藏和打开行为；完整名称与路径通过悬停可见。
- 长文件列表按视口挂载；Shift 连选和置顶排序使用完整逻辑列表，不能从残缺 DOM 推断完整顺序。正文搜索只扫描一次，按当前请求分批显示路径命中，不发送正文；切换标签不得接收旧批次，最终回执为准。

### 导出

- 导出和打印入口保留在阅读页操作区及窄窗口的文档操作菜单；“更多”菜单不再重复提供这两个入口，仍保留文档工具。导出打开统一界面，不得重新加入分散的 Word／HTML／PDF 快捷按钮。
- 统一导出界面原生提供 DOCX、带样式 HTML、无样式 HTML、带标题书签 PDF 与 PNG/JPEG 长图。
- PDF 优先依次调用本机 Edge、Chrome 或 Chromium 无头打印并启用文档大纲；全部引擎不可用时前端回退系统打印，软件不捆绑浏览器。
- 页眉页脚支持 `{title}`、`{date}`、`{page}`；PDF 为重复页眉页脚，其他格式放在文档首尾。
- 导出预设保存在偏好中，最多 24 条；包含格式、页眉页脚、图片清晰度和 Pandoc 参数。
- EPUB、RTF、ODT、LaTeX、MediaWiki 与自定义格式依赖用户本机 Pandoc；软件只检测或选择可执行文件，不捆绑 Pandoc。
- Pandoc 参数通过 `exec.CommandContext` 直接传递且不经过 shell，禁止参数覆盖保存窗口确定的输出路径。

### 平台与发布

- Windows：自绘标题栏、NSIS 安装、桌面快捷方式、Markdown 文件关联。
- 新增 TextPack 关联和主动默认应用登记使用应用专属 ProgID、内嵌 EXE 图标和 HKCU “打开方式”候选；不得修改 UserChoice 或抢占已有 HKCU/HKLM 默认。便携版仅在用户主动打开默认应用设置时登记候选，启动时不自动登记；新增卸载清理仅操作仍精确指向本安装路径的本应用登记，保留其他应用与后来重新登记的路径。原有 Markdown 关联宏的兼容迁移须独立核验，不随 TextPack 修复盲目改写通用文件类。
- macOS：原生左侧窗口控制按钮、系统菜单和 Command 快捷键。
- Linux：DEB 与 AppImage。
- 启动时检查轻阅 Markdown 官网版本库。
- 自动检查仅显示主工作区顶部提示条，不抢焦点、不自动打开更新弹框；点击“更新”或手动检查才显示完整更新说明和原更新流程。
- 关闭提示条后全局暂停自动提醒 7 天，期间发布更新版本也不重现；更新弹框不再提供“稍后提醒”或 30 天暂停，关闭弹框不暂停提醒。手动检查不受限制。
- 更新弹框可用时提供“一键更新”和“打开下载链接”，说明应用内自动下载并安装，无需手动下载安装包；必须手动安装时不显示一键更新和相关提示，保留平台与安全指引。

## 6. Go 数据模型

### `Document`

- `path`：文档绝对路径。
- `name`：文件名。
- `directory`：所在目录。
- `content`：UTF-8 文本内容。
- `modifiedAt`：RFC3339Nano 修改时间。
- `size`：字节数。
- `replacedPath`：新建草稿另存成功后被替换的旧路径，供前端清理列表。
- 原包文档额外含 `bundleKind`、`bundleSessionId`、`bundleTextPath`、`resourcePath`、`packageDirectory`、`bundleConflict`。`path` 始终原包，`directory`／`resourcePath` 是受控持久工作区；界面显示 `packageDirectory`。不得把工作区 Markdown 当成普通文件直接保存，不能以新磁盘修订隐式授权旧恢复内容。
- 格式转换的保存回执可含 `exportWarnings`，前端展示资源提示但不得将其当作完全离线证明。`FolderResult.document` 可选：普通“打开文件夹”选中 TextBundle 时返回原包文档，前端直接打开而不是进入资源浏览器。

### `Preferences`

偏好文件位于 `os.UserConfigDir()/轻阅 Markdown/preferences.json`，主要字段：

- `recentFiles`：按“置顶区 + 普通最近区”保存的最终显示顺序；置顶项不计入普通区最多 100 条的限制。
- `pinnedRecentFiles`：置顶文档的有序路径，是 `recentFiles` 的子集；新置顶项默认位于置顶区首位。
- `favoriteFiles`：用户主动收藏的文档路径；独立于最近阅读，原文件失效时仍保留记录。
- `draftFiles`：自动创建但尚未完成“另存为”替换的草稿路径。
- `lastFile`：最近一个文档。
- `language`：`system`、`zh-CN`、`zh-TW`、`en`、`ja`、`ko`、`es`、`fr`、`de`、`pt-BR`、`it` 或 `ru`。系统语言不受支持时回退英文；显式偏好优先，不把系统匹配出来的语言写回为手动选择。
- `fontFamily`：软件字体预设，支持 `system`、`sans`、`serif`、`rounded`、`songti`、`kaiti`；缺失或非法值回退为 `system`。
- `bodyTypography`：保存兼容旧版的中文/英文字体对和公式字号，默认 `follow` / `follow` / `standard`；前端映射为 11 种正文风格，旧自定义搭配原样保留。Unicode 本地字体别名隔离中英字形，两侧共用 `--body-font-family`；公式只缩放，不能替换 KaTeX 字体。非模态浮动面板用 CSS 在实际文档临时预览，保存成功才更新偏好；关闭/Escape/保存失败恢复已保存显示，不修改正文、撤回历史或唤醒隐藏预览。
- `lastUpdateCheck`：上次更新检查时间。
- `suppressUpdateUntil`：暂停自动更新提醒的截止时间。
- `usageAnalytics`：是否允许软件异常时自动回传已清理的错误日志；不控制每日活跃统计。
- `imageUploadMode`：`local`、`embedded`、`picgo-cloud`、`picgo` 或 `picgo-cli`；分别表示本地 `assets`、内嵌 Base64、PicGo Cloud API 直连、本机 PicGo Server 和按需 PicGo CLI，默认继续使用本地 `assets`。
- `lastSaveDirectory`：上次用户选定的保存目录，仅用于选择器默认位置，不能授予删除或覆盖权限。
- `picGoServerUrl`：PicGo 本地 HTTP 服务地址，仅允许 localhost／回环 IP；可选服务密钥独立保存在用户配置目录，不进入偏好 JSON。
- `picGoCliPath`：可选 PicGo CLI 可执行文件绝对路径，空值自动检测；`imageUploadMode=picgo-cli` 独立于 Server 模式。`TestPicGoCLI` 仅检查版本，`UploadImageToPicGoCLI` 按需运行 `upload` 并复用用户 CLI 配置。Windows npm shim 通过 Node 直接执行，不使用 shell；只上传已验证图片的私有临时副本，HTTPS 结果严格校验，失败保留 assets 且不自动重试。
- `picGoCliConfigPath`：可选 CLI 配置绝对路径，空值使用 `~/.picgo/config.json`；只保存路径，不把凭证读入前端。`LoginPicGoCLI` 经确认调用官方 CLI 浏览器登录，配置写入独立 profile、不覆盖默认配置；`TestPicGoCLIUpload` 只上传内置测试 PNG，必须确认且不得自动重试。CLI 设置保存必须验证最近 10 分钟内该执行文件与配置的成功测试指纹；版本检测和登录均不能代替上传验证。取消弹窗或异步过期结果不能启用配置；成功上传仍保留 assets，不自动迁移既有图片。
- `picGoCliAllowHttp`：缺省为 false，仅针对 CLI 返回的图片地址。用户明确确认未加密风险后可开启；上传测试指纹同时绑定该选项，修改后必须重新验证再保存。合法 HTTP 地址被默认策略拒绝时返回 `PICGO_CLI_HTTP_NOT_ALLOWED`，不声称上传未发生、不自动重试、不改写为 HTTPS；Cloud/Server 安全规则不变。
- `picGoCliDraft`：独立的 CLI 配置草稿，只含 CLI 路径、配置路径和 HTTP 选项。`SavePicGoCLIDraft` 仅本地保存草稿，不执行 CLI、不上传、不覆盖已启用配置；允许留空和暂时不存在的绝对路径。`GetImageUploadSettings.cliDraft` 用于恢复表单，不可用于上传。前端“保存配置草稿”与“保存并启用”独立；只有后者通过现有测试指纹校验后才更新实际配置并清除草稿。更改 HTTP 的重新验证要求针对启用，不限制草稿保存。
- `PreparePicGoCLI(true, operationID)` 仅由用户确认后触发，从 `nodejs.org` 获取固定版本与 SHA-256 的便携 Node，从 `registry.npmjs.org` 按内嵌 lockfile 安装 PicGo；这是用户明确授权的可选第三方组件下载例外，不改变应用更新/官网域名规则。组件位于配置目录下独立随机目录，使用私有 Node，不改系统 PATH/global npm，也不执行 npm lifecycle scripts。准备只在隔离配置中验证版本，不上传图片、不修改用户 PicGo 配置或自动启用上传。只清理本次刚创建且未暴露的私有临时目录；成功组件保留。升级依赖必须重新审核 lockfile、校验值并运行隔离官方下载回归。
- `exportSettings`：本机 Pandoc 路径与最多 24 条导出预设；旧偏好缺失时使用空设置。
- `picGoManagedCliPath`：一键准备成功后独立记住组件位置，不修改 `picGoCliPath`、图床配置或上传模式。空 CLI 路径优先识别有效的已准备组件；旧版遗留组件仅在应用配置目录的 components 下进行有界、非递归、拒绝链接的布局检查，不执行扫描到的文件。显式 CLI 路径不被替换；检测版本、登录、测试上传及保存必须使用一致的路径解析。
- `picGoCliLoginConfigPath`：独立记录登录配置用于关闭后恢复，不替换已启用图床的配置。仅有界扫描应用自有 profile；已有令牌须经 CLI 状态检查才认定登录成功。`LoginPicGoCLI(path, confirmed, operationID, forceNew)` 优先复用授权，明确重新授权才新建配置；`picgo-cli:login-progress` 只传操作 ID、阶段和配置路径，不传凭证。`CancelPicGoCLILogin(operationID)` 仅取消所属登录，超时或取消不删除配置、不启用图床、不重试上传；前端须过滤旧事件并释放订阅。
- `anonymousInstallId`：本地随机匿名标识，仅用于每日活跃按设备去重；服务器只保存不可逆哈希。
- `lastActiveReport`：最近一次成功提交每日活跃的 UTC 日期，保证每台设备每天最多一次。

偏好文件可能来自旧版本。新增字段必须允许缺失，并为 `nil` 切片补默认值。

## 7. Go 后端接口

Wails 会将 `App` 的公开方法暴露给前端。主要接口按领域分组如下：

### 文档

- `OpenFile()`：显示普通系统选择窗口，支持 Markdown、文本和 TextPack／TextBundle。Windows/Linux 不能同时选文件和目录，选择 TextBundle 内的直接正文文件时识别原包；普通 `OpenFolder` 选中 TextBundle 也直接打开原包，不新增“导入／直接编辑”两套入口。
- `NewFile()`：静默创建唯一文件名；macOS 固定写入用户 `Documents/Quillite Markdown`，避免 `.app` 升级覆盖用户文档；Windows/Linux 便携版优先写入应用目录，不可写时回退到用户 Documents。
- `ReadFile(path)`：读取指定文件并写入最近阅读。
- 编辑器保存通过 `SaveFileWithRevision(path, content, revision)` 校验磁盘修订；不要为了简化调用而改用不带修订号的入口。
- 编辑器另存通过前端 `saveDocumentCopy` 使用后端 `SaveDocumentCopy` 创建新副本；不能覆盖同名目标或删除原文件。
- `SetDirty(bool)`：同步未保存状态，关闭窗口时用于保护内容。

### 文件夹与记录

- `OpenFolder()`：选择目录并返回 Markdown 文件列表。
- `ListFolder(root)`：递归深度最多 5 层、最多 800 个文件。
- `GetPreferences()`：读取偏好。
- `RemoveRecent(path)`：只删除最近记录，不删除原文件。
- `SetRecentPinned(path, pinned)`：置顶或取消置顶最近文档。
- `ReorderPinnedRecent(paths)`：保存置顶区顺序，仅重排当前已置顶路径。
- `AddFavorite(path)` / `RemoveFavorite(path)`：添加或取消收藏，只修改偏好记录，不操作原文件。

### 图片

- `SelectImage(currentFile)`：选择图片，尽可能返回相对文档路径。
- `ReadImageData(imagePath, documentDirectory)`：读取本地图片并返回 data URL。
- `GetImageUploadSettings()` / `SetImageUploadSettings(input)`：读取或保存本地／PicGo 图片插入方式。
- `LoginPicGoCloud()` / `LogoutPicGoCloud()` / `TestPicGoCloud()` / `UploadImageToPicGoCloud(currentFile, imagePath)`：通过系统浏览器完成 PKCE 登录，测试 PicGo Cloud 令牌，并使用预签名／分片 API 上传已复制到 `assets` 的图片。
- `TestPicGo(input)` / `UploadImageToPicGo(currentFile, imagePath)`：测试本机 PicGo 服务并以 multipart 上传已复制到 `assets` 的图片，作为兼容其他图床的高级方式。

### 导出

- `ExportPlainHTML(sourcePath, title, renderedHTML, header, footer)`：生成不包含主题 CSS 的安全语义化 HTML。
- `ExportPDF(sourcePath, title, renderedHTML, header, footer)`：将安全渲染内容写入临时独立 HTML，再用本机 Chromium 系浏览器生成带标题书签的 PDF。
- `GetExportSettings()` / `SetExportSettings(settings)`：读取或保存 Pandoc 路径与导出预设。
- `DetectPandoc()` / `SelectPandoc()`：检测 PATH、常见安装路径或让用户选择并验证 Pandoc 可执行文件。
- `ExportWithPandoc(input)`：通过标准输入转换 EPUB、RTF、ODT、LaTeX、MediaWiki 或自定义 writer，输出位置固定由保存窗口决定。
- `SaveExportImage(sourcePath, title, dataURL, format)`：校验并保存前端生成的 PNG/JPEG 长图。
- `ChooseTextBundleSource(kind)` / `ImportTextBundle(sourcePath, revision, content)`：先只读检查 TextPack 文件或 TextBundle 目录，再核验资源指纹并导入到用户选择位置下的新独立目录。返回普通 `.md` 文档，保存不得回写原包；源元数据声明不能替代实际资源检查。
- `ExportTextPack(sourcePath, content, images)`：生成新的标准 TextPack，正文图片引用由前端共用精确范围解析器改写，后端只读取已验证本地／内嵌图片。网络资源不下载，缺失和未验证资源明确报告，不承诺整包完全离线；输出 create-only，不能覆盖原文档或已有包。
- `SaveDocumentAsFormat(source, rawContent, sessionId, format, images, preparedContent)`：统一格式转换为 Markdown、TextBundle 或 TextPack，并支持 TXT 的纯文本副本。普通 Markdown／TXT 同格式另存使用 `SaveDocumentCopy`，不强制打包；TXT 必须逐字保留、不解析图片。前端默认当前格式并明确选择，后端核验扩展名，目标仅新建；包到包必须保留完整基线、未引用附件及第三方元数据，不能替换为只收集正文图片的导出。成功才切换当前文档；取消、过期或保存期间新增编辑必须保留原会话和恢复材料。
- `ExportMarkdownWithAssets(source, preparedContent, sessionId, images)`：统一导出面板中的“Markdown（含图片）”，从当前内容及受控资源生成普通 `.md + assets` 新副本，不切换当前文档、不清理 dirty。包转 Markdown 必须读取工作区内尚未写回原包的新图，网络图片不下载，缺失本地图片阻止转换并明确提示。
- 第二期 `OpenEditableBundle(kind)`／普通 `ReadFile` 可直接打开原包。`SaveBundleDocument(path, content, revision, sessionId)` 必须同时绑定原路径、服务器工作区 ID 与整个包的修订；不得走普通 SaveFile 或只按正文修订写回。未知文件、ZIP Headers／Comment 和 info.json 原字节保留；新图 create-only，原资源不删除。
- `SaveBundleCopy` 从完整基线和工作区创建新 TextPack；`ResumeBundleDocument` 保留恢复的旧 baseRevision，原包丢失／变化返回 bundleConflict；`RebaseBundleDocument` 只在用户确认磁盘修订后，采用磁盘完整元数据基线并保留不冲突的新附件。工作区持久保留，限 64 个／2 GiB，不自动清理。
- 工作区图片插入必须在共享锁内完成配额核验和写入，覆盖选择、导入及粘贴路径；不足时拒绝新增，不删除恢复材料。文档包、含图 Markdown、便携 Markdown 的导出／副本及普通另存入口均拒绝受管工作区与当前原包内部目标，并在受控写入回调内重验；便携导出使用验证后的目录句柄写入。UTF-8 BOM 只作为编码标记保留一次，正文回执与会话内容使用一致的规范化表示。
- 目录标题提取必须在惰性 `template.content` 中解析，不得先向活动文档所属节点写入含资源的 HTML 再清理；阅读、编辑目录均不得绕过原包网络授权。
- 保存前串行持久化恢复快照并再次核对会话／正文；失败、部分提交或会话记录更新异常必须暂停自动保存。TextBundle 不是全目录事务：先新增附件，再原子替换正文，任何部分结果明确报告并保留材料。包外 staging／安全恢复目录不能污染包指纹。包预览和重打包不得通过绝对/file/UNC/路径穿越读取宿主文件；已解码路径不得二次解码。原包暂不直接重命名或通过 Pandoc 导出，应明确指引先导出便携 Markdown。

### 系统

- `ShowInFolder(path)`、`OpenExternal(url)`、`OpenDefaultApps()`、`Print()`。
- `SetTheme(dark)`、`SetLanguage(language)`、`SetFontFamily(fontFamily)`、`RequestQuit()`。
- `GetInitialFile()`、`GetStartupMode()`、`Dirname(path)`。

### 更新

- `CheckForUpdates(force)`：读取 `qm.ssssa.cn` 官网最新稳定版本；`force=true` 跳过暂停提醒限制。
- `SnoozeUpdates(days)`：保存暂停提醒时间，限制在 1–365 天。

## 8. 前端状态与桥接

AI 推荐模型、离线候选及停用日期统一维护在 [models.json](../frontend/modelcatalog/models.json)，由 Go 内嵌并由 Vite 直接载入。下次升级只改对应服务条目：核对供应商官方停用公告与聊天接口兼容性，更新 `recommended`，在 `retirements` 填写受影响的精确模型 ID 与 UTC 日期（YYYY-MM-DD）。不要把停用规则套用到第三方网关，也不要根据模型列表顺序推断推荐。新增端点或协议仍需单独适配。测试：`node --test frontend/tests/ai-model-options.test.mjs`；浏览器迁移冒烟：在 frontend 中运行 `node tests/browser-ai-model-migration.mjs`。

PicGo CLI 准备通过 `PreparePicGoCLI(confirmed, operationID)` 与 `picgo-cli:prepare-progress` 事件关联：运行环境下载报告真实字节，未知总量/校验/解压/npm 安装/版本检查使用无百分比阶段。前端按操作 ID、弹窗修订及当前模式过滤旧事件，结束释放订阅与计时器，完成后仍须用户保存设置才启用。不能将下载百分比标为整体安装百分比，不能从 npm 日志泄露本地路径或令牌。

内置 CLI 上传优化只用于通过完整布局检查的固定版本组件，通过官方 `upload` 命令的 `parseAsync` 等待完整 action 后刷新输出并退出，不能看到 URL 就提前返回或停止尚未完成的上传。自定义 CLI 仍等待正常退出；错误、未知结果及 HTTP 策略校验不变，不自动重传。上传及 `TestPicGoCLIUploadWithProgress` 使用带操作 ID 的阶段事件，仅传白名单阶段、不传日志和凭证；未知传输量不显示虚假百分比，关闭窗口须清理计时器和订阅。

前端禁止在多个文件中直接调用 `window.go.main.App`。所有后端调用统一通过 `frontend/src/main.js` 暴露的 `window.quilliteMarkdown`，这样浏览器预览和桌面运行可以共享代码。

`renderer.js` 的 `state` 是当前唯一前端状态源：

- `currentFile`：当前文档。
- `files`、`recentFiles`、`pinnedRecentFiles`、`favoriteFiles`、`explorerFiles`：侧栏数据。
- `root`、`sidebarMode`：资源浏览器状态。
- `editing`、`dirty`、`savedContent`、`saving`：编辑与保存状态。
- `dark`、`fontScale`、`fontFamily`、`language`：用户界面偏好。
- `updateInfo`：更新内容；`updateBannerVisible` 控制是否有待查看提示，暂停截止时间与持久偏好同步。更新弹框打开后，其内容不能被迟到的自动检查覆盖。

当前项目没有状态管理库。新增状态应优先扩展现有 `state`，避免出现第二套状态源。

## 9. 关键业务数据流

### 打开文档

1. 前端检查 `dirty`，必要时询问是否放弃更改。
2. 调用 `OpenFile` 或 `ReadFile`。
3. Go 读取文件并立即写入最近记录。
4. 前端 `displayDocument` 同步当前文件、最近列表、阅读页和编辑器基线。

macOS 会把用户通过系统文件／文件夹窗口、Finder 或文件关联明确授权的路径保存为原生 Security-Scoped Bookmark，数据独立保存在用户配置目录的 `mac-security-bookmarks.json`。读取、保存、写权限检测、最近状态检查与资源浏览器恢复都必须在匹配的文件或最具体父目录书签作用域内执行，并严格配对 `startAccessingSecurityScopedResource`／`stopAccessingSecurityScopedResource`；过期书签应在访问期间刷新。用户主动点击最近／收藏／资源记录通过 `OpenRecentFile` 打开：先静默解析书签并读取；只有旧记录、书签失效或未签名更新改变应用身份时，才调用已定位到原文件的系统打开窗口恢复授权。后台自动刷新仍使用 `ReadFile`，不得在非用户操作时弹出授权窗口。

### 编辑与自动保存

冲突未解决时禁止自动保存。恢复快照必须保存 `baseRevision` 与 `conflict`；旧快照缺少修订号时按待确认处理，不能采用当前磁盘修订号授权自动覆盖。冲突内容即使等于原始 `savedContent` 也不能清理恢复快照。手动合并草稿必须校验编辑来源和磁盘修订，过期时保留草稿并要求明确确认重新开始。

保存、另存和冲突副本必须从本次成功写入的内容构造回执及修订号，禁止写入后重读磁盘内容充当保存结果。前端在采纳回执前核对内容与提交快照一致。手动合并动作必须主动调度恢复快照，不能仅依赖 CodeMirror 文本变更事件，阅读模式可能从未初始化编辑器。

1. 进入编辑时创建 CodeMirror 状态，恢复编辑模式和布局偏好。
2. 文本变化后更新 `currentFile.content` 和 `dirty`。
3. 分栏预览可见时按调度规则刷新；隐藏时暂停预览渲染。
4. 每 10 秒检查一次；仅在 `editing && dirty && !saving` 时保存。
5. 保存完成后比较编辑器当前内容和发起保存时的快照，防止保存期间继续输入导致内容被旧结果覆盖。

异步文件操作必须同时校验 `state.documentSession`，不能只比较路径（同一文件关闭再打开也是新会话）；打开文档还应使用 `beginDocumentOpen`／`canApplyDocumentOpen` 保证最新请求优先。Go 的 `SaveFile`／`SaveAs` 不得自行清除 dirty，由前端确认会话和内容快照后调用 `SetDirty`。数据图表必须经 `secureChartOption` 处理，禁止恢复 HTML tooltip 或危险 URL。`writeFileAtomically` 替换失败时不得删除原目标。

ECharts 使用修复版 6.1+，预览和导出均显式使用 `echarts/theme/v5` 保持已有布局。词云插件的旧 peer 范围通过 package.json 的 overrides 统一到同一个 ECharts 实例；升级时必须运行全部图表和词云回归，不要重新安装易受攻击的 ECharts 5 副本。浏览器回归入口：`frontend/tests/fixtures/render-audit.html`（仅测试，不进入正式构建）。

图表过滤必须区分原始数据和配置：`dataset.source`、`value`、`encode`、`dimensions` 内的合法字段不得按可执行选项删除；`__proto__` 仍在所有作用域清理，真正配置内的危险 URL、HTML tooltip 与正则筛选仍须拦截。不要把不受限数组展开为函数参数（例如 `push(...values)`），必须保留 15 万项数组和真实 ECharts 渲染回归测试。

### 撤回安全边界

图表原位编辑统一通过 `diagram-editing.js` 识别 Mermaid／ECharts 围栏，必须保留原引擎与原始源码；无法完整解析的高级配置留在源码模式，不能用模板覆盖。保存前校验文档会话与原图快照，使用一次编辑器事务替换。桑基图 Unicode 兼容补丁由 `scripts/prepare-mermaid.mjs` 生成到 vendor；升级 Mermaid 后若补丁断言失败，必须审查词法规则并回归中文、引号、逗号和 emoji，不得直接绕过断言。

打开不同文档时必须创建全新的 `EditorState`，不能只通过普通文本替换写入 CodeMirror。这样旧文档撤回历史不会泄漏到新文档，且 `Ctrl/Cmd + Z` 最多回到刚从磁盘载入的原始内容。

### 新建与另存为

1. `NewFile` 使用 `O_CREATE|O_EXCL` 创建带时间戳的唯一文件。
2. 新文件路径同时记录到内存和 `Preferences.draftFiles`，因此重启后仍能识别。
3. 自动保存只更新该草稿，不取消草稿身份。
   手动保存（含首次 Ctrl/⌘+S）与自动保存均写入当前已创建的文件，不因草稿身份强制另存；只有显式“另存为”或安全保存无法继续时才选择新位置。跨目录另存时仅改新副本中的图片引用，原文件与附件不移动、不删除。`SaveDocumentCopy` 必须 create-only，重名拒绝而非覆盖。
4. “另存为”成功且新旧路径不同时，只迁移草稿身份和最近记录；原草稿文件必须保留，由用户自行决定是否删除。
5. 返回 `Document.replacedPath`，前端立即删除对应列表项。
6. 普通已有文档永远不能被上述清理逻辑删除。

### 本地视频

- 仅为普通 Markdown 渲染本地 MP4、WebM 与公开 HTTPS 视频直链。本地文件／网络链接使用两个标签，弹窗内选中或拖入文件后须确认插入；本地优先相对引用，文档外资源须由用户选择，复制到 assets 必须显式确认，不改动原文件。新增本地容器必须验证真实类型并返回匹配的媒体 MIME，不以扩展名冒充编码兼容性。阅读页、分栏预览和即时渲染编辑区只在点击时创建播放器；即时渲染只替换顶层独立视频块，保留原文和单块源码入口，切换源码或离开编辑区需释放播放器。网络卡片显示来源，不预取、不发送页面 Referer、不由 Go 代理、不执行原 HTML 媒体属性。第三方网页继续作为普通链接；iframe、音频及文档包内播放不开放。
- 无关正文编辑应保留同一文档、同一引用的活动播放器和授权。新旧 DOM/引用无法可靠匹配时停止，不迁移到另一个视频。渲染导出不得保留播放会话凭据、签名播放地址或实际播放器；保留 Markdown 源码的格式仍按原文保存用户填写的链接，分享前需检查链接权限。
- 播放地址只能由 Go 为用户授权的文件生成，只用于当前应用同源媒体请求，随机、限时且可撤销，不把文件路径暴露成 HTTP 路由，不能降低 WebView 网络安全设置。不沿用图片 Base64 通道，支持有界范围读取与拖动进度；切换／关闭预览需撤销播放。导出、打印只留下静态说明、不带内部 URL；打包不收集视频需明确提示，便携 Markdown 不输出不完整副本。

### 本地图片

内嵌模式只接受经实际 MIME 校验的 PNG/JPEG/WebP/GIF/BMP，不创建或清理附件；单图 25 MiB，文档 64 MiB。便携 Markdown 导出创建新副本，不覆盖原文档，在线/缺失/复杂引用应中止并提示，不能默默输出不完整副本。AI 请求在前后端均隔离图片编码，恢复总量也必须受限。重命名只改同目录文件名、核验修订、create-only 移动，并保留原历史文件。

WebView 会限制直接访问 `file://` 图片。Markdown 源码仍保存正常的绝对或相对路径，但预览时必须调用 `ReadImageData`，由 Go 读取文件并返回 base64 data URL。不要重新改回直接设置 `file:///...`。

启用 PicGo Cloud 时，选择、拖拽或粘贴的图片仍必须先写入当前文档旁的 `assets`，再由 Go 后端通过官方 HTTPS API 获取预签名地址并上传；10 MB 及以上文件使用分片流程。登录必须使用系统浏览器 PKCE，令牌独立保存在用户配置目录，不得写入偏好 JSON。启用本机 PicGo 时，仍通过 multipart 提交给仅限 localhost／回环 IP 的 PicGo HTTP 服务。两种在线模式成功后插入安全的 HTTPS URL；连接、鉴权、响应或上传失败时前端必须插入已经保存好的本地相对路径，不得丢失图片或自动重复上传。

### 更新检查

启动约 1.2 秒后调用自动检查。客户端只读取 `https://qm.ssssa.cn/api/v1/releases/latest`，使用数据库中的中英文日志、一句话摘要、SHA-256 和平台更新地址，不再访问或回退 GitHub Releases。自动检查只显示顶部非模态提示条，不调用更新弹框、不抢焦点；关闭后通过 `SnoozeUpdates(7)` 持久化全局暂停时间，失败须明确提示，不得误称已保存。显式点击更新或手动检查才打开原弹框；手动检查可越过暂停，但不能因此恢复自动提示条。迟到的自动请求不能覆盖手动操作或关闭结果。

官网的 `summaryZh`／`summaryEn` 是逐版本人工核对的一句话功能亮点，只按纯文本显示，不能作为 Markdown／HTML 解析。`currentVersion` 用于返回 `(当前版本, 最新版]` 的已发布版本记录、准确 `updateCount` 和有界 `updates`；记录省略必须标注，未知数量不根据版本号推算。提示条只显示最新版摘要；弹框按版本展示尚未安装的更新，不逐版本下载，下载及 SHA-256 始终取最新版资源。旧服务无摘要或历史时兼容回退，不影响检查或安全升级。

“打开下载页面”固定进入 `https://qm.ssssa.cn/#download`。软件中的官网、更新、下载、统计与反馈调用只允许使用 `qm.ssssa.cn`，不得使用根域名或 `www` 子域名。官网仅按版本、平台和来源汇总更新检查及实际下载次数，不接收文档、路径或设备身份。Windows 本地卸载安全检查仍静默执行，暂停提醒不绕过实际安装保护。

## 10. 必须保持的产品规则

1. 打开的文档必须立即出现在最近阅读，而不是下次启动后才出现。
2. 删除最近记录不能删除用户原文件。
3. 置顶项必须保持在普通最近记录之前且不能被普通区的 100 条容量限制淘汰；拖动顺序必须跨重启保留。
4. 新建草稿另存后必须清除原草稿身份和重复记录，但不得删除原草稿文件；任何文档都只能由用户明确发起删除。
5. 自动保存不能覆盖保存过程中继续输入的新内容。
6. 切换文档必须隔离撤回历史，不能把原始文档撤回成空白。
7. 本地图片必须经 Go 后端读取，Markdown 路径本身保持可移植。
8. 右侧目录点击必须准确滚动到正文标题。
9. macOS 使用原生窗口按钮和菜单，不能显示 Windows 自绘窗口按钮。
10. Windows 安装始终使用 current-user scope；CI 手动调用 NSIS 时必须同时传入：
   - `-DWAILS_INSTALL_SCOPE=user`
   - `-DREQUEST_EXECUTION_LEVEL=user`
11. 升级安装不能生成重复桌面图标或重复卸载项；只有安装目录中的严格所有权标记验证通过时，才能沿用注册表记录或由 `DisplayIcon` 反推的旧目录。注册表、配置文件和命令参数都不能单独授予覆盖或删除权限。安装完成页默认勾选运行应用，但必须允许用户取消。
12. 安装向导自身的语言与桌面应用无关。全新安装的应用跟随系统；旧版本升级必须迁移并保留已有语言与其他设置。不再用阻断启动的二选一语言框推迟打开文档或恢复提示。
13. 版本号、安装包名称、关于窗口、更新检查和 CHANGELOG 必须一致。
14. Windows 安装程序必须以 `.exe` 直接发布到 GitHub Release 和官网，不再额外打包 ZIP；应用内免安装更新仍使用独立的 `.bin`。
15. Windows 自定义安装选择的普通目录始终作为父目录，无论是否为空都必须在其中创建产品专属子目录；唯一例外是用户明确选择已通过程序文件与专属标记双重校验的本产品安装目录，此时原位复用、不得再嵌套同名子目录。默认安装和升级使用已经解析好的最终安装目录，不得额外嵌套。默认或自定义选择后必须展示最终安装路径并等待用户明确确认，不得在文件夹选择器返回后立即开始安装；确认页必须能返回或更改位置。卸载脚本禁止对 `$INSTDIR` 使用递归或文档通配符删除，只能删除产品拥有的明确程序文件，最后以非递归方式尝试移除空目录；用户原有文件及软件在安装目录内新建的文档都必须保留。
16. Windows 自定义安装目录必须通过命令参数与 Unicode 安全的进程环境双通道传递，安装成功页出现前必须同时核对目标目录内主程序和卸载注册表的 `InstallLocation`。从旧目录迁移时只允许清理明确的程序文件，旧目录内文档必须保留。
17. 禁止使用通配符或递归方式删除安装目录、旧安装目录及其子目录；禁止根据注册表、偏好、前端、网络响应或命令行提供的路径删除文件。唯一允许的递归清理对象，是当前操作刚通过 `os.MkdirTemp` 创建并且未向外暴露的私有临时目录。
18. 更新器只能覆盖经过规范化与所有权验证的当前应用目标；回滚失败时必须保留备份和恢复材料。任何新增 `os.Remove`、`os.RemoveAll`、NSIS `Delete`、`RMDir` 或 shell 删除命令，都必须附带路径归属测试和失败时保留用户数据的回归测试。

## 11. 安全边界

- Markdown HTML 必须经过 DOMPurify，不能直接信任用户文档中的 HTML。
- 外部地址只允许 `http`/`https`，由 `OpenExternal` 校验后交给系统浏览器。
- 本地图片限制为图片 MIME，单张预览上限 25 MB。
- 文件夹遍历限制深度和数量，并跳过隐藏目录与 `node_modules`。
- 所有文件路径使用 `filepath.Clean`/`filepath.Abs`；Windows 路径比较需考虑大小写。
- 不要将个人令牌、GitHub Token、签名证书或用户文件加入仓库。
- “参与产品改进计划”只控制异常错误日志：仅在用户启用时后台静默提交清理本地路径后的错误日志、服务器解析的国家/省/市、系统类型（Windows/macOS/Linux）和软件版本。每日活跃统计独立运行，每台设备每天最多提交一次本地随机匿名标识、软件版本、系统类型和 CPU 架构；服务器只保存标识的不可逆哈希及解析后的地域，不保存来源 IP。两类请求均不得包含文档内容、文件名、文件路径、联系方式或具体操作行为，必须短超时、不重试，任何失败不得提示或影响主功能。
- “意见反馈”是用户主动触发的独立提交，不受产品改进计划开关影响。只允许发送用户填写的反馈内容、可选邮箱/手机、用户主动选择的图片、软件版本、系统类型和系统版本；服务器可记录请求 IP 并解析国家/省份/城市，仅在管理员反馈详情中展示，客户端提交前必须明确说明。不得自动附带当前文档、文件路径或其他文件。服务器删除反馈时必须同步永久删除全部关联图片。
- 未配置 Windows Authenticode 和 Apple Developer ID；文档必须如实说明未签名构建可能触发安全提示。

## 12. 修改代码的推荐流程

1. 阅读本文件和任务相关源码。
2. 检查工作区现有改动，保留用户未提交内容。
3. 只修改任务范围内文件。
4. Go API 变化后重新生成/核对 `frontend/wailsjs` 绑定。
5. 用户可见变化同步更新中英文 UI 文案、README 和 CHANGELOG。
6. 补充或修改 `internal/desktop/app_test.go` 回归测试。
7. 运行测试和生产构建。
8. 检查 `git diff --check` 和版本一致性。
9. 代码修改验证通过后按下节生成本地 Windows 完整安装包；文档整理按当次要求打包。构建不等于发布，不提交生成目录。

## 13. 本地开发与验证

要求：Go 1.26.11、Node.js 22、Wails 2.13，以及当前平台对应的 Wails 系统依赖。

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

基础检查遵循[测试说明](testing.md)：先安装锁定的前端依赖并生成 `frontend/dist`，再运行 Go 测试与静态检查。Windows 完整安装包的两阶段构建命令统一维护在[本地打包步骤](../RELEASING.md#local-windows-packaging)。

Windows 安装包交付规则（强制）：

1. `wails build -nsis` 生成的文件只是 NSIS 核心安装包，不是可交付成品；不得将其作为最终安装包报告给用户。
2. 必须继续执行 `scripts/build-windows-launcher.ps1`，将新版自定义安装界面和 NSIS 核心包封装为同一个 `.exe`。
3. 封装脚本必须通过文件长度及末尾 `QUILLITE_PAYLOAD` 标记校验；任一步失败都视为打包失败，不能报告“已完成”。
4. 交付前必须再次读取成品的文件大小、修改时间和 SHA-256，并向用户提供 `build/bin/quillite-markdown-<version>-windows-amd64.exe` 的完整路径。
5. 每次代码修改完成且验证通过后自动执行上述完整流程，不等待用户再次提醒；禁止只运行第一步。
6. 每个后续版本都必须在 Windows 程序每次启动、检查更新和执行更新时静默检查 `uninstall.exe`，不得依赖网络是否可用或更新提醒设置。带 `QUILLITE_SAFE_UNINSTALL_V1` 安全标识的版本必须原样保留。只有完整文件 SHA-256 命中已审核的风险名单，且本产品注册表卸载命令精确指向同一文件时，才允许处理。未知文件和对应登记一律不删除、不改名、不禁用，不能把缺少标记、旧版本号或登记匹配单独作为身份证明。操作必须基于核验时同一锁定句柄，禁用改名不得覆盖已有目标。确认的风险文件先删除，失败则改名，再失败仅移除精确登记；严禁递归删除或扩大到安装目录。没有验证样本时名单保持为空，不得伪造或从用户机器自动学习哈希。独立重大缺陷弹框保持取消；无法确认安全时阻断热更新，引导备份后在新专属目录完整安装。样本入库要求见 `UNINSTALLER_RISK_MANIFEST.md`。

macOS 应用包应通过统一脚本构建，脚本会把 Wails 的原始输出规范为 `轻阅 Markdown.app`，避免 Spotlight 或启动台显示项目内部名称：

```bash
bash scripts/build-macos.sh darwin/universal
```

除非已经明确生成并检查过 `frontend/dist`，否则不要使用 `-s`/`-skipbindings` 跳过前端或绑定生成。

## 14. 版本发布

版本号需要同步到：

- `internal/desktop/app.go` 的 `appVersion`
- `wails.json` 的 `info.productVersion`
- `frontend/package.json` 与 `frontend/package-lock.json`
- `frontend/index.html`
- `frontend/src/main.js`
- `frontend/src/renderer.js`
- `build/windows/installer/project.nsi`
- `CHANGELOG.md`、`README.md`、`README.en.md`、`README.zh-CN.md`、`RELEASING.md`

标签必须与版本完全一致，例如 `v2.4.0`。`.github/workflows/release.yml` 会：

1. 验证标签与 `wails.json`。
2. 构建 Windows x64 安装程序。
3. 构建 macOS Universal DMG。
4. 构建 Linux DEB 与 AppImage。
5. 从 CHANGELOG 提取当前版本段。
6. 创建或更新同标签 GitHub Release，并替换同名产物。

发布前还需要人工验证：安装升级、桌面图标、文件关联、macOS 窗口样式、Linux 启动、更新弹窗和下载链接。

### 推送与发布规范（常驻规则）

1. 代码推送只推送到 GitHub 一个 remote：用 `push-to-github.bat`（自动拉取 + 提交 + 推送 + 重试），或等价命令 `git push origin <branch>`。Gitee 镜像已停止同步，不再推送。
2. 版本发布流程：同步版本号 → 更新 CHANGELOG/README → 提交 → 推送 `main` → 打 tag（与版本完全一致）→ 推送 tag 到 GitHub 触发 `release.yml` → 构建完成后验证 GitHub Release 有三平台产物。

## 15. 完成标准

文档工具位于 `frontend/src/document-tools*.js`，后端文件夹搜索与批量替换位于 `internal/desktop/workspace_tools.go`。批量替换只能采纳服务端保存的一次性预览计划，不允许前端直接传入任意替换内容；默认不勾选、排除当前文件，逐文件核验路径和修订号，历史备份失败则跳过。诊断导出使用固定字段白名单，不能加入原始错误消息、路径或正文。安全中心使用 `GetRecoveryBackup` 只读接口，不能用会去重清理的启动恢复接口代替。

启动恢复使用 `GetStartupRecoverySnapshot`，首次覆盖或清空活动恢复槽前必须先将未解决旧草稿 create-only 保存到配置目录的 `recovery-archives`。`ListRecoveryArchives`／`ReadRecoveryArchive` 只读并校验内容哈希；最多 64 份、合计 256 MiB，失败时保留原始材料，禁止自动删除。启动提示不能抢焦点，只有用户主动查看才打开恢复弹窗；“稍后处理”不删除草稿。恢复前必须阻止覆盖当前未保存编辑，并在异步操作后校验打开请求、会话和内容。

文档最终提交统一走 `commitDocumentReplacement`，公开目标路径只允许 create-only 发布和恢复，禁止恢复成“检查后覆盖 rename”。Windows 原文件必须通过同一排他句柄校验并移动；POSIX 成功保存也保留原 inode 恢复副本，不能用忽略 advisory lock 的外部程序无法遵守的假设自动删除它。新保存实现存在短暂路径交接，异常退出后恢复材料位于文档旁 `.quillite-save-recovery-*`，没有自动清理授权。工具跳转必须先退出 native dialog 的 top layer，再打开权限或冲突弹窗；取消操作要保留模板输入。锚点检查从与预览相同的清理和标题流程取 ID，不能仅统计顶层 Markdown token。

发布前执行 `node scripts/test-release-safety.mjs`（Go 可通过 `GO_EXECUTABLE` 指定）。真实安装/升级/卸载回归脚本 `scripts/test-windows-install-lifecycle.ps1` 仅允许 GitHub 托管的一次性 Windows runner，禁止解除环境保护在用户电脑或自托管 runner 上运行。该步骤失败必须阻断发布，不能跳过后发布。

一个修改只有在以下条件全部满足时才算完成：

- 功能满足需求且未破坏上述产品规则。
- Go 测试、`go vet`、JavaScript 语法和前端生产构建通过。
- 跨平台差异已考虑，至少没有引入明显平台专用路径或快捷键错误。
- 用户可见文字具有中英文版本。
- CHANGELOG 和相关 README 已更新。
- 不包含构建产物、依赖目录、凭据或无关改动。
