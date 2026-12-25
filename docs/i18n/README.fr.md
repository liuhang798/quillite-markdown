<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Lisez, annotez et modifiez vos fichiers Markdown locaux dans une même fenêtre.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <strong>Français</strong> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Télécharger</a> · <a href="../../CHANGELOG.md">Historique des versions</a> · <a href="../../screenshots/README.md#français">Captures d’écran</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Signaler un problème</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.5.0"><img src="https://img.shields.io/badge/Quillite-v3.5.0-159A63" alt="v3.5.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite est un lecteur et éditeur de bureau conçu avec Go et Wails. Ouvrez le dossier d’un projet, recherchez une note par son nom ou son contenu, puis appuyez sur `Ctrl / ⌘ + E` pour passer à l’édition. Aucun compte à créer ni document à transférer dans le cloud.

## Nouveautés · v3.5.0

L’interface est disponible en 11 langues. Reprenez la lecture là où vous l’avez laissée, ajoutez des notes privées aux passages surlignés et exportez-les séparément. Épinglez le sommaire pendant la rédaction et accédez directement aux résultats de recherche. Le défilement des longs tableaux est plus fluide et un clic droit permet de supprimer des lignes ou des colonnes.

## Téléchargement

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Les versions Windows et macOS ne sont pas signées. Le système peut afficher un avertissement au premier lancement. Téléchargez le programme d’installation sur le site officiel.

## Premiers pas

1. Ouvrez un fichier `.md` ou `.txt` et cherchez un titre dans le sommaire à droite pour rejoindre la section voulue. Sélectionnez du texte pour y ajouter une annotation privée sans modifier l’original.
2. Modifiez les paragraphes et les tableaux directement dans la vue mise en forme ou passez au code source avec aperçu côte à côte pour voir le balisage. Enregistrez avec `Ctrl / ⌘ + S`.
3. En mode lecture, choisissez Plus → Lire côte à côte… pour ouvrir un second document. Les deux volets défilent indépendamment. Celui de droite est en lecture seule et n’est pas exporté.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/fr/dark/04-live-editor.png">
  <img src="../../screenshots/readme/fr/04-live-editor.png" alt="Édition directe de paragraphes et d’un tableau (exemple de la v3.5.0)">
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

## Guide d’utilisation

### Lecture, comparaison et pièces jointes

Si Markdown atteint la limite de pile de l'analyseur, le lecteur affiche la source complète sans modifier le fichier. Dans le plan de l'éditeur, un titre qui atteint cette limite est affiché sous forme de texte ; les autres rubriques conservent leur mise en forme. Les dessins SVG du presse-papiers simples sont collés au format PNG. Pour conserver un original vectoriel, enregistrez le SVG en tant que fichier et insérez-le à l'aide de pièces jointes locales.

Si l'intégralité du plan atteint la limite de l'analyseur, le plan est temporairement indisponible mais vous pouvez toujours le modifier. Le retour à la fenêtre ne permet pas à une lecture retardée du disque de remplacer les modifications ou les sauvegardes plus récentes. Les fichiers manquants et l'accès en lecture refusé font l'objet de notifications distinctes.

Retour en haut se déplace vers le bord droit lorsque le contour est réduit et lui libère de la place lorsqu'il est développé.

Le prochain lancement restaure une fenêtre normale ou maximisée ; le premier lancement conserve sa taille par défaut. L'ouverture d'un autre document conserve la disposition actuelle de la fenêtre. Changer de document pendant la préparation d'une exportation l'annule, de sorte que le nom et le contenu du fichier ne peuvent pas provenir de documents différents.

**Images du tableau :** cliquez sur une image non liée en mode lecture pour zoomer, utilisez Taille réelle pour inspecter les détails et appuyez sur Échap pour revenir. Lors de l'édition en direct, utilisez les commandes d'image pour afficher ou redimensionner uniquement cette image. Conservez son rapport hauteur/largeur ou annulez un changement de taille ; la visualisation ne modifie jamais le fichier.

**Lire en parallèle :** ouvrez un document, puis choisissez Plus → Lire en parallèle… dans le lecteur et choisissez un deuxième fichier. Vous pouvez également cliquer avec le bouton droit sur un fichier dans Récent, Favoris ou Explorateur et choisir Lire à côté sur la droite. La référence se charge uniquement après sélection. Faites défiler indépendamment et faites glisser le séparateur (ou concentrez-le et utilisez les touches fléchées). La référence est en lecture seule et exclue des sauvegardes, impressions et exportations. Fermez-le avec × pour restaurer le contour et la mise en page précédents.

**Lecture de la traduction :** cliquez avec le bouton droit sur Traduire la sélection pour envoyer uniquement la sélection à votre service d'IA configuré et lire la traduction en chinois simplifié à côté de l'original. Pour des sections ou l'ensemble du document, utilisez Traduire côte à côte et validez avant l'envoi. Arrêtez, reprenez ou réessayez uniquement les sections ayant échoué. Copiez le résultat ou enregistrez un nouveau `name.zh-CN.md` à côté de l'original pour que les pièces jointes relatives continuent de fonctionner ; la source n'est jamais écrasée. Un chapitre autonome conserve les liens de référence, les images et les notes de bas de page qu'il utilise. Les formules et les définitions de notes de bas de page restent dans leur forme originale et ne sont pas envoyées au service d’IA. Les pièces jointes ne sont pas copiées.

Placez un `<svg>…</svg>` brut autonome dans Markdown pour afficher les illustrations en lecture, en aperçu fractionné et en édition en direct. Utilisez `width` et `viewBox` pour leur largeur et leur rapport hauteur/largeur prévus. Utilisez plutôt un bloc de code clôturé pour afficher la source.

Le mode sombre est restauré avant la première peinture. Linux attend que la page soit prête avant d'afficher la fenêtre ; Les demandes d'activation de démarrage Linux/Windows attendent la fin de l'émission initiale. macOS conserve le comportement natif de la fenêtre et suit l'apparence du système au lancement.

### Installation et mises à jour

