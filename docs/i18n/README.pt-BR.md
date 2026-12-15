<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Leia, marque e edite arquivos Markdown locais na mesma janela.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <strong>Português (Brasil)</strong> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Baixar</a> · <a href="../../CHANGELOG.md">Histórico de alterações</a> · <a href="../../screenshots/README.md">Capturas de tela</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Relatar um problema</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

O Quillite é um leitor e editor para desktop desenvolvido com Go e Wails. Abra a pasta de um projeto, busque notas pelo nome do arquivo ou pelo conteúdo e pressione `Ctrl / ⌘ + E` para editar o que está lendo. Não é preciso criar uma conta nem enviar documentos para a nuvem.

## Novidades · v3.4.0

O recuo da primeira linha e o espaçamento entre parágrafos afetam apenas a visualização local. O alinhamento fica salvo no documento. Agora é possível destacar trechos que abrangem vários parágrafos e listas e inserir linhas ou colunas com o botão direito do mouse. O menu de leitura permite abrir outro documento lado a lado. A barra de status indica quando um arquivo TextPack grande ainda está sendo salvo.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

As versões para Windows e macOS não têm assinatura digital. O sistema pode exibir um aviso na primeira execução. Baixe o instalador pelo site oficial.

## Primeiros passos

1. Abra um arquivo `.md` ou `.txt` e procure um título no sumário à direita para ir até a seção desejada. Selecione um trecho para fazer uma marcação privada sem alterar o original.
2. Edite parágrafos e tabelas diretamente na visualização ao vivo ou mude para o código-fonte com prévia lado a lado para conferir a sintaxe Markdown. Salve com `Ctrl / ⌘ + S`.
3. No modo de leitura, escolha More → Read alongside… para abrir um segundo documento. Cada painel tem rolagem independente. O painel da direita é somente leitura e não entra na exportação.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="Edição ao vivo de parágrafos e tabela (exemplo da v3.0.0)">
</picture>

## Principais recursos

- **Documentos e imagens** — Abra e salve documentos TextPack e TextBundle diretamente ou exporte o Markdown com a pasta de imagens `assets`. Ao criar um pacote, o aplicativo não baixa imagens da internet automaticamente.
- **Gráficos e fórmulas** — Escolha entre 41 tipos de gráficos e diagramas e 95 modelos de fórmulas. Há suporte para Mermaid, ECharts, LaTeX e notação química.
- **Exportação** — Salve como DOCX, HTML, PDF ou uma imagem PNG/JPEG do documento inteiro. Para EPUB, ODT e outros formatos adicionais, instale o Pandoc no computador.

## Privacidade e conexão

A leitura, a edição e a renderização de fórmulas são locais. A tradução por IA envia o conteúdo selecionado ao serviço configurado e o traduz para chinês simplificado. O envio de imagens, o acesso a recursos online e a busca por atualizações exigem conexão. A contagem diária anônima de usuários ativos é independente do envio opcional de relatórios de erros.

## Desenvolvimento e colaboração

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Compilação e testes](../../docs/testing.md) · [Como contribuir](../../CONTRIBUTING.md) · [Política de segurança](../../SECURITY.md)

Guias de uso · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
