<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Lisez, annotez et modifiez vos fichiers Markdown locaux dans une même fenêtre.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <strong>Français</strong> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Télécharger</a> · <a href="../../CHANGELOG.md">Historique des versions</a> · <a href="../../screenshots/README.md">Captures d’écran</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Signaler un problème</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.4.0"><img src="https://img.shields.io/badge/Quillite-v3.4.0-159A63" alt="v3.4.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite est un lecteur et éditeur de bureau conçu avec Go et Wails. Ouvrez le dossier d’un projet, recherchez une note par son nom ou son contenu, puis appuyez sur `Ctrl / ⌘ + E` pour passer à l’édition. Aucun compte à créer ni document à transférer dans le cloud.

## Nouveautés · v3.4.0

Le retrait de première ligne et l’espacement des paragraphes ne changent que l’affichage local. L’alignement est enregistré dans le document. Le surlignage peut couvrir plusieurs paragraphes ou listes. Un clic droit dans un tableau permet d’insérer des lignes ou des colonnes. Le menu de lecture donne accès à la lecture côte à côte et la barre d’état indique si l’enregistrement d’un gros fichier TextPack est encore en cours.

## Téléchargement

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Les versions Windows et macOS ne sont pas signées. Le système peut afficher un avertissement au premier lancement. Téléchargez le programme d’installation sur le site officiel.

## Premiers pas

1. Ouvrez un fichier `.md` ou `.txt` et cherchez un titre dans le sommaire à droite pour rejoindre la section voulue. Sélectionnez du texte pour y ajouter une annotation privée sans modifier l’original.
2. Modifiez les paragraphes et les tableaux directement dans la vue mise en forme ou passez au code source avec aperçu côte à côte pour voir le balisage. Enregistrez avec `Ctrl / ⌘ + S`.
3. En mode lecture, choisissez More → Read alongside… pour ouvrir un second document. Les deux volets défilent indépendamment. Celui de droite est en lecture seule et n’est pas exporté.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/en/dark/04-live-editor.png">
  <img src="../../screenshots/en/04-live-editor.png" alt="Édition directe de paragraphes et d’un tableau (exemple de la v3.0.0)">
</picture>

## Fonctionnalités

- **Documents et images** — Ouvrez et enregistrez directement vos documents TextPack et TextBundle, ou exportez le fichier Markdown avec ses images dans un dossier `assets`. La création d’un paquet ne télécharge pas automatiquement les images distantes.
- **Graphiques et formules** — Choisissez parmi 41 types de graphiques et de diagrammes et 95 modèles de formules. Quillite prend en charge Mermaid, ECharts, LaTeX et les formules chimiques.
- **Exportation** — Enregistrez en DOCX, HTML ou PDF, ou créez une image PNG/JPEG du document entier. Pour les formats EPUB, ODT et autres formats supplémentaires, installez Pandoc sur votre ordinateur.

## Confidentialité et réseau

La lecture, l’édition et le rendu des formules se font sur votre appareil. La traduction par IA envoie le contenu sélectionné au service configuré et le traduit en chinois simplifié. L’envoi d’images, les ressources en ligne et la recherche de mises à jour nécessitent une connexion. Le décompte quotidien anonyme des utilisateurs actifs est indépendant de l’envoi facultatif de rapports d’erreur.

## Développement et contributions

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Compilation et tests](../../docs/testing.md) · [Guide de contribution](../../CONTRIBUTING.md) · [Politique de sécurité](../../SECURITY.md)

Guides d’utilisation · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)
