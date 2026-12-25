<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Lee, anota y edita archivos Markdown locales en una sola ventana.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Español</strong> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Descargar</a> · <a href="../../CHANGELOG.md">Historial de cambios</a> · <a href="../../screenshots/README.md#español">Capturas</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Informar de un problema</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.5.0"><img src="https://img.shields.io/badge/Quillite-v3.5.0-159A63" alt="v3.5.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

Quillite es un lector y editor de escritorio desarrollado con Go y Wails. Abre la carpeta de un proyecto, busca notas por nombre o contenido y pulsa `Ctrl / ⌘ + E` para editar lo que estás leyendo. No necesitas una cuenta ni subir tus documentos a la nube.

## Novedades · v3.5.0

Elige entre 11 idiomas para la interfaz. Retoma la lectura donde la dejaste, añade notas privadas a los resaltados y expórtalas por separado. Fija el índice al editar y salta a las coincidencias de búsqueda. Las tablas largas se desplazan con mayor fluidez y puedes eliminar filas o columnas con el botón derecho.

## Descarga

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

Las versiones para Windows y macOS no tienen firma digital. Es posible que el sistema muestre un aviso la primera vez que abras la aplicación. Descarga el instalador del sitio oficial.

## Primeros pasos

1. Abre un archivo `.md` o `.txt` y busca un título en el índice de la derecha para ir a esa sección. Selecciona texto para marcarlo de forma privada sin alterar el original.
2. Edita párrafos y tablas directamente en la vista en vivo o pasa al código fuente con vista previa en paralelo para ver la sintaxis. Guarda con `Ctrl / ⌘ + S`.
3. En la vista de lectura, elige Más → Leer en paralelo… para abrir un segundo documento. Desplázate por cada panel por separado. El de la derecha es de solo lectura y no se incluye en la exportación.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/es/dark/04-live-editor.png">
  <img src="../../screenshots/readme/es/04-live-editor.png" alt="Edición en vivo de párrafos y tablas (ejemplo de la v3.5.0)">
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

## Manual de uso

### Lectura, comparación y archivos adjuntos

Si Markdown alcanza el límite de pila del analizador, el lector muestra la fuente completa sin cambiar el archivo. En el esquema del editor, un título que alcanza este límite se muestra como texto; otros títulos mantienen su formato. Los dibujos SVG del portapapeles simples se pegan como PNG. Para mantener un vector original, guarde el SVG como un archivo e insértelo usando archivos adjuntos locales.

Si todo el esquema alcanza el límite del analizador, el esquema no estará disponible temporalmente, pero aún podrá editarlo. Volver a la ventana no permite que una lectura retrasada del disco reemplace las ediciones o guardados más recientes. Los archivos faltantes y el acceso de lectura denegado tienen avisos separados.

Volver arriba se mueve hacia el borde derecho cuando el contorno está contraído y le deja espacio nuevamente cuando se expande.

El próximo lanzamiento restaura una ventana normal o maximizada; el primer lanzamiento mantiene su tamaño predeterminado. Al abrir otro documento se mantiene el diseño de la ventana actual. Cambiar documentos mientras se prepara una exportación la cancela, por lo que el nombre y el contenido del archivo no pueden provenir de documentos diferentes.

**Imágenes de tabla:** haga clic en una imagen no vinculada en el modo de lectura para hacer zoom, use Tamaño real para inspeccionar los detalles y presione Esc para regresar. En la edición en vivo, use los controles de imagen para ver o cambiar el tamaño solo de esa imagen. Mantenga su relación de aspecto o deshaga un cambio de tamaño; la visualización nunca modifica el archivo.

**Leer al lado:** abra un documento, luego elija Más → Leer al lado… en el lector y elija un segundo archivo. También puede hacer clic derecho en un archivo en Recientes, Favoritos o Explorador y elegir Leer junto a la derecha. La referencia se carga solo después de la selección. Desplácese de forma independiente y arrastre el divisor (o enfóquelo y use las teclas de flecha). La referencia es de solo lectura y está excluida de guardar, imprimir y exportar. Ciérrelo con × para restaurar el contorno y el diseño anteriores.

**Lectura de traducción:** haga clic con el botón derecho en Traducir selección para enviar solo la selección a su servicio de IA configurado y leer la traducción al chino simplificado junto con el original. Para secciones o el documento completo, utilice Traducir uno al lado del otro y confirme antes de enviar. Detenga, reanude o reintente únicamente las secciones fallidas. Copie el resultado o guarde un nuevo `name.zh-CN.md` junto al original para que los archivos adjuntos sigan funcionando; la fuente nunca se sobrescribe. Un capítulo independiente mantiene los enlaces de referencia, las imágenes y las notas a pie de página que utiliza. Las fórmulas y definiciones de notas a pie de página permanecen en su forma original y no se envían al servicio de IA. Los archivos adjuntos no se copian.

Coloque un `<svg>…</svg>` sin formato independiente en Markdown para mostrar ilustraciones en lectura, vista previa dividida y edición en vivo. Utilice `width` y `viewBox` para el ancho y la relación de aspecto previstos. Utilice un bloque de código vallado para mostrar la fuente en su lugar.

El modo oscuro se restaura antes de pintar por primera vez. Linux espera a que la página esté lista antes de mostrar la ventana; Las solicitudes de activación de inicio de Linux/Windows esperan a que finalice el programa inicial. macOS conserva el comportamiento nativo de las ventanas y sigue la apariencia del sistema en el momento del inicio.

### Instalación y actualizaciones

