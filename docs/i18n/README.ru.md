<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Читайте, отмечайте и редактируйте локальные файлы Markdown в одном окне.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <strong>Русский</strong></p>
  <p><a href="https://qm.ssssa.cn/#download">Скачать</a> · <a href="../../CHANGELOG.md">История изменений</a> · <a href="../../screenshots/README.md">Снимки экрана</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Сообщить о проблеме</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite — настольное приложение для чтения и редактирования Markdown на базе Go и Wails. Откройте папку проекта, найдите заметку по имени файла или содержимому и нажмите `Ctrl / ⌘ + E`, чтобы перейти к редактированию. Не нужно регистрироваться или загружать документы в облако.

## Что нового · v3.4.0

Отступ первой строки и интервалы между абзацами влияют только на отображение на этом компьютере. Выравнивание сохраняется в документе. Теперь можно выделять цветом текст в нескольких абзацах и списках, а также вставлять строки и столбцы через контекстное меню таблицы. В меню чтения можно открыть рядом второй документ. В строке состояния видно, что большой файл TextPack ещё сохраняется.

## Скачать

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Установочные файлы для Windows и macOS не имеют цифровой подписи. При первом запуске система может показать предупреждение. Скачивайте приложение с официального сайта.

## С чего начать

1. Откройте файл `.md` или `.txt` и найдите заголовок в оглавлении справа, чтобы перейти к нужному разделу. Выделите фрагмент и добавьте личную пометку. Исходный текст не изменится.
2. Редактируйте абзацы и таблицы прямо в форматированном тексте. Чтобы видеть разметку, переключитесь в режим исходного кода и откройте рядом предварительный просмотр. Для сохранения нажмите `Ctrl / ⌘ + S`.
3. В режиме чтения выберите More → Read alongside… и откройте второй документ. Панели прокручиваются независимо. Правая панель доступна только для чтения и не включается в экспорт.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="Редактирование текста и таблицы с отображением форматирования (пример из v3.0.0)">
</picture>

## Основные возможности

- **Документы и изображения** — Открывайте и сохраняйте TextPack и TextBundle напрямую или экспортируйте Markdown вместе с папкой изображений `assets`. При создании пакета изображения из интернета не загружаются автоматически.
- **Диаграммы и формулы** — Доступны 41 тип графиков и диаграмм и 95 шаблонов формул. Поддерживаются Mermaid, ECharts, LaTeX и химические формулы.
- **Экспорт** — Сохраните документ в формате DOCX, HTML, PDF или как единое изображение PNG/JPEG. Для EPUB, ODT и других дополнительных форматов установите Pandoc на компьютер.

## Конфиденциальность и доступ к сети

Чтение, редактирование и отрисовка формул выполняются на компьютере. Для перевода с помощью ИИ выбранный текст отправляется настроенному сервису. Язык перевода — упрощённый китайский. Для отправки изображений, загрузки сетевых ресурсов и проверки обновлений нужен интернет. Анонимный ежедневный подсчёт активных пользователей не зависит от добровольной отправки отчётов об ошибках.

## Разработка и участие

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Сборка и тестирование](../../docs/testing.md) · [Как внести вклад](../../CONTRIBUTING.md) · [Политика безопасности](../../SECURITY.md)

Руководства пользователя · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
