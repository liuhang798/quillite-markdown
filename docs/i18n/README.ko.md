<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>내 컴퓨터의 Markdown 파일을 읽고, 표시하고, 바로 편집하세요.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="../../README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">공식 다운로드</a> · <a href="../../CHANGELOG.md">변경 기록</a> · <a href="../../screenshots/README.md">화면 예시</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">문제 신고</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite는 Go와 Wails로 만든 데스크톱용 Markdown 뷰어 겸 편집기입니다. 프로젝트 폴더를 열고 파일 이름이나 본문으로 노트를 찾을 수 있습니다. 읽다가 수정할 부분이 보이면 `Ctrl / ⌘ + E` 를 누르세요. 계정을 만들거나 문서를 클라우드에 올릴 필요가 없습니다.

## 이번 버전의 주요 변경 사항 · v3.4.0

첫 줄 들여쓰기와 문단 간격은 현재 기기의 화면에만 적용되고 문단 정렬은 문서에 저장됩니다. 여러 문단과 목록에 걸쳐 강조 표시를 넣거나 표를 마우스 오른쪽 버튼으로 클릭해 행과 열을 추가할 수 있습니다. 읽기 화면의 더보기 메뉴에서 다른 문서를 나란히 열 수 있고, 큰 TextPack 파일의 저장 상태도 확인할 수 있습니다.

## 다운로드

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Windows 및 macOS용 설치 파일은 서명되지 않아 처음 실행할 때 경고가 표시될 수 있습니다. 공식 사이트에서 다운로드하세요.

## 시작하기

1. `.md` 또는 `.txt` 파일을 열고 오른쪽 목차에서 제목을 검색해 원하는 부분으로 이동하세요. 텍스트를 선택해 개인용 표시를 남겨도 원문은 바뀌지 않습니다.
2. 실시간 렌더링 모드에서는 문단과 표를 바로 편집합니다. Markdown 문법을 보려면 소스 모드로 전환하고 분할 미리 보기를 여세요. `Ctrl / ⌘ + S` 로 저장합니다.
3. 읽기 화면에서 More → Read alongside…를 선택하고 두 번째 문서를 여세요. 양쪽을 따로 스크롤할 수 있습니다. 오른쪽은 읽기 전용이며 내보내기에 포함되지 않습니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="문단과 표를 실시간으로 편집하는 화면(v3.0.0 예시)">
</picture>

## 주요 기능

- **문서와 이미지** — TextPack과 TextBundle을 직접 열고 저장하거나 Markdown 파일과 `assets` 이미지 폴더를 함께 내보낼 수 있습니다. 문서를 묶을 때 온라인 이미지를 자동으로 다운로드하지 않습니다.
- **도표와 수식** — 도표 41종과 수식 템플릿 95개를 제공합니다. Mermaid, ECharts, LaTeX 및 화학식을 지원합니다.
- **내보내기** — DOCX, HTML, PDF 또는 긴 PNG/JPEG 이미지로 저장합니다. EPUB, ODT 등 추가 형식은 컴퓨터에 Pandoc을 설치해야 합니다.

## 개인정보와 네트워크

읽기, 편집, 수식 렌더링은 기기에서 처리합니다. AI 번역은 선택한 내용을 설정한 서비스로 보내 중국어 간체로 번역합니다. 이미지 업로드, 온라인 자료 불러오기, 업데이트 확인에는 인터넷 연결이 필요합니다. 익명 일일 이용 통계는 선택 사항인 오류 보고와 별도로 집계합니다.

## 개발 및 기여

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[빌드와 테스트](../../docs/testing.md) · [기여 안내](../../CONTRIBUTING.md) · [보안 정책](../../SECURITY.md)

사용 설명서 · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