- [qm.ssssa.cn](https://qm.ssssa.cn/) est le site officiel et le seul canal de mise à jour/téléchargement de l'application. Le code source, l’historique des versions et les fichiers compilés sont disponibles sur GitHub.
- L'installation de Windows affiche la destination finale avant confirmation. Un dossier ordinaire personnalisé est traité comme parent d'un répertoire produit dédié. Les mises à niveau réutilisent uniquement un répertoire d'installation validé ; la désinstallation préserve les documents utilisateur.
- Les certificats formels Windows Authenticode / Apple Developer ID ne sont pas configurés. Le SmartScreen ou le Gatekeeper peuvent afficher des avertissements. Les mises à jour ou l'accès aux fichiers peuvent nécessiter une autorisation en fonction du système d'exploitation ; une expérience gratuite et rapide n’est pas garantie.
- Windows et macOS prennent en charge le téléchargement, la vérification et les mises à jour via l'application. Les utilisateurs de V3.0.0 peuvent rechercher des mises à jour de V3.5.0 ; utilisez le programme d'installation officiel complet lorsqu'une mise à jour ne peut pas être appliquée en toute sécurité. Le remplacement d'une version sous la même version ne déclenche pas de notification de version plus récente.
- Les nouvelles versions apparaissent dans une bannière sans ouvrir automatiquement de boîte de dialogue. Fermez la bannière pour suspendre les rappels automatiques pendant sept jours ; des vérifications manuelles sont toujours disponibles. Ouvrez-le pour voir les notes de version manquée et utilisez Mettre à jour maintenant lorsqu'il est pris en charge, ou ouvrez le lien de téléchargement officiel.

### Édition et enregistrement

En quittant l’éditeur, vous retrouvez votre position de lecture. Quillite mémorise aussi sur cet appareil la position dans 100 documents au maximum et reprend la lecture si le fichier n’a pas changé. La position de lecture est également conservée si vous renommez le fichier dans l’éditeur.

Dans la version 3.5.0, dans l’éditeur, ouvrez le plan avec la flèche en haut à droite, puis épinglez-le à droite. Faites glisser la séparation pour régler sa largeur. Le plan reste ouvert quand vous changez de section. Il se superpose au texte dans une fenêtre étroite et se fixe à nouveau quand vous l’élargissez.

Cliquez sur un extrait dans la barre latérale pour accéder au résultat. Filtrez les surlignages par couleur et par texte pour retrouver un passage. Si la fenêtre est étroite, les outils courants restent visibles et les autres sont regroupés dans le menu de mise en forme.

Dans la version 3.5.0, surlignez du texte dans les tableaux, le code et les liens. Vous pouvez aussi surligner les en-têtes, le texte de plusieurs cellules, le texte HTML et les sections dépliées. Les formules, les diagrammes et le contenu replié sont ignorés, mais le texte autour est conservé. Retrouvez vos surlignages par section, ajoutez des notes privées, copiez les extraits cochés ou exportez toutes les notes dans un fichier Markdown distinct. Les annotations sont exclues de l’impression et des exports ordinaires. La recherche latérale tient compte des modifications non enregistrées du fichier actif. Cliquez sur « … » pour voir les autres résultats. En lecture, utilisez `Alt + ← / →` pour reculer ou avancer.

Avant de renommer un fichier, l’application vérifie les liens relatifs courants du dossier ouvert sans les modifier. La section de sécurité du document permet de consulter l’espace de récupération des paquets et d’enregistrer les copies valides avec leurs pièces jointes.

1. Choisissez Ouvrir le document pour lire un fichier ou Nouveau document pour commencer l'édition. Ctrl / ⌘ + S enregistre directement à l'emplacement affiché, y compris les documents nouveaux et enregistrés automatiquement. Utilisez Enregistrer sous ou Ctrl / ⌘ + Shift + S pour choisir un nom ou un dossier différent.
2. Utilisez Édition Live / Source en bas à droite de l’en-tête de l’éditeur. Le tableau ci-dessous décrit les actions en mode explicite.
3. Insérez des tableaux, des images, des équations ou des graphiques depuis la barre d'outils ; les actions supplémentaires sont déplacées vers le formatage Plus lorsque l'espace est limité.
4. Appuyez sur `Ctrl + S` (`⌘ + S` sur macOS). L'enregistrement automatique s'exécute toutes les 10 secondes pendant l'édition, mais suspend l'écrasement automatique lorsque des modifications externes nécessitent une résolution de conflit.
5. Choisissez Exporter le document pour les options de sortie. L'écran d'accueil et la barre latérale inférieure fournissent des exemples de graphiques, d'équations et de formatage.

Les liens Markdown/texte locaux sont résolus par rapport au répertoire du fichier actuel et s'ouvrent dans l'application, y compris Unicode, les espaces, les répertoires parents et les ancres de section. Les liens Web utilisent toujours le navigateur par défaut ; les cibles manquantes laissent le document actuel ouvert.

| Action | Zone d’édition | Aperçu côte à côte |
|---|---|---|
| Édition en direct | Modifier le Markdown mis en forme | Se ferme pour laisser toute la largeur à l’éditeur |
| Code source | Afficher la syntaxe et condenser les longues images Base64 en libellés | S’ouvre du même côté que la dernière fois |
| Rétablir ou fermer l’aperçu | Conserver le mode d’édition | Le choix reste en vigueur pendant la saisie |
| `Ctrl / ⌘ + E` | Basculer entre édition et lecture pleine page | Indépendant du choix entre édition en direct et code source |

Si vous cliquez sur un mode pendant qu'une méthode de saisie est en cours de rédaction, l'éditeur attend que le candidat soit validé ou annulé, puis change automatiquement.

Cliquez sur la ligne vide sous un tableau rendu pour continuer à modifier le document. La saisie conserve la ligne vide nécessaire pour séparer le tableau de la prose.

En édition en direct, une image chargée au-dessus de la ligne active ne fait pas disparaître le curseur.

L'aperçu fractionné conserve de l'espace pour les images locales inchangées lors des modifications de texte. Lorsque le nombre d’images ou la largeur des colonnes change, il utilise la nouvelle mise en page au lieu de réutiliser l’ancienne taille.

Pour le Markdown standard, cliquez sur Insérer une vidéo à côté de l'icône de l'image (sous Plus de formats lorsque l'espace est limité). Choisissez ou déposez un MP4 ou WebM dans le fichier local, ou collez une URL de vidéo HTTPS directe dans le lien en ligne, puis sélectionnez Insérer une vidéo. Vous pouvez également déposer une vidéo locale directement dans l'éditeur. Les chemins relatifs sont préférés ; les fichiers en dehors du dossier de documents peuvent être référencés pour cette session ou explicitement copiés sur `assets`. Les vidéos se chargent uniquement par clic en lecture, en aperçu fractionné et en montage en direct. Chaque carte d'édition en direct autonome peut exposer sa source sans changer l'ensemble de l'éditeur. Les modifications non liées préservent l’état, la position et le volume de la lecture. La lecture dépend des codecs du système ; utilisez le lecteur système si un clip local ne peut pas être lu en ligne. Insérez les pages de la plateforme sous forme de liens ordinaires. Les références `<video src>` simples de style Typora sont reconnues et les exportations ne collectent pas de vidéos.

L'édition en direct réutilise la mise en page existante lorsque cela est possible. Passer à la cellule suivante après avoir modifié le texte brut dans un grand tableau actualise uniquement cette cellule ; le formatage complexe utilise toujours un rendu de tableau complet.

Le changement de mode préserve le contenu, la sélection et l'historique des annulations. L'application mémorise le mode et la mise en page ; quitter et rentrer dans l'édition conserve les choix manuels. Cliquer à nouveau sur un bouton de mode réapplique son comportement d'aperçu automatique. Inversez l’orientation de division ou faites glisser le séparateur pour ajuster la largeur des volets.

## Fonctionnalités en détail

**Sélection du modèle AI :** actualisez les modèles dans les paramètres AI pour sélectionner les modèles compatibles nouvellement répertoriés sans attendre une version. Les départs à la retraite connus affichent une date ; La commutation en un clic nécessite un remplacement répertorié pour les informations d’identification actuelles. Un échec d’actualisation ne modifie pas votre sélection et une erreur explicite d’indisponibilité du modèle ne renvoie pas automatiquement votre texte.

Sélectionnez du texte dans les paragraphes ou les éléments de la liste, puis cliquez avec le bouton droit et choisissez l'une des huit couleurs. Seuls les mots sélectionnés dans chaque passage sont mis en évidence. Cliquez sur un surlignage individuel pour le recolorer ou le supprimer ; les titres en surbrillance ont un point correspondant dans le contour de la barre latérale. Les faits saillants sont stockés localement par chemin de document, jamais dans le fichier Markdown, le package de documents, l'impression ou l'exportation. Les correspondances incertaines après les modifications sont proposées pour un réancrage manuel. Déplacer ou renommer un fichier ne migre pas ses surbrillances.

Les exportations rendues telles que Word, PDF et HTML stylisé s'arrêtent si une image locale ne peut pas être lue. Vérifiez le chemin, l'emplacement et les autorisations de lecture, puis exportez à nouveau sans rouvrir le document. « Document de package avec images » signale toujours explicitement les ressources manquantes sans promettre une utilisation complète hors ligne.

Auto, Anglais (États-Unis) et Anglais (Royaume-Uni) sont répertoriés directement dans le sous-menu Vérification orthographique. Cliquez sur un élément pour le sélectionner ; le dictionnaire actuel est vérifié, sans liste déroulante.

Plus → La vérification orthographique regroupe les fautes d'orthographe, la langue du dictionnaire et l'effacement du dictionnaire personnel. Exporter et Imprimer restent dans les actions de lecture de la page (le menu d'actions du document dans des fenêtres étroites), sans entrées en double dans Plus. Ctrl / ⌘ + P reste disponible.

Les équations de titre conservent les indices, les exposants et les fractions dans le plan de lecture, le plan d'édition et le `[TOC]` en ligne. La recherche accepte le texte source de la formule ; les ancres de section existantes et le contenu du document restent inchangés.

V3.1.0 préserve les formules `\(...\)`, `\[...\]`, `$...$` et `$$...$$` collées à partir de texte enrichi et rend les formules avec des barres de table échappées cohérentes lors de la lecture et de l'édition en direct.

Le collage de texte riche mixte évite les délimiteurs mathématiques imbriqués et peut utiliser un Markdown alternatif vérifié à partir du presse-papiers sans réécrire les fichiers existants.

Les grands tableaux restent rendus en mode direct. Cliquez sur une cellule pour la modifier en ligne ; Modifier la source de la table ouvre explicitement le Markdown.

Les autres occurrences du texte sélectionné utilisent un soulignement subtil et ne font pas partie de la sélection.

Le suivi du plan de lecture fusionne les événements de défilement par image, mesure uniquement une sélection limitée de titres et met à jour uniquement les sections actives modifiées. Les régressions du navigateur couvrent l'optimisation ; le comportement natif d'Ubuntu nécessite toujours une vérification au niveau de l'appareil.

### Édition en direct et code source

La reconstruction du 30/10/2026 de v3.0.2 corrige les fausses invites d'installation et de réparation pour les EXE portables, le chevauchement d'en-tête depuis l'ouverture de la barre latérale et le positionnement de l'aperçu pour les mouvements de curseur sur la même ligne et les blocs de code longs. Les mises à jour portables proposent des téléchargements EXE portables manuels sans nécessiter d'installation. Téléchargez à nouveau cette reconstruction de même version ; enregistrez les documents et quittez complètement l'ancien processus avant de l'installer ou de le lancer, afin que la gestion d'une seule instance ne ramène pas l'ancienne fenêtre.

Cette reconstruction exclut également les boîtes de dialogue d'exportation et les arrière-plans appartenant à l'application du système de secours d'impression PDF, préservant ainsi le contenu du document et ses composants HTML légitimes.

La reconstruction du 2026-10-29 de v3.0.2 corrige le parcours des vignettes de l'éditeur lorsque les widgets rendus changent de longueur, préservant ainsi le contenu du document, l'historique des annulations et les protections IME.

- La lecture et l'édition reprennent dans la fenêtre actuelle dans les deux sens, en utilisant des ancres de bloc source au lieu d'une ancienne position d'édition. Le contenu non enregistré et l'historique des annulations sont préservés.
- Un plan d'édition pliable offre une recherche de titre, des vues arborescentes/plates et une navigation dans les chapitres. Il commence fermé et recouvre la page sans réduire la largeur de l'éditeur.
- Le déclencheur de plan dispose d'un espace dédié dans l'en-tête le plus à droite, gardant l'historique des versions et les contrôles de fermeture d'aperçu accessibles dans les deux sens.
- Les titres, la prose, l'emphase, les listes, les citations, les tâches, le code et les tableaux s'affichent dans la zone d'édition. Le menu de style texte propose de la prose et H1 à H6.
- Cliquez, sélectionnez et tapez à l'intérieur des cellules du tableau et du code sans développer un bloc entier dans la source. Le code conserve son arrière-plan et les contrôles de bloc apparaissent au survol ou au clavier.
- Afficher la source / Retour à la vue rendue fonctionne sur des blocs individuels. Une syntaxe complexe ou inachevée conserve une source de secours modifiable.
- La sélection du graphique entier utilise une bordure de carte sans barres de couleurs parasites en haut/gauche ; la mise en surbrillance du texte source et la copie, la suppression et l'annulation du graphique restent disponibles.
- Annulation/rétablissement partagé, saisie IME, raccourcis de formatage, sélections multiples, recherche/remplacement et collage de texte enrichi à partir de pages Web ou de Word.
- L'édition en direct n'est pas une promesse de prise en charge complète du WYSIWYG pour chaque extension Markdown : du texte brut, une syntaxe complexe et une prose surdimensionnée utilisent le repli de la source.

### Tableaux, images et pièces jointes

- Le concepteur de tableaux visuels prend en charge les modifications et l'ordre des lignes/colonnes, l'alignement et les largeurs des colonnes. Les cellules sur place peuvent être vidées et modifiées à nouveau.
- En édition en direct, faites un clic droit sur une cellule pour insérer une ligne au-dessus ou en dessous, ajouter une colonne à gauche ou à droite, ou supprimer la ligne ou la colonne active. La ligne d’en-tête et la dernière colonne restante sont protégées. Chaque opération s’annule en une étape.
- Dans les longs tableaux, l’en-tête reste visible et la ligne et la colonne actives sont mises en évidence. Un clic droit sur une ligne de données permet de la dupliquer ou de la déplacer vers le haut ou le bas. Chaque action peut être annulée.
- Mettez en surbrillance plusieurs lignes de prose en une seule modification à l'aide du HTML `<mark>` portable, ou désactivez un ancien `==highlight==`. Les annotations de lecture personnelles restent privées et ne modifient pas le document.
- L'édition en direct affiche également une seule paire `<mark>…</mark>` sur les lignes du même paragraphe. Le mode source conserve les balises et les sauts de ligne d'origine.
- La mise en surbrillance laisse les formules, le code, les éléments préliminaires et les identifiants de notes de bas de page intacts. Sélectionnez l’étiquette complète pour mettre en surbrillance un lien de référence de raccourci. Pour supprimer seulement une partie d'un surlignage, sélectionnez ces mots et cliquez à nouveau sur Surligner ; les surbrillances restantes et la mise en forme en gras sont conservées.
- L'ancien `==highlights==` sur les sauts de ligne souples peut également être partiellement effacé. La mise en évidence de mots gras ou italiques dans une phrase préserve les deux styles chez le lecteur. Basculez à nouveau une étiquette de référence complète pour effacer sa surbrillance sans changer sa cible.
- L'édition en direct préserve les plages de parcours de la mise en page d'origine lors de la réutilisation de blocs de remplacement dont les longueurs changent, sans réécrire le texte, annuler l'historique ou passer automatiquement en mode source.
- Collez des tableaux de texte TSV ou HTML classiques avec des cellules vides, l'alignement et l'annulation étant conservés. Les cellules fusionnées non prises en charge ou les tableaux multimédias complexes sont rejetés avec retour au lieu d'écraser le contenu.
- Utilisez des pièces jointes locales, des URL en ligne, des images de référence ou des images Base64 intégrées. Ajustez la taille, l'alignement et les lignes d'images, y compris les images à l'intérieur des tableaux.
- Les charges utiles d'images Base64 longues apparaissent sous forme d'étiquettes de format/taille, même en mode source. Seul leur affichage est condensé ; la copie et l'enregistrement préservent les données complètes de l'image.
- Les images sont par défaut dans le répertoire `assets` du document. Le stockage intégré, PicGo Cloud, le serveur PicGo local et PicGo CLI sont facultatifs ; les téléchargements ayant échoué reviennent à la pièce jointe locale enregistrée.
- Dans v3.0.2, « Enregistrer le brouillon de configuration » conserve les chemins CLI et les préférences HTTP hors ligne lors de la fermeture et du redémarrage, sans modifier les paramètres de téléchargement actif ni télécharger une image de test. Vérifiez avec succès le téléchargement, puis choisissez explicitement « Enregistrer et activer » pour appliquer la configuration.
- v3.0.2 réduit l'attente d'inactivité après les téléchargements CLI gérés et affiche les phases ainsi que le temps écoulé ; la vitesse de transfert dépend toujours du réseau et de l'hôte. Les téléchargements réussis utilisent des URL en ligne tout en conservant les sauvegardes `assets`. Les téléchargements échoués et les images insérées avant l'activation de l'hébergement conservent les références locales ; les images existantes ne sont jamais automatiquement téléchargées.
- Dans v3.0.2, la connexion PicGo CLI vérifie d'abord l'autorisation existante et affiche des phases distinctes d'autorisation du navigateur et de vérification de validité. La fermeture, l'annulation ou l'expiration du délai conservent le profil séparé. Utilisez « Réautoriser/changer de compte » pour changer de compte. La connexion seule ne valide pas les téléchargements ni n'active l'hébergement ; tester et enregistrer explicitement.
- CLI « Vérifier les paramètres de téléchargement » utilise automatiquement une image de test intégrée ; aucune sélection d'image n'est nécessaire. Le succès vous invite à « Enregistrer et activer ». Annuler ou Échapper laisse le téléchargement désactivé, avec un statut non enregistré bien visible et une sauvegarde manuelle disponible pendant que la vérification reste valide.
- La préparation CLI affiche les octets/pourcentages de téléchargement réels, les étapes et le temps écoulé. L'installation des dépendances utilise un indicateur d'activité plutôt qu'un pourcentage global simulé. Les chemins d’accès manuels aux exécutables se trouvent dans les paramètres avancés réduits.
- PicGo CLI fonctionne à la demande sans serveur en arrière-plan. « Préparer automatiquement la CLI » télécharge les versions épinglées à partir des sources officielles Node.js/npm après confirmation, les vérifie et les installe en privé sans modifier la configuration du système Node.js, PATH ou npm. Windows x64, macOS Intel/Apple Silicon et Linux x64 sont pris en charge ; Internet et plusieurs centaines de Mo d'espace libre sont nécessaires. Connectez-vous ensuite à PicGo Cloud via la CLI dans votre navigateur (un profil distinct préserve les paramètres existants) ou sélectionnez une CLI `config.json` configurée de manière fiable ; le blanc réutilise le `~/.picgo/config.json`. D'autres hôtes peuvent toujours être configurés avec `picgo set` / `picgo use`. La détection de version ne peut pas permettre le téléchargement : téléchargez explicitement le PNG de test intégré, obtenez une URL valide, puis enregistrez dans les 10 minutes. L'image de test reste sur l'hôte jusqu'à ce que vous la supprimiez. Les chemins CLI absolus existants sont pris en charge, y compris Windows `picgo.cmd` sans arguments de commande. Les téléchargements réels exécutent toujours `picgo upload` ; HTTPS est requis par défaut. Dans v3.0.2, les hôtes HTTP nécessitent une confirmation, une revérification et une sauvegarde explicites des risques « Autoriser les URL d'images HTTP ». Les URL ne sont jamais mises à jour silencieusement. Les téléchargements réussis insèrent l'URL d'origine tout en conservant les sauvegardes locales, et les échecs préservent les ressources locales sans tentatives. Les images locales existantes ne sont pas téléchargées automatiquement. v3.0.2 mémorise les composants préparés de manière indépendante, les redécouvre après la fermeture des paramètres ou le redémarrage, et reconnaît les composants hérités complets sans activer automatiquement les téléchargements.
- Portable Markdown intègre les images locales prises en charge dans une nouvelle copie sans modifier l'original ni supprimer les pièces jointes. Les références en ligne, manquantes ou complexes arrêtent l'exportation avec retour.

### 41 types de graphiques et 95 modèles de formules

Les graphiques prennent en charge une visionneuse agrandie en mode lecture, un aperçu fractionné et l'éditeur en direct. Cliquez sur Agrandir le graphique, faites défiler ou utilisez +/- pour zoomer et faites glisser pour effectuer un panoramique ; Ajuster à la fenêtre et Taille réelle réinitialisent la vue. Les diagrammes Mermaid en mode lecture s'ouvrent également au clic ; les graphiques de données conservent leurs interactions de légende. Appuyez sur Échap pour fermer. L'affichage ne modifie pas le contenu du document, la configuration du graphique ou les dimensions d'exportation.

Les diagrammes de Gantt conservent leur fenêtre de planification : les marqueurs hors de portée actuels n'étirent pas le canevas et ne masquent pas le contenu du diagramme dans les vues ajustées et en taille réelle.

La composition des enregistrements d'édition en direct démarre sans mettre immédiatement à jour la vue de l'éditeur ni réinitialiser la sélection native. La première transaction d'entrée native adopte cet état et le rendu reprend après la validation. Les mises à jour non essentielles de la mise au point, de l'orthographe, de l'équation, de l'image et du diagramme attendent la fin de la composition. Les paramètres de l'éditeur imbriqué sont relus dans l'ordre et la suppression annule les rappels obsolètes. Les blocs de code, la saisie croisée, le glissement et le changement de mode protègent également la première clé phonétique. L'interruption signalée de la fenêtre candidate macOS a été confirmée comme étant corrigée par l'utilisateur sur son appareil ; d'autres combinaisons OS/IME nécessitent toujours des tests de régression continus.

Les équations en direct ne disparaissent plus après 300 000 caractères du document et ne s'arrêtent plus après 256 équations. Les documents volumineux sont numérisés localement dans un outil de travail en arrière-plan et les équations visibles sont composées en petits lots. Choisir Live restaure les équations rendues ; Plus → Affichage de l'équation → Source de l'équation et l'action source de chaque équation restent disponibles. La source de secours pour d’autres blocs complexes et les limites de sécurité de la syntaxe des équations restent inchangées.

- 22 types Mermaid + 19 graphiques de données ECharts : organigrammes, diagrammes de séquence, diagrammes de Gantt, cartes mentales, graphiques à barres/lignes, diagrammes circulaires, histogrammes, cartes thermiques de calendrier et plus encore.
- Les types courants permettent l'édition de canevas ou de tables de données ; la syntaxe complexe conserve l'édition et l'aperçu de la source. Les organigrammes incluent des parallélogrammes d’entrée/sortie.
- Les graphiques s'affichent directement dans l'éditeur. Modifier le graphique/Afficher la source met à jour le moteur d'origine et la clôture Markdown.
- 95 modèles d'équations couvrent les mathématiques, la physique et la chimie, avec des structures visuelles, des paramètres, une sortie en ligne/affichage/numérotée et un rendu KaTeX/mhchem local.
- Les exemples intégrés sont organisés par catégorie. Le sélecteur actuel et les exemples définissent les modèles pris en charge ; toutes les configurations graphiques avancées ne peuvent pas être converties en une forme visuelle.

### Lecture et gestion des documents

Choisissez parmi huit couleurs de surbrillance de lecture : jaune, vert, violet, cobalt, orange, cerise, cyan et graphite. Les surbrillances et les points de titre utilisent des couleurs correspondantes sans modifier le fichier Markdown.

La barre latérale se souvient automatiquement de son dernier état développé ou réduit et le restaure avant la première peinture, sans paramètres supplémentaires ni animation de réduction. L'aperçu fractionné suit le curseur à une hauteur relative similaire ; Le défilement manuel de l'aperçu s'interrompt jusqu'à la prochaine interaction de l'éditeur.

- Plans de documents consultables et pliables, recherche de documents, zoom, huit couleurs d'accent, thèmes clairs/sombres et interfaces chinois/anglais.
- Les paramètres corporels et mathématiques contrôlent indépendamment le style du corps, la taille de l’équation et quatre préréglages d’espacement des lignes du corps. Aperçu avant d'enregistrer ou d'annuler pour restaurer ; Le code en ligne utilise un arrière-plan neutre sensible au thème lors de la lecture et de l'édition en direct.
- Le même panneau propose un retrait de première ligne (aucun ou deux caractères) et un espacement des paragraphes (compact, standard ou lâche). Ces préférences locales n'insèrent jamais d'espaces ou de lignes vides dans le fichier.
- Pour enregistrer l'alignement dans le fichier, placez le curseur en prose ou sélectionnez plusieurs paragraphes. Ouvrez l'alignement des paragraphes après les graphiques dans la barre d'outils pour aligner à gauche, au centre, à droite ou effacer l'alignement. Lorsque la barre d'outils est trop étroite, les mêmes actions apparaissent dans Plus de formats. Annuler en une seule étape. Les titres, listes, guillemets, tableaux et blocs de code sont ignorés. D'autres lecteurs Markdown peuvent ignorer le marqueur d'alignement ; la prose, l'emphase et les liens restent réguliers dans Markdown.
  Les équations affichées sont ignorées. Si l'éditeur ne peut pas vérifier les limites de la formule, il laisse le document inchangé et explique pourquoi.
- Les contrôles de l'éditeur pour l'alignement, la couleur, la largeur des colonnes, les mathématiques et les diagrammes incluent de brèves notes sur les autres visualiseurs. Avant de partager, utilisez Plus → Outils de document → Vérifier → Vérifier le document pour voir quelles extensions prises en charge votre document utilise et à quelle fréquence. Les notes de compatibilité ne sont pas des erreurs et ne modifient pas le document.
- Windows Afficher dans le dossier sélectionne le chemin complet du fichier sans deviner la cible à partir des titres de fenêtres du même nom.
- Les listes de documents affichent le nom sans son extension sur la première ligne et un badge de type ainsi qu'un emplacement sur la seconde, distinguant TextPack, TextBundle et Markdown ordinaire. Les longs chemins se tronquent sans cacher le badge ; survolez pour voir les noms et chemins complets. Les fichiers réels ne sont jamais renommés.
- Récents, Favoris et un explorateur de dossiers. Prise en charge récente de l'épinglage, de la commande et de la suppression de la multi-sélection `Ctrl / ⌘`. `Shift + click` sélectionne une plage inclusive ; `Ctrl / ⌘ + Shift + click` ajoute une gamme à la sélection. La suppression d'enregistrements ne supprime pas les fichiers.
- Récent conserve 100 fichiers non épinglés, ainsi que vos épingles. Le champ sous les onglets recherche les noms de fichiers et le texte enregistré dans la liste active ; le changement d'onglet applique la même requête à la nouvelle liste. Les recherches restent locales et n’ouvrent pas de documents ni ne chargent de pièces jointes de package.
- La bibliothèque et le plan du document partagent une fine barre de défilement qui s'estompe lorsque le pointeur s'éloigne et s'éclaircit lors du survol ou de la navigation au clavier, sans déplacer le texte de la liste.
- La recherche n'est pas sensible à la casse : nom de fichier exact (extension facultative), préfixe du nom de fichier, autres correspondances de nom de fichier, puis correspondances de contenu uniquement. Les égalités conservent leur ordre de liste. L'effacement de la requête restaure la liste et les groupes de broches d'origine.
- Supprimer des récents efface uniquement un enregistrement. Pour déplacer un document local vers la corbeille du système, cliquez dessus avec le bouton droit, choisissez Supprimer le fichier local… et confirmez son chemin complet. Les pièces jointes séparées ne sont pas touchées. La suppression groupée et les dossiers TextBundle ne sont pas pris en charge.
- Les listes longues affichent uniquement les lignes proches de la fenêtre. Les correspondances de contenu apparaissent par lots et peuvent être ouvertes avant la fin de l'analyse.
- La suppression groupée utilise une boîte de dialogue de confirmation intégrée à l'application compatible macOS à partir de la barre d'outils, du menu contextuel ou de la touche Suppr. Annuler préserve la sélection ; les échecs peuvent être réessayés sans affecter les favoris ou le document non enregistré.
- Renommer, Enregistrer sous, versions historiques et récupération après incident. Le contenu restauré entre d'abord dans l'éditeur et n'est écrit sur le disque qu'après l'enregistrement.
- Comparez les modifications apportées au disque avec les modifications en cours, enregistrez une copie séparée ou fusionnez manuellement au lieu d'écraser silencieusement les modifications d'une autre application.
- Mise en évidence différée et optimisations de l'aperçu pour les documents volumineux. Les aperçus fractionnés masqués arrêtent le rendu automatique et affichent un nouveau contenu une fois restaurés.
- Les documents volumineux n'entrent plus en mode sans échec en lecture seule en raison du nombre de caractères ou des images Base64 intégrées : la lecture, l'édition, la recherche, l'impression et l'exportation restent disponibles. La prose sans marqueur évite une analyse redondante ; la mise en page de la prose hors écran et la surbrillance du code sont différées, avec un chargement d'image paresseux. L'impression/exportation charge explicitement des images complètes. Les documents volumineux et complexes peuvent encore prendre du temps ; l'ouverture ne tronque ni ne réécrit jamais la source.
- L'ouverture du document affiche un indicateur lumineux dans la zone de lecture après 300 ms, avec un indice d'attente supplémentaire après 3 secondes. Il rapporte les étapes d'ouverture, de traitement et d'affichage sans pourcentages fabriqués. La page existante et la liste de fichiers restent visibles ; le rendu donne des résultats entre les étapes et le changement/fermeture de documents invalide les mises à jour obsolètes de l'interface utilisateur.

### Exportation et outils facultatifs

- TextPack/TextBundle utilisent le flux de travail ordinaire d'ouverture, d'édition et de sauvegarde, sans modes d'importation/édition directe séparés. Ouvrez `.textpack` via Ouvrir ; faites glisser un TextBundle, sélectionnez son répertoire `.textbundle` via le dossier Ouvrir, ou entrez le package dans le sélecteur de fichiers et sélectionnez son document texte. Ctrl/Command+S et la sauvegarde automatique de 10 secondes mettent à jour le package d'origine actuel.
- Pendant l'enregistrement du package d'origine, l'éditeur affiche «Sauvegarde du package…». Vous pouvez continuer à taper ; si l'écriture se termine avec des modifications plus récentes toujours dans l'éditeur, l'état vous indique qu'elles doivent encore être enregistrées.
- Si vous tapez pendant la préparation et que la sauvegarde manuelle s'arrête avant d'écrire, vous êtes invité à sauvegarder à nouveau. Le statut est également visible en mode lecture et vous indique quand un document précédent est encore en cours d'enregistrement.
- Les aperçus de packages chargent d’abord les images à proximité et réutilisent les lectures. Les candidats `srcset` locaux conservent une solution de repli `src` valide sur les écrans haute résolution ; l'impression/exportation matérialise des images hors écran. TextPack enregistre et bloque les données du package de flux de récupération et préserve les pièces jointes, les métadonnées et les vérifications de conflits.
- Document Check recherche les images à l'intérieur du package, y compris les pièces jointes ajoutées lors de la modification en cours. Dans le lecteur ou l'aperçu fractionné, accordez l'accès à côté d'une image en ligne bloquée pour l'actualiser également dans l'éditeur instantané. Sélectionnez plusieurs fichiers locaux ou collez plusieurs images fournies par le presse-papiers (jusqu'à 32 par action) ; ils sont insérés dans l'ordre avec une seule étape d'annulation.
- Le programme d'installation de Windows enregistre l'icône TextPack, double-cliquez sur la commande et sur le candidat Ouvrir avec ; Le remplacement de l'exécutable de l'éditeur seul ne met pas à jour ces enregistrements système, exécutez donc le nouveau programme d'installation. Les utilisateurs de la version portable peuvent explicitement choisir Plus → Définir comme application MD par défaut pour enregistrer les candidats et ouvrir les paramètres Windows. L'enregistrement ne s'exécute jamais automatiquement au démarrage ni ne remplace de force une application par défaut choisie.
- Enregistrer sous propose Markdown, TextBundle et TextPack, ainsi que du texte brut pour un document TXT actuel. Il utilise par défaut le format et l'extension actuels avant d'ouvrir la boîte de dialogue d'emplacement du système. Les sauvegardes Markdown ordinaires au même format ne forcent pas la collecte d'images ; Les copies TXT préservent le texte exact sans analyser la syntaxe de l'image. Les copies Markdown inter-dossiers rebasent toujours les références d'image prises en charge. L'édition ne continue dans la nouvelle copie qu'après succès ; l'annulation laisse le document actuel inchangé. Les copies de package à package conservent toutes les ressources et métadonnées tierces sans écraser une cible existante. Markdown (avec images) dans le panneau d'exportation crée une copie `.md + assets` ordinaire sans changer de document actuel ; Le document Pack (avec images) crée toujours un nouveau `.textpack`. Aucune des deux exportations ne modifie la source.
- Les révisions du package couvrent le texte, les images et les métadonnées. Les modifications externes interrompent la sauvegarde automatique et nécessitent une comparaison, une fusion explicite ou une copie complète. Les entrées ZIP inchangées et les octets `info.json` d'origine sont conservés ; Le répertoire enregistre en toute sécurité, remplace uniquement le texte et crée de nouvelles images sans supprimer les ressources existantes.
- La sauvegarde de récupération identifie le paquet d’origine et sa révision de départ. La copie initiale complète et les nouvelles pièces jointes restent dans `bundle-sessions`, dans le dossier de configuration, sans suppression automatique. Si l’original disparaît, vous pouvez restaurer le brouillon et enregistrer une copie complète sans recréer ni écraser l’original à votre insu. Limites : 64 espaces de travail, 2 GiB au total, 256 MiB par paquet, 64 MiB de texte et 25 MiB par image. Le quota est aussi vérifié avant l’insertion d’images. Dans un paquet de type dossier, si l’écriture du texte échoue après l’ajout des pièces jointes, l’application signale l’enregistrement partiel et conserve les données de récupération.
- Les ressources en ligne nécessitent toujours une inscription et ne sont jamais téléchargées automatiquement. Les titres de plan sont analysés dans des conteneurs inertes, empêchant les images de titres de contourner le consentement lors de leur entrée dans l'éditeur. Les lectures d’images locales restent à l’intérieur de l’espace de travail contrôlé. La conversion préserve un seul BOM UTF-8 sans le dupliquer lors des sauvegardes ultérieures. Les destinations portables Markdown, Markdown avec images et d'exportation/copie de package ne peuvent pas se trouver dans le package d'origine actuel ou dans les espaces de travail gérés, et les liens symboliques/jonctions du répertoire de destination ne sont pas suivis ; sélectionnez directement le vrai répertoire. Le renommage direct du package et les exportations basées sur Pandoc ne sont pas encore pris en charge : fermez le document avant de le renommer dans le gestionnaire de fichiers, ou exportez le Markdown portable avant d'utiliser Pandoc. Les exportations ordinaires restent disponibles.
- L'historique des versions restaure le texte Markdown tout en conservant les pièces jointes et les métadonnées du package actuel ; il ne s’agit pas d’une restauration historique complète. Les lignes de base de récupération après incident et les nouveaux actifs sont conservés séparément dans l'espace de travail durable.
- Les images en ligne sont bloquées par défaut. Choisissez Charger les images une fois ou Toujours autoriser ce document, ou modifiez les documents par défaut et effacez les documents mémorisés dans Paramètres. Cette autorisation n'autorise pas les styles de réseau ou les graphiques. L'emballage normal ne télécharge jamais d'images externes.
- L'empaquetage et la conversion de format ne téléchargent jamais d'images distantes. Les ressources manquantes, hors package et non vérifiées sont signalées ; une disponibilité hors ligne complète n’est pas promise. Les images en ligne nécessitent un chargement explicite après l'ouverture d'un package. Les images Markdown ordinaires, de référence, HTML `img src` et de note de bas de page sont prises en charge ; les images réactives complexes telles que `srcset` ne sont pas encore prises en charge. Les conversions créent uniquement de nouvelles cibles et rejettent les chemins dangereux, les liens et les archives surdimensionnées. Pour conserver une image, cliquez dessus avec le bouton droit dans un lecteur de package ou un aperçu fractionné et confirmez le remplacement annulable. Pour une conversion groupée, choisissez Exporter → Pack document (avec images) → Enregistrer la copie TextPack hors ligne…. Seules les images raster HTTPS publiques sont récupérées ; les liens défaillants sont conservés et signalés, les images réactives complexes ne sont pas prises en charge et le document original reste inchangé.
- L'enregistrement hors ligne décode les images avant de remplacer les liens. Les images endommagées et les images dépassant les limites de décodage restent liées. L'enregistrement automatique du même texte n'interrompt pas une exportation groupée ; les modifications apportées au paquet source par un autre programme l'arrêtent toujours. Escape revient au panneau d'exportation après la confirmation ou demande l'annulation lors d'un téléchargement groupé.
- Jusqu'à ce que les ressources réseau soient autorisées dans la session package-document, les graphiques montrent que les styles source et potentiellement porteurs de réseau sont désactivés ; les styles de mise en page d'image ordinaires demeurent. L'activation restaure le rendu. L'impression et les exportations rendues demandent d'abord une autorisation. Cette stratégie de session uniquement ne réécrit jamais le document source.
- Un point d'entrée d'exportation fournit Word, HTML stylisé/non stylisé, PDF, PNG/JPEG haute résolution et Markdown portable.
- PDF préfère Edge / Chrome / Chromium installé, avec l'impression système comme solution de secours. Le Pandoc local en option ajoute EPUB, RTF, ODT, LaTeX et d'autres formats.
- Vérification orthographique de l'anglais hors ligne et dictionnaire personnel, ainsi que vérifications de documents, recherche de dossiers et remplacement par lots confirmé par aperçu.
- L'édition et la révision facultatives de l'IA utilisent votre fournisseur configuré et votre clé API. Sélectionnez le périmètre et confirmez l'envoi ; revoir et annuler le résultat. Les clés utilisent le stockage des informations d'identification du système, et non des documents ou des préférences ordinaires.

## Prise en charge de Markdown

| Catégorie | Syntaxe prise en charge |
|---|---|
| Texte | Gras, italique, barré, surlignage, couleur du texte, souligné, exposant, indice, code en ligne |
| Structure | H1–H6, Listes, tâches, citations, règles horizontales, blocs de code, tableaux, HTML et blocs pliables |
| Liens et ressources | Liens, liens de référence, images, notes de bas de page, table des matières autonome `[TOC]` |
| Équations et diagrammes | LaTeX, mhchem (Formules chimiques), `\tag{…}` (Numérotation des équations), Mermaid, ECharts |

L'aperçu s'appuie sur CommonMark/GFM avec des extensions telles que les faits saillants et les notes de bas de page. DOMPurify nettoie le HTML ; les scripts et URL dangereux ne sont pas conservés en tant que contenu exécutable. Les autres lecteurs peuvent différer dans leur prise en charge des couleurs, de la disposition des images, des équations et des graphiques.

Quillite prend en charge les caractères gras chinois simples tels que `**另一行（列）**的` sans réécrire la source. D'autres lecteurs peuvent afficher cette syntaxe littéralement.

## Confidentialité et accès au réseau

- La lecture, l'édition et le rendu d'équations ordinaires s'exécutent localement. Les images en ligne, les contrôles de mise à jour et les fonctionnalités cloud explicitement activées nécessitent une connexion réseau.
- Le commutateur d'amélioration du produit contrôle uniquement les rapports d'erreurs. Lorsqu'ils sont activés, les rapports incluent les erreurs de chemin d'accès, le type de système, la version et la région résolue par le serveur. Sa désactivation arrête le rapport d'erreurs.
- Les rapports d'activité quotidiens anonymes s'exécutent de manière indépendante, au maximum une fois par installation et par jour, avec un identifiant d'installation, une version, un type de système et une architecture. Le serveur stocke un hachage d'identifiant irréversible et une région résolue, et non l'adresse IP source. Les documents, noms, chemins, coordonnées et actions spécifiques sont exclus.
- Les commentaires envoient uniquement le contenu saisi par l'utilisateur, les captures d'écran explicitement téléchargées, les coordonnées facultatives et les versions de l'application/du système. Le serveur enregistre son adresse IP et sa région de demande pour les administrateurs ; le document actuel n'est pas automatiquement joint.
- Les demandes d'IA confirmées sont adressées au fournisseur sélectionné ; Les téléchargements d’hébergement d’images suivent le mode de stockage choisi. Vérifiez les politiques de confidentialité et de facturation de chaque fournisseur avant utilisation.

## Captures d’écran

Captures d'écran d'exemples de documents dans la version 3.5.0. Les images s’adaptent au thème clair ou sombre de votre navigateur.

Édition en direct : saisissez directement des paragraphes, des listes et des tableaux formatés.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/fr/dark/04-live-editor.png">
  <img src="../../screenshots/readme/fr/04-live-editor.png" alt="v3.5.0 · Lecture et édition">
</picture>

| Écran d'accueil | Vue lecture |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/fr/dark/01-home.png"><img src="../../screenshots/readme/fr/01-home.png" alt="v3.5.0 · Écran d'accueil"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/fr/dark/02-reader.png"><img src="../../screenshots/readme/fr/02-reader.png" alt="v3.5.0 · Vue lecture"></picture> |

Le mode Source restaure l’aperçu fractionné. Vous pouvez échanger les deux volets.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/fr/dark/03-split-editor.png">
  <img src="../../screenshots/readme/fr/03-split-editor.png" alt="v3.5.0 · Code source et aperçu">
</picture>

La [galerie de captures d’écran](../../screenshots/README.md#français) présente les thèmes clair et sombre dans les 11 langues. Pour les commandes, consultez le guide de démarrage rapide.

## Développement en local

Installez Go 1.25, Node.js 22, Wails 2.13 et les dépendances système pour Wails. Exécutez les commandes suivantes à partir de la racine du référentiel :

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

Le point d’entrée principal intègre le frontend et le connecte au backend du bureau. Construisez le frontend avant d’exécuter les vérifications Go. Vous pouvez également créer un programme d'installation Windows sans publier de version. [main.go](../../main.go) · [Back-end de bureau](../../internal/desktop) · [Instructions de construction et de test](../../docs/testing.md) · [Créez le programme d'installation de Windows localement](../../RELEASING.md#local-windows-packaging)

## Documentation du projet

- [Disposition du référentiel et code source](../../docs/repository-layout.md) — Point d'entrée du bureau, modules backend, frontend, tests et outils de publication.

- [Journal des modifications](../../CHANGELOG.md) · [Notes détaillées pour la version 3.0.0](../../docs/releases/3.0.0-details.md)
- [Guide de contribution](../../CONTRIBUTING.md) · [Tests](../../docs/testing.md) · [Politique de sécurité](../../SECURITY.md)
- [Guide pour les assistants de codage IA](../../AGENTS.md) · [Manuel d'entretien (chinois)](../../docs/maintainer-guide.md) · [Guide de sortie](../../RELEASING.md)
- [Optimisations de mémoire, impression et vérification d'images sur la branche de développement](../../docs/resource-lifecycle.md)
- [Code source du site officiel](https://github.com/liuhang798/quillite-markdown-website)
- [Licence MIT](../../LICENSE)