- [qm.ssssa.cn](https://qm.ssssa.cn/) es el sitio web oficial y el único canal de actualización/descarga de la aplicación. GitHub aloja el código fuente, el historial de versiones y los archivos de cada compilación.
- La instalación de Windows muestra el destino final antes de la confirmación. Una carpeta ordinaria personalizada se trata como carpeta principal de un directorio de producto dedicado. Las actualizaciones reutilizan sólo un directorio de instalación validado; la desinstalación conserva los documentos del usuario.
- Los certificados formales de Windows Authenticode/Apple Developer ID no están configurados. SmartScreen o Gatekeeper pueden mostrar advertencias. Las actualizaciones o el acceso a archivos pueden requerir autorización según el sistema operativo; No se garantiza una experiencia sin problemas.
- Windows y macOS admiten descargas, verificación y actualizaciones dentro de la aplicación. Los usuarios de V3.0.0 pueden buscar actualizaciones para V3.5.0; utilice el instalador oficial completo cuando no se pueda aplicar una actualización de forma segura. Reemplazar una versión con la misma versión no activa una notificación de versión más nueva.
- Los nuevos lanzamientos aparecen en un banner sin abrir un cuadro de diálogo automáticamente. Descarte el banner para pausar los recordatorios automáticos durante siete días; Las comprobaciones manuales todavía están disponibles. Ábralo para ver las notas de las versiones perdidas y use Actualizar ahora cuando sea compatible, o abra el enlace de descarga oficial.

### Edición y guardado

Al salir del editor se recupera la posición de lectura anterior. Quillite también recuerda en el dispositivo la posición de hasta 100 documentos y reanuda la lectura si el archivo no ha cambiado. También se conserva la posición al cambiar el nombre del archivo en el editor.

En esta versión, al editar, abre el esquema con la flecha superior derecha y fíjalo a la derecha con la chincheta. Arrastra el separador para ajustar el ancho. El esquema permanece abierto al cambiar de sección. En ventanas estrechas se superpone al texto y al ampliar la ventana vuelve a quedar fijo.

Haz clic en un fragmento de la barra lateral para ir a la coincidencia. Filtra los resaltados por color y texto para volver al pasaje. En ventanas estrechas se muestran las herramientas habituales y las demás se agrupan en el menú de formato.

En esta versión, resalta texto en tablas, código y enlaces. También puedes resaltar encabezados de tabla, texto de varias celdas, texto HTML y secciones desplegadas. Se omiten las fórmulas, los diagramas y el contenido contraído, pero se conserva el texto que los rodea. Revisa los resaltados por sección, añade notas privadas, copia los extractos seleccionados o exporta todas las notas a un archivo Markdown aparte. Las anotaciones no aparecen al imprimir ni en las exportaciones habituales. La búsqueda lateral incluye los cambios sin guardar del archivo actual. Haz clic en «…» para ver más coincidencias. En la vista de lectura usa `Alt + ← / →` para retroceder o avanzar.

Antes de cambiar el nombre se comprueban los enlaces relativos habituales de la carpeta abierta sin modificarlos. En seguridad del documento puedes ver el espacio de recuperación de los paquetes y guardar las copias válidas con sus adjuntos.

1. Elija Abrir documento para leer un archivo o Nuevo documento para comenzar a editar. Ctrl / ⌘ + S guarda directamente en la ubicación mostrada, incluidos los documentos nuevos y guardados automáticamente. Utilice Guardar como o Ctrl / ⌘ + Shift + S para elegir un nombre o carpeta diferente.
2. Utilice Edición en vivo/Fuente en la parte inferior derecha del encabezado del editor. La siguiente tabla describe acciones de modo explícito.
3. Inserte tablas, imágenes, ecuaciones o gráficos desde la barra de herramientas; las acciones adicionales pasan a Más formato cuando el espacio es limitado.
4. Presione `Ctrl + S` (`⌘ + S` en macOS). El guardado automático se ejecuta cada 10 segundos durante la edición, pero detiene la sobrescritura automática cuando los cambios externos requieren resolución de conflictos.
5. Elija Exportar documento para ver las opciones de salida. La pantalla de inicio y la barra lateral inferior proporcionan ejemplos de gráficos, ecuaciones y formatos.

Los enlaces de texto/Markdown locales se resuelven en el directorio del archivo actual y se abren dentro de la aplicación, incluidos Unicode, espacios, directorios principales y anclajes de sección. Los enlaces web todavía utilizan el navegador predeterminado; Los objetivos faltantes dejan abierto el documento actual.

| Acción | Área de edición | Vista previa en paralelo |
|---|---|---|
| Edición en vivo | Edita el Markdown con formato | Se cierra para usar todo el ancho |
| Código fuente | Muestra la sintaxis y abrevia las imágenes Base64 largas con etiquetas | Se abre en el lado que elegiste la última vez |
| Restaurar o cerrar la vista previa | Mantiene el modo de edición | Se abre o se cierra por separado y se mantiene así al escribir |
| `Ctrl / ⌘ + E` | Alterna entre edición y lectura a pantalla completa | No cambia entre edición en vivo y código fuente |

Si hace clic en un modo mientras se está componiendo un método de entrada, el editor espera a que el candidato se confirme o cancele y luego cambia automáticamente.

Haga clic en la línea en blanco debajo de una tabla renderizada para continuar editando el documento. La escritura mantiene la línea en blanco necesaria para separar la tabla de la prosa.

En la edición en vivo, una imagen que se carga por encima de la línea activa no hace que el cursor desaparezca de la vista.

La vista previa dividida mantiene espacio para imágenes locales sin cambios durante las ediciones de texto. Cuando cambia el recuento de imágenes o el ancho de la columna, utiliza el nuevo diseño en lugar de reutilizar el tamaño anterior.

Para Markdown normal, haga clic en Insertar video al lado del ícono de imagen (en Más formatos cuando el espacio es limitado). Elija o suelte un MP4 o WebM en un archivo local, o pegue una URL de video HTTPS directa en un enlace en línea, luego seleccione Insertar video. También puedes colocar un video local directamente en el editor. Se prefieren caminos relativos; Se puede hacer referencia a los archivos fuera de la carpeta de documentos para esta sesión o copiarlos explícitamente a `assets`. Los videos se cargan solo al hacer clic en lectura, vista previa dividida y edición en vivo. Cada tarjeta de editor en vivo independiente puede exponer su fuente sin cambiar todo el editor. Las ediciones no relacionadas conservan el estado, la posición y el volumen de la reproducción. La reproducción depende de los códecs del sistema; utilice el reproductor del sistema si un clip local no puede reproducirse en línea. Inserte páginas de la plataforma como enlaces normales. Se reconocen referencias simples de `<video src>` estilo Typora y las exportaciones no recopilan videos.

La edición en vivo reutiliza el diseño existente siempre que sea posible. Pasar a la siguiente celda después de editar texto sin formato en una tabla grande actualiza solo esa celda; el formato complejo todavía utiliza una representación de tabla completa.

El cambio de modos conserva el contenido, la selección y el historial de deshacer. La aplicación recuerda el modo y el diseño; salir y volver a entrar en la edición conserva las opciones manuales. Al hacer clic nuevamente en un botón de modo, se vuelve a aplicar su comportamiento de vista previa automática. Cambie la orientación de división o arrastre el divisor para ajustar el ancho del panel.

## Funciones en detalle

**Selección de modelo de IA:** actualice los modelos en la configuración de IA para seleccionar los modelos compatibles recién enumerados sin esperar un lanzamiento. Los modelos con retirada anunciada muestran una fecha; El cambio con un solo clic requiere un reemplazo listado para las credenciales actuales. Una actualización fallida no cambia su selección y un error explícito de modelo no disponible no reenvía automáticamente su texto.

Seleccione texto en párrafos o elementos de lista, luego haga clic derecho y elija uno de los ocho colores. Sólo se resaltan las palabras seleccionadas en cada pasaje. Haga clic en un resaltado individual para cambiarle el color o eliminarlo; Los títulos resaltados tienen un punto coincidente en el contorno de la barra lateral. Los resaltados se almacenan localmente por ruta del documento, nunca en el archivo Markdown, paquete de documentos, impresión o exportación. Las coincidencias inciertas después de las ediciones se ofrecen para volver a anclarlas manualmente. Mover o cambiar el nombre de un archivo no migra sus resaltados.

Las exportaciones renderizadas, como Word, PDF y HTML con estilo, se detienen si no se puede leer una imagen local. Verifique la ruta, la ubicación y los permisos de lectura, luego exporte nuevamente sin volver a abrir el documento. "Empaquetar documento con imágenes" todavía informa explícitamente recursos faltantes sin prometer un uso completo sin conexión.

Automático, inglés (EE. UU.) e inglés (Reino Unido) aparecen directamente en el submenú Corrector ortográfico. Haga clic en un elemento para seleccionarlo; el diccionario actual está marcado, sin menú desplegable.

Más → El corrector ortográfico agrupa los errores ortográficos, el idioma del diccionario y la limpieza del diccionario personal. Exportar e Imprimir permanecen en las acciones de la página de lectura (el menú de acciones del documento en ventanas estrechas), sin entradas duplicadas en Más. Ctrl / ⌘ + P permanece disponible.

Las ecuaciones de encabezado conservan subíndices, superíndices y fracciones en el esquema de lectura, esquema de edición y `[TOC]` en línea. La búsqueda acepta el texto fuente de la fórmula; Los anclajes de sección existentes y el contenido del documento permanecen sin cambios.

V3.1.0 conserva las fórmulas `\(...\)`, `\[...\]`, `$...$` y `$$...$$` pegadas a partir de texto enriquecido y hace que las fórmulas con canales de tablas con escape sean consistentes durante la lectura y la edición en vivo.

El pegado de texto enriquecido mixto evita delimitadores matemáticos anidados y puede usar Markdown alternativo verificado desde el portapapeles sin reescribir archivos existentes.

Las tablas grandes permanecen representadas en modo en vivo. Haga clic en una celda para editarla en línea; Editar fuente de tabla abre el Markdown explícitamente.

Otras apariciones de texto seleccionado utilizan un subrayado sutil y no forman parte de la selección.

El seguimiento del esquema de lectura fusiona eventos de desplazamiento por fotograma, mide solo una selección limitada de títulos y actualiza solo las secciones activas modificadas. Las regresiones del navegador cubren la optimización; El comportamiento nativo de Ubuntu aún necesita verificación a nivel de dispositivo.

### Edición en vivo y código fuente

La reconstrucción del 30 de octubre de 2026 de v3.0.2 corrige mensajes falsos de instalación y reparación para EXE portátiles, la superposición de encabezados desde el abridor de la barra lateral y la posición de vista previa para movimientos del cursor en la misma línea y bloques de código largos. Las actualizaciones portátiles ofrecen descargas EXE portátiles manuales sin necesidad de instalación. Descargue esta reconstrucción de la misma versión nuevamente; guarde los documentos y salga por completo del proceso anterior antes de instalarlo o iniciarlo, de modo que el manejo de instancia única no recupere la ventana anterior.

Esta reconstrucción también excluye los cuadros de diálogo y fondos de exportación propiedad de la aplicación del respaldo de impresión del sistema PDF, preservando el contenido del documento y sus componentes HTML legítimos.

La reconstrucción del 29 de octubre de 2026 de v3.0.2 corrige el recorrido de mosaicos del editor cuando los widgets renderizados cambian de longitud, preservando el contenido del documento, deshacer el historial y las protecciones de IME.

- La lectura y la edición se reanudan en la ventana gráfica actual en ambas direcciones, utilizando anclajes de bloque de origen en lugar de una posición de edición anterior. Se conservan el contenido no guardado y el historial de deshacer.
- Un esquema de edición plegable ofrece búsqueda de encabezados, vistas planas/de árbol y navegación por capítulos. Comienza cerrado y se superpone a la página sin reducir el ancho del editor.
- El activador de esquema tiene un espacio dedicado en el encabezado más a la derecha, lo que mantiene accesibles los controles de cierre del historial de versiones y la vista previa en cualquier dirección dividida.
- Los títulos, la prosa, el énfasis, las listas, las citas, las tareas, el código y las tablas se muestran en el área de edición. El menú de estilo de texto ofrece prosa y H1–H6.
- Haga clic, seleccione y escriba dentro de las celdas de la tabla y codifique sin expandir un bloque completo al código fuente. El código conserva su fondo y los controles de bloque aparecen al pasar el cursor o al foco del teclado.
- Ver código fuente/Volver a la vista renderizada funciona en bloques individuales. La sintaxis compleja o inacabada mantiene una fuente alternativa editable.
- La selección de todo el gráfico utiliza un borde de tarjeta sin barras de color superior/izquierda perdidas; El resaltado del texto fuente y la copia, eliminación y deshacer de gráficos siguen estando disponibles.
- Deshacer/rehacer compartido, entrada de IME, accesos directos de formato, selecciones múltiples, buscar/reemplazar y pegar texto enriquecido desde páginas web o Word.
- La edición en vivo no es una promesa de soporte WYSIWYG completo para cada extensión Markdown: texto sin formato, cierta sintaxis compleja y prosa de gran tamaño utilizan fuentes alternativas.

### Tablas, imágenes y archivos adjuntos

- El diseñador visual de tablas admite cambios y ordenamiento de filas/columnas, alineación y anchos de columnas. Las celdas in situ se pueden vaciar y editar nuevamente.
- En la edición en vivo, haz clic derecho en una celda para insertar una fila arriba o abajo, añadir una columna a la izquierda o a la derecha, o eliminar la fila o columna actual. No se puede eliminar la fila de encabezado ni la única columna restante. Cada acción se puede deshacer en un paso.
- En las tablas largas el encabezado permanece visible y se resaltan la fila y la columna activas. Haz clic derecho en una fila de datos para duplicarla o moverla hacia arriba o abajo. Puedes deshacer cada acción.
- Resalte varias líneas de prosa en una edición utilizando HTML portátil `<mark>` o desactive un `==highlight==` heredado. Las anotaciones de lectura personales permanecen privadas y no modifican el documento.
- La edición en vivo también muestra un único par `<mark>…</mark>` en líneas del mismo párrafo. El modo fuente mantiene las etiquetas y los saltos de línea originales.
- El resaltado deja intactos las fórmulas, el código, el texto inicial y los identificadores de notas al pie. Seleccione la etiqueta completa para resaltar un enlace de referencia de acceso directo. Para eliminar solo una parte de un resaltado, seleccione esas palabras y haga clic en Resaltar nuevamente; se conservan los aspectos destacados restantes y el formato en negrita.
- El `==highlights==` heredado a través de saltos de línea suaves también se puede borrar parcialmente. Resaltar palabras en negrita o cursiva dentro de una oración preserva ambos estilos en el lector. Vuelva a alternar una etiqueta de referencia completa para borrar su resaltado sin cambiar su objetivo.
- La edición en vivo conserva los rangos transversales del diseño original al reutilizar bloques de reemplazo cuyas longitudes cambian, sin reescribir el texto ni deshacer el historial ni cambiar automáticamente al modo fuente.
- Pegue tablas de texto TSV o HTML normales con celdas vacías, manteniendo la alineación y deshacer. Las celdas combinadas no compatibles o las tablas de medios complejas se rechazan con comentarios en lugar de sobrescribir el contenido.
- Utilice archivos adjuntos locales, URL en línea, imágenes de referencia o imágenes Base64 incrustadas. Ajuste el tamaño, la alineación y las filas de imágenes, incluidas las imágenes dentro de las tablas.
- Las cargas útiles de imágenes Base64 largas aparecen como etiquetas de formato/tamaño incluso en el modo fuente. Sólo se condensa su exhibición; copiar y guardar conserva los datos completos de la imagen.
- Las imágenes están predeterminadas en el directorio `assets` del documento. El almacenamiento integrado, PicGo Cloud, el servidor PicGo local y PicGo CLI son opcionales; las cargas fallidas recurren al archivo adjunto local guardado.
- En v3.0.2, "Guardar borrador de configuración" mantiene las rutas CLI y las preferencias HTTP fuera de línea durante el cierre y el reinicio, sin cambiar la configuración de carga activa ni cargar una imagen de prueba. Verifique la carga con éxito, luego elija explícitamente "Guardar y habilitar" para aplicar la configuración.
- v3.0.2 reduce la espera inactiva después de las cargas de CLI administradas y muestra las fases más el tiempo transcurrido; La velocidad de transferencia aún depende de la red y el host. Las cargas exitosas utilizan URL en línea y conservan las copias de seguridad `assets`. Las cargas fallidas y las imágenes insertadas antes de habilitar el alojamiento mantienen las referencias locales; Las imágenes existentes nunca se cargan automáticamente.
- En v3.0.2, el inicio de sesión de PicGo CLI verifica primero la autorización existente y muestra fases separadas de autorización del navegador y verificación de validez. Cerrar, cancelar o finalizar el tiempo conserva el perfil separado. Utilice "Reautorizar/cambiar cuenta" para cambiar de cuenta. El inicio de sesión por sí solo no valida las cargas ni habilita el alojamiento; probar y guardar explícitamente.
- CLI "Verificar configuración de carga" utiliza automáticamente una imagen de prueba incorporada; no es necesaria ninguna selección de imágenes. El éxito le solicita que "Guardar y habilitar". Cancelar o Escapar deja la carga deshabilitada, con un estado destacado de no guardado y el guardado manual disponible mientras la verificación sigue siendo válida.
- La preparación de CLI muestra bytes/porcentaje de descarga real, etapas y tiempo transcurrido. La instalación de dependencia utiliza un indicador de actividad en lugar de un porcentaje general simulado. Las rutas ejecutables manuales se encuentran en la configuración avanzada contraída.
- PicGo CLI se ejecuta bajo demanda sin un servidor en segundo plano. “Preparar CLI automáticamente” descarga versiones fijadas de fuentes oficiales de Node.js/npm después de la confirmación, las verifica y las instala de forma privada sin cambiar la configuración del sistema Node.js, PATH o npm. Se admiten Windows x64, macOS Intel/Apple Silicon y Linux x64; Se requiere Internet y varios cientos de MB de espacio libre. Luego inicie sesión en PicGo Cloud a través de la CLI de su navegador (un perfil separado conserva la configuración existente) o seleccione una CLI `config.json` configurada de confianza; el espacio en blanco reutiliza `~/.picgo/config.json`. Aún se pueden configurar otros hosts con `picgo set` / `picgo use`. La detección de versión no puede permitir la carga: cargue explícitamente el PNG de prueba integrado, obtenga una URL válida y luego guárdelo en 10 minutos. La imagen de prueba permanece en el host hasta que la elimine. Se admiten las rutas CLI absolutas existentes, incluido Windows `picgo.cmd` sin argumentos de comando. Las cargas reales siempre ejecutan `picgo upload`; Se requiere HTTPS de forma predeterminada. En v3.0.2, los hosts HTTP requieren confirmación, reverificación y guardado de riesgos explícitos de "Permitir URL de imágenes HTTP". Las URL nunca se actualizan silenciosamente. Las cargas exitosas insertan la URL original mientras se mantienen las copias de seguridad locales, y las fallas preservan los activos locales sin reintentos. Las imágenes locales existentes no se cargan automáticamente. v3.0.2 recuerda los componentes preparados de forma independiente, los redescubre después de cerrar la configuración o reiniciar y reconoce los componentes heredados completos sin habilitar las cargas automáticamente.
- Portable Markdown incorpora imágenes locales compatibles en una nueva copia sin modificar el original ni eliminar archivos adjuntos. Las referencias en línea, faltantes o complejas detienen la exportación con comentarios.

### 41 tipos de gráficos y 95 plantillas de fórmulas

Los gráficos admiten un visor ampliado en modo de lectura, vista previa dividida y editor en vivo. Haga clic en Ampliar gráfico, desplácese o use +/− para hacer zoom y arrastre para desplazarse; Ajustar a ventana y Tamaño real restablecen la vista. Los diagramas Mermaid en modo lectura también se abren al hacer clic; Los gráficos de datos conservan sus interacciones de leyenda. Presione Esc para cerrar. La visualización no cambia el contenido del documento, la configuración del gráfico ni las dimensiones de exportación.

Los diagramas de Gantt conservan su ventana gráfica de programación: los marcadores de hoy fuera de rango no estiran el lienzo ni ocultan el contenido del gráfico en las vistas ajustadas y en tamaño real.

La composición de registros de edición en vivo comienza sin actualizar inmediatamente la vista del editor ni restablecer la selección nativa. La primera transacción de entrada nativa adopta este estado y la representación se reanuda después de la confirmación. Las actualizaciones de enfoque, ortografía, ecuaciones, imágenes y diagramas no esenciales esperan hasta que finalice la composición. Las configuraciones del editor anidado se reproducen en orden y la eliminación cancela las devoluciones de llamadas obsoletas. Los bloques de código, la entrada entre bloques, el arrastre y el cambio de modo también protegen la primera clave fonética. El usuario ha confirmado que la interrupción de la ventana candidata de macOS solucionada en su dispositivo; otras combinaciones de OS/IME aún requieren pruebas de regresión continuas.

Las ecuaciones activas ya no desaparecen al llegar a los 300.000 caracteres del documento ni se detienen después de 256 ecuaciones. Los documentos grandes se escanean localmente en un trabajador en segundo plano y las ecuaciones visibles se escriben en pequeños lotes. Al elegir Live se restauran las ecuaciones renderizadas; Más → Visualización de ecuaciones → La fuente de la ecuación y la acción de la fuente de cada ecuación permanecen disponibles. El recurso de reserva para otros bloques complejos y los límites de seguridad de la sintaxis de ecuaciones no se modifican.

- 22 tipos de Mermaid + 19 gráficos de datos ECharts: diagramas de flujo, diagramas de secuencia, diagramas de Gantt, mapas mentales, gráficos de barras/líneas, gráficos circulares, histogramas, mapas de calor de calendario y más.
- Los tipos comunes proporcionan edición de lienzos o tablas de datos; La sintaxis compleja conserva la edición y la vista previa del código fuente. Los diagramas de flujo incluyen paralelogramos de entrada/salida.
- Los gráficos se representan directamente en el editor. Editar gráfico/Ver código fuente actualiza el motor original y la valla Markdown.
- 95 plantillas de ecuaciones cubren matemáticas, física y química, con estructuras visuales, parámetros, salida en línea/pantalla/numerada y renderizado KaTeX/mhchem local.
- Los ejemplos integrados están organizados por categoría. El selector actual y los ejemplos definen las plantillas compatibles; No todas las configuraciones de gráficos avanzadas se pueden convertir a un formato visual.

### Lectura y gestión de documentos

Elija entre ocho colores de resaltado de lectura: amarillo, verde, violeta, cobalto, naranja, cereza, cian y grafito. Los puntos resaltados y de encabezado usan colores coincidentes sin cambiar el archivo Markdown.

La barra lateral recuerda automáticamente su último estado expandido o contraído y la restaura antes de pintarla por primera vez, sin configuraciones adicionales ni una animación de colapso. La vista previa dividida sigue el cursor a una altura relativa similar; El desplazamiento de vista previa manual detiene el seguimiento hasta la siguiente interacción del editor.

- Esquemas de documentos plegables y con capacidad de búsqueda, búsqueda de documentos, zoom, ocho colores de acento, temas claros/oscuros e interfaces chino/inglés.
- Los ajustes de cuerpo y matemáticas controlan de forma independiente el estilo del cuerpo, el tamaño de la ecuación y cuatro ajustes preestablecidos de espacio entre líneas del cuerpo. Vista previa antes de guardar o cancelar para restaurar; El código en línea utiliza un fondo neutral sensible al tema en la lectura y edición en vivo.
- El mismo panel ofrece sangría de primera línea (ninguno o dos caracteres) y espaciado entre párrafos (compacto, estándar o flexible). Estas preferencias locales nunca insertan espacios o líneas en blanco en el archivo.
- Para guardar la alineación en el archivo, coloque el cursor en prosa o seleccione varios párrafos. Abra Alineación de párrafos después de Gráficos en la barra de herramientas para alinear a la izquierda, al centro, a la derecha o borrar la alineación. Cuando la barra de herramientas es demasiado estrecha, aparecen las mismas acciones en Más formatos. Deshacer en un solo paso. Se omiten títulos, listas, citas, tablas y bloques de código. Otros lectores Markdown pueden ignorar el marcador de alineación; la prosa, el énfasis y los enlaces siguen siendo Markdown habituales.
  Se omiten las ecuaciones de visualización. Si el editor no puede verificar los límites de la fórmula, deja el documento sin cambios y explica por qué.
- Los controles del editor para alineación, color, ancho de columna, matemáticas y diagramas incluyen notas breves sobre otros visores. Antes de compartir, use Más → Herramientas de documentos → Verificar → Verificar documento para ver qué extensiones compatibles usa su documento y con qué frecuencia. Las notas de compatibilidad no son errores y no modifican el documento.
- Windows Mostrar en carpeta selecciona la ruta completa del archivo sin adivinar el destino de los títulos de las ventanas con el mismo nombre.
- Las listas de documentos muestran el nombre sin su extensión en la primera línea y una placa de tipo más la ubicación en la segunda, distinguiendo TextPack, TextBundle y Markdown ordinario. Los largos caminos se truncan sin ocultar el distintivo; Pase el cursor para ver los nombres completos y las rutas. Los archivos reales nunca cambian de nombre.
- Recientes, Favoritos y un explorador de carpetas. Soportes recientes para fijar, ordenar y eliminar la selección múltiple de `Ctrl / ⌘`. `Shift + click` selecciona un rango inclusivo; `Ctrl / ⌘ + Shift + click` añade una gama a la selección. La eliminación de registros no elimina archivos.
- Recientes conserva 100 archivos sin fijar, además de tus pines. El campo debajo de las pestañas busca nombres de archivos y texto guardado en la lista activa; Al cambiar de pestaña se aplica la misma consulta a la nueva lista. Las búsquedas permanecen locales y no abren documentos ni cargan archivos adjuntos de paquetes.
- La biblioteca y el esquema del documento comparten una barra de desplazamiento delgada que se desvanece cuando el puntero se aleja y se ilumina al pasar el cursor o al navegar con el teclado, sin cambiar el texto de la lista.
- La búsqueda no distingue entre mayúsculas y minúsculas: nombre de archivo exacto (extensión opcional), prefijo de nombre de archivo, otras coincidencias de nombres de archivo y luego coincidencias de solo contenido. Los empates mantienen el orden de su lista. Al borrar la consulta se restaura la lista original y los grupos de pines.
- Quitar de Recientes solo borra un registro. Para mover un documento local a la Papelera del sistema, haga clic derecho en él, elija Eliminar archivo local... y confirme su ruta completa. Los archivos adjuntos separados no se tocan. No se admiten la eliminación masiva ni las carpetas TextBundle.
- Las listas largas solo muestran filas cerca de la ventana gráfica. Las coincidencias de contenido aparecen en lotes y se pueden abrir antes de que finalice el análisis.
- La eliminación masiva utiliza un cuadro de diálogo de confirmación en la aplicación compatible con macOS desde la barra de herramientas, el menú contextual o la tecla Eliminar. Cancelar conserva la selección; los errores se pueden volver a intentar sin afectar a Favoritos o al documento no guardado.
- Cambiar nombre, guardar como, historial de versiones y recuperación de fallos. El contenido restaurado ingresa primero al editor y se escribe en el disco solo después de guardarlo.
- Compare los cambios del disco con las ediciones actuales, guarde una copia separada o fusione manualmente en lugar de sobrescribir silenciosamente los cambios de otra aplicación.
- Optimizaciones de resaltado y vista previa diferidas para documentos grandes. Las vistas previas divididas ocultas detienen la renderización automática y muestran contenido nuevo cuando se restauran.
- Los documentos grandes ya no entran en un modo seguro de solo lectura debido al recuento de caracteres o a las imágenes Base64 incrustadas: la lectura, edición, búsqueda, impresión y exportación siguen estando disponibles. La prosa sin marcadores evita análisis redundantes; El diseño de la prosa fuera de la pantalla y el resaltado del código se aplazan y la carga de imágenes es diferida. Imprimir/exportar carga explícitamente imágenes completas. Los documentos grandes y complejos aún pueden llevar tiempo; la apertura nunca trunca ni reescribe la fuente.
- La apertura del documento muestra un indicador ligero en el área de lectura después de 300 ms, con una pista de espera adicional después de 3 segundos. Informa etapas de apertura, procesamiento y visualización sin porcentajes fabricados. La página existente y la lista de archivos permanecen visibles; la renderización produce rendimientos entre etapas y cambiar/cerrar documentos invalida las actualizaciones obsoletas de la interfaz de usuario.

### Exportación y herramientas opcionales

- TextPack/TextBundle utiliza el flujo de trabajo normal de apertura, edición y guardado, sin modos separados de importación/edición directa. Abra `.textpack` a través de Abrir; arrastre un TextBundle, seleccione su directorio `.textbundle` a través de Abrir carpeta, o ingrese el paquete en el selector de archivos y seleccione su documento de texto. Ctrl/Comando+S y el guardado automático de 10 segundos actualizan el paquete original actual.
- Mientras se guarda el paquete original, el editor muestra "Guardando paquete...". Puedes seguir escribiendo; Si la escritura finaliza con ediciones más recientes aún en el editor, el estado le indica que aún es necesario guardarlas.
- Si escribe durante la preparación y el guardado manual se detiene antes de escribir, se le pedirá que guarde nuevamente. El estado también es visible en el modo de lectura y le indica cuándo todavía se está guardando un documento anterior.
- Las vistas previas de paquetes cargan primero las imágenes cercanas y reutilizan las lecturas. Los candidatos locales a `srcset` conservan un respaldo `src` válido en pantallas de alto DPI; imprimir/exportar materializa imágenes fuera de la pantalla. TextPack guarda y recupera datos de paquetes de secuencias de fallas y conserva archivos adjuntos, metadatos y comprobaciones de conflictos.
- Document Check busca imágenes dentro del paquete, incluidos los archivos adjuntos agregados durante la edición actual. En el lector o en la vista previa dividida, conceda acceso junto a una imagen en línea bloqueada para actualizarla también en el editor instantáneo. Seleccione varios archivos locales o pegue varias imágenes proporcionadas por el portapapeles (hasta 32 por acción); se insertan en orden con un solo paso de deshacer.
- El instalador de Windows registra el icono TextPack, hace doble clic en el comando y abre con candidato; reemplazar el ejecutable del editor por sí solo no actualiza estos registros del sistema, así que ejecute el nuevo instalador. Los usuarios de la versión portátil pueden elegir explícitamente Más → Establecer como aplicación MD predeterminada para registrar candidatos y abrir la Configuración de Windows. El registro nunca se ejecuta automáticamente al inicio ni reemplaza por la fuerza una aplicación predeterminada elegida.
- Guardar como ofrece Markdown, TextBundle y TextPack, además de texto sin formato para un documento TXT actual. El valor predeterminado es el formato y la extensión actuales antes de abrir el cuadro de diálogo de ubicación del sistema. Las copias de seguridad ordinarias del mismo formato Markdown no fuerzan la recopilación de imágenes; Las copias TXT conservan el texto exacto sin analizar la sintaxis de la imagen. Las copias Markdown entre carpetas aún cambian la base de las referencias de imágenes compatibles. La edición continúa en la nueva copia sólo después de tener éxito; la cancelación deja el documento actual sin cambios. Las copias de paquete a paquete conservan todos los recursos y metadatos de terceros sin sobrescribir un destino existente. Markdown (con imágenes) en el panel de exportación crea una copia normal de `.md + assets` sin cambiar el documento actual; El documento del paquete (con imágenes) aún crea un nuevo `.textpack`. Ninguna exportación cambia la fuente.
- Las revisiones de paquetes cubren texto, imágenes y metadatos. Los cambios externos pausan el guardado automático y requieren una comparación, una combinación explícita o una copia completa. Se conservan las entradas ZIP sin cambios y los bytes `info.json` originales; El directorio guarda de forma segura reemplaza solo el texto y crea nuevas imágenes sin eliminar los recursos existentes.
- La instantánea de recuperación identifica el paquete original y su versión de partida. La copia inicial completa y los adjuntos nuevos se conservan en `bundle-sessions`, dentro de la carpeta de configuración, sin borrado automático. Si falta el original, puedes recuperar el borrador y guardar una copia completa sin volver a crear ni sobrescribir el original en silencio. Se admiten hasta 64 espacios de trabajo y 2 GiB en total. El límite se comprueba también al insertar imágenes. Máximos: 256 MiB por paquete, 64 MiB de texto y 25 MiB por imagen. Si en un paquete de carpeta se guardan los adjuntos pero falla el texto, la aplicación avisa del guardado parcial y conserva los datos de recuperación.
- Los recursos en línea aún requieren suscripción voluntaria y nunca se descargan automáticamente. Los encabezados de los esquemas se analizan en contenedores inertes, lo que evita que las imágenes de los encabezados eludan el consentimiento al ingresar al editor. Las lecturas de imágenes locales permanecen dentro del espacio de trabajo controlado. La conversión conserva un único BOM de UTF-8 sin duplicarlo en guardados posteriores. Los destinos de exportación/copia de paquetes Markdown, Markdown con imágenes y portátiles no pueden estar dentro del paquete original actual o espacios de trabajo administrados, y no se siguen los enlaces simbólicos/uniones del directorio de destino; seleccione el directorio real directamente. El cambio directo de nombre de paquete y las exportaciones basadas en Pandoc aún no son compatibles: cierre el documento antes de cambiarle el nombre en el administrador de archivos o exporte Markdown portátil antes de usar Pandoc. Las exportaciones de renderizado ordinario siguen estando disponibles.
- El historial de versiones restaura el texto Markdown conservando los archivos adjuntos y los metadatos del paquete actual; no es una reversión histórica del paquete completo. Las líneas base de recuperación tras fallos y los nuevos activos se conservan por separado en el espacio de trabajo duradero.
- Las imágenes en línea están bloqueadas de forma predeterminada. Elija Cargar imágenes una vez o Permitir siempre este documento, o cambie los documentos predeterminados y borre los documentos recordados en Configuración. Este permiso no permite estilos de red o gráficos. El embalaje normal nunca descarga imágenes externas.
- El empaquetado y la conversión de formato nunca descargan imágenes remotas. Se informan recursos faltantes, fuera del paquete y no verificados; No se promete disponibilidad completa sin conexión. Las imágenes en línea requieren una carga explícita después de abrir un paquete. Se admiten imágenes Markdown ordinarias, de referencia, HTML `img src` y de notas al pie; Las imágenes responsivas complejas como `srcset` aún no son compatibles. Las conversiones crean únicamente nuevos objetivos y rechazan rutas inseguras, enlaces y archivos de gran tamaño. Para conservar una imagen, haga clic derecho en ella en un lector de paquetes o en una vista previa dividida y confirme el reemplazo que se puede deshacer. Para una conversión masiva, elija Exportar → Empaquetar documento (con imágenes) → Guardar copia TextPack sin conexión…. Sólo se obtienen imágenes rasterizadas HTTPS públicas; Los enlaces fallidos se conservan y se informan, no se admiten imágenes responsivas complejas y el documento original no se modifica.
- El guardado sin conexión decodifica las imágenes antes de reemplazar los enlaces. Las imágenes dañadas y las imágenes que superan los límites de decodificación permanecen vinculadas. Guardar automáticamente el mismo texto no interrumpe una exportación masiva; Los cambios en el paquete fuente realizados por otro programa aún lo detienen. Escape regresa al panel de exportación después de la confirmación o solicita la cancelación durante una descarga masiva.
- Hasta que se permitan recursos de red en la sesión de paquete-documento, los gráficos que muestran los estilos de origen y potencialmente portadores de red están deshabilitados; Los estilos de diseño de imágenes normales permanecen. Optar por restaurar el renderizado. La impresión y las exportaciones renderizadas solicitan permiso primero. Esta política de solo sesión nunca reescribe el documento fuente.
- Un punto de entrada de exportación proporciona Word, HTML con o sin estilo, PDF, PNG/JPEG de alta resolución y Markdown portátil.
- PDF prefiere Edge/Chromium/Chromium instalado, con la impresión del sistema como alternativa. El Pandoc local opcional agrega EPUB, RTF, ODT, LaTeX y otros formatos.
- Revisión ortográfica de inglés sin conexión y diccionario personal, además de revisión de documentos, búsqueda de carpetas y reemplazo por lotes confirmado con vista previa.
- La edición y revisión opcionales de IA utiliza su proveedor configurado y su clave API. Seleccione el alcance y confirme el envío; revisar y deshacer el resultado. Las claves utilizan el almacenamiento de credenciales del sistema, no documentos ni preferencias ordinarias.

## Compatibilidad con Markdown

| categoría | Sintaxis soportada |
|---|---|
| Texto | Negrita, cursiva, tachado, resaltado, color del texto, subrayado, superíndice, subíndice, código en línea |
| Estructura | H1–H6, Listas, tareas, citas, reglas horizontales, bloques de código, tablas, HTML y bloques plegables |
| Enlaces y recursos | Enlaces, enlaces de referencia, imágenes, notas a pie de página, índice independiente `[TOC]` |
| Ecuaciones y diagramas | LaTeX, mhchem (Fórmulas químicas), `\tag{…}` (Numeración de ecuaciones), Mermaid, ECharts |

La vista previa se basa en CommonMark/GFM con extensiones como resaltados y notas al pie. DOMPurify desinfecta HTML; Los scripts y las URL no seguros no se conservan como contenido ejecutable. Otros lectores pueden diferir en su compatibilidad con colores, diseños de imágenes, ecuaciones y gráficos.

Quillite admite espacios en negrita chinos simples como `**另一行（列）**的` sin reescribir la fuente. Otros lectores pueden mostrar esta sintaxis literalmente.

## Privacidad y uso de la red

- La lectura, edición y representación de ecuaciones ordinarias se ejecutan localmente. Las imágenes en línea, las comprobaciones de actualizaciones y las funciones de la nube habilitadas explícitamente requieren una conexión de red.
- El interruptor de mejora del producto controla únicamente los informes de errores. Cuando está habilitado, los informes incluyen errores de ruta saneada, tipo de sistema, versión y región resuelta por el servidor. Deshabilitarlo detiene el informe de errores.
- Los informes anónimos de actividad diaria se ejecutan de forma independiente, como máximo una vez por instalación al día, con un identificador de instalación, versión, tipo de sistema y arquitectura. El servidor almacena un hash de identificador irreversible y una región resuelta, no la IP de origen. Quedan excluidos documentos, nombres, rutas, datos de contacto y acciones específicas.
- Los comentarios envían solo contenido ingresado por el usuario, capturas de pantalla cargadas explícitamente, detalles de contacto opcionales y versiones de la aplicación/sistema. El servidor registra la IP y la región de su solicitud para los administradores; el documento actual no se adjunta automáticamente.
- Las solicitudes de IA confirmadas van al proveedor seleccionado; Las cargas de alojamiento de imágenes siguen el modo de almacenamiento elegido. Consulte las políticas de privacidad y facturación de cada proveedor antes de su uso.

## Capturas de pantalla

Capturas de pantalla de documentos de muestra en la versión 3.5.0. Las imágenes se adaptan al tema claro u oscuro de su navegador.

Edición en vivo: escriba directamente en párrafos, listas y tablas formateadas.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/es/dark/04-live-editor.png">
  <img src="../../screenshots/readme/es/04-live-editor.png" alt="v3.5.0 · Lectura y edición">
</picture>

| Pantalla de inicio | Vista de lectura |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/es/dark/01-home.png"><img src="../../screenshots/readme/es/01-home.png" alt="v3.5.0 · Pantalla de inicio"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/es/dark/02-reader.png"><img src="../../screenshots/readme/es/02-reader.png" alt="v3.5.0 · Vista de lectura"></picture> |

El modo fuente restaura la vista previa dividida. Puede intercambiar los dos paneles.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/es/dark/03-split-editor.png">
  <img src="../../screenshots/readme/es/03-split-editor.png" alt="v3.5.0 · Código fuente y vista previa">
</picture>

La [galería de capturas](../../screenshots/README.md#español) muestra la interfaz en 11 idiomas, con temas claro y oscuro. Consulta la guía de inicio rápido para conocer los controles.

## Desarrollo local

Instale Go 1.25, Node.js 22, Wails 2.13 y las dependencias del sistema para Wails. Ejecute los siguientes comandos desde la raíz del repositorio:

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

El punto de entrada principal integra la interfaz y la conecta con el backend del escritorio. Construya la interfaz antes de ejecutar las comprobaciones de Go. También puede crear un instalador de Windows sin publicar una versión. [main.go](../../main.go) · [backend de escritorio](../../internal/desktop) · [Instrucciones de construcción y prueba](../../docs/testing.md) · [Construya el instalador de Windows localmente](../../RELEASING.md#local-windows-packaging)

## Documentación del proyecto

- [Diseño del repositorio y código fuente.](../../docs/repository-layout.md) — Punto de entrada de escritorio, módulos backend, frontend, pruebas y herramientas de lanzamiento.

- [Registro de cambios](../../CHANGELOG.md) · [Notas detalladas para la versión 3.0.0](../../docs/releases/3.0.0-details.md)
- [Guía de contribución](../../CONTRIBUTING.md) · [Pruebas](../../docs/testing.md) · [Política de seguridad](../../SECURITY.md)
- [Guía para asistentes de codificación de IA](../../AGENTS.md) · [Manual de mantenimiento (chino)](../../docs/maintainer-guide.md) · [Guía de lanzamiento](../../RELEASING.md)
- [Optimizaciones de memoria, impresión de imágenes y verificación en la rama de desarrollo.](../../docs/resource-lifecycle.md)
- [Código fuente del sitio web oficial.](https://github.com/liuhang798/quillite-markdown-website)
- [licencia MIT](../../LICENSE)
