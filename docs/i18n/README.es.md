<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Lee, anota y edita archivos Markdown locales en una sola ventana.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="../../README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Español</strong> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Descargar</a> · <a href="../../CHANGELOG.md">Historial de cambios</a> · <a href="../../screenshots/README.md">Capturas</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Informar de un problema</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite es un lector y editor de escritorio desarrollado con Go y Wails. Abre la carpeta de un proyecto, busca notas por nombre o contenido y pulsa `Ctrl / ⌘ + E` para editar lo que estás leyendo. No necesitas una cuenta ni subir tus documentos a la nube.

## Novedades · v3.4.0

La sangría de primera línea y el espacio entre párrafos solo afectan a la vista local. La alineación se guarda en el documento. Ahora puedes resaltar texto que abarque varios párrafos o listas e insertar filas o columnas con un clic derecho. El menú de lectura permite abrir otro documento en paralelo y la barra de estado indica si aún se está guardando un TextPack grande.

## Descarga

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Las versiones para Windows y macOS no tienen firma digital. Es posible que el sistema muestre un aviso la primera vez que abras la aplicación. Descarga el instalador del sitio oficial.

## Primeros pasos

1. Abre un archivo `.md` o `.txt` y busca un título en el índice de la derecha para ir a esa sección. Selecciona texto para marcarlo de forma privada sin alterar el original.
2. Edita párrafos y tablas directamente en la vista en vivo o pasa al código fuente con vista previa en paralelo para ver la sintaxis. Guarda con `Ctrl / ⌘ + S`.
3. En la vista de lectura, elige More → Read alongside… para abrir un segundo documento. Desplázate por cada panel por separado. El de la derecha es de solo lectura y no se incluye en la exportación.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="Edición en vivo de párrafos y tablas (ejemplo de la v3.0.0)">
</picture>

## Funciones principales

- **Documentos e imágenes** — Abre y guarda TextPack y TextBundle directamente o exporta el Markdown junto con la carpeta de imágenes `assets`. Al crear un paquete no se descargan automáticamente las imágenes remotas.
- **Gráficos y fórmulas** — Elige entre 41 tipos de gráficos y diagramas y 95 plantillas de fórmulas. Admite Mermaid, ECharts, LaTeX y notación química.
- **Exportación** — Guarda en DOCX, HTML o PDF, o crea una imagen PNG/JPEG de todo el documento. Para EPUB, ODT y otros formatos necesitas instalar Pandoc en tu equipo.

## Privacidad y conexión

La lectura, la edición y la representación de fórmulas se realizan en tu equipo. La traducción con IA envía el contenido seleccionado al servicio configurado y lo traduce al chino simplificado. La subida de imágenes, los recursos en línea y la búsqueda de actualizaciones requieren conexión. El recuento diario anónimo de actividad es independiente del envío opcional de informes de errores.

## Desarrollo y colaboración

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Compilación y pruebas](../../docs/testing.md) · [Cómo contribuir](../../CONTRIBUTING.md) · [Política de seguridad](../../SECURITY.md)

Guías de uso · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
