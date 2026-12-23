---
title: Ayuda
description: Cómo mostrar, escribir, buscar, colorear y guardar tus notas en RAMnotes, y qué hacer si una nota no se guarda.
updated: 2026-12-23
---

RAMnotes guarda notas breves como archivos Markdown (`.md`) o de texto (`.txt`) en la carpeta que elijas. Pulsa un atajo para mostrar tus notas y vuelve a pulsarlo para ocultarlas.

## Primeros pasos

1. Abre RAMnotes. La primera vez, una ventana de bienvenida te pide que elijas una carpeta para tus notas.
2. Haz clic en **Elegir carpeta de notas…** y selecciona una carpeta. Si quieres crear una, haz clic en **Nueva carpeta**. Después se abre la lista de notas.

   <picture>
     <source srcset="/images/welcome-dark.webp" media="(prefers-color-scheme: dark)">
     <img data-window src="/images/welcome-light.webp" width="480" height="350" alt="La ventana «Te damos la bienvenida a RAMnotes». Pide elegir una carpeta nueva o existente para las notas y tiene dos botones: «Salir de RAMnotes» y «Elegir carpeta de notas».">
   </picture>

3. Pulsa <kbd>⌘N</kbd> para crear una nota. Cada nota se abre en su propia ventana.
4. Escribe el texto. RAMnotes lo guarda automáticamente.
5. Pulsa <kbd>Esc</kbd> para ocultar tus notas.

Las notas nuevas son archivos Markdown de forma predeterminada (versión 1.2.0 o posterior). Las notas en blanco se quedan en la carpeta hasta que las eliminas.

Para ver todos los comandos, pulsa <kbd>⇧⌘?</kbd> en cualquier ventana de RAMnotes.

## Mostrar y ocultar las notas

Pulsa <kbd>⌃Ç</kbd> (Control y Ç) en cualquier app para mostrar tus notas abiertas. Vuelve a pulsarlo para ocultarlas. Una nota oculta sigue abierta y su archivo no cambia. En los teclados de EE. UU., el atajo es <kbd>⌃\\</kbd> (Control y barra invertida).

Cuando aparecen las notas, puedes escribir de inmediato en la última que usaste. Si no hay ninguna nota abierta, RAMnotes muestra la lista de notas.

Para mostrar las notas junto con la lista de notas, pulsa <kbd>⌃⌘Ç</kbd>.

Para abrir la lista de notas, pulsa <kbd>⌘L</kbd> en RAMnotes. Vuelve a pulsarlo en la lista de notas para ocultarla.

También puedes pulsar <kbd>Esc</kbd> para ocultar tus notas. Si hay un menú o un cuadro de diálogo abierto, la primera pulsación de <kbd>Esc</kbd> lo cierra.

### Ocultar las notas automáticamente

Las notas se ocultan cuando llevas tres minutos usando otra app. Para cambiar ese tiempo, abre **Ajustes → Ventanas** y usa **Ocultar las notas tras un tiempo sin actividad**. Para que las notas se queden en la pantalla, elige **Nunca**.

### Iconos del Dock y de la barra de menús

RAMnotes tiene un icono en el Dock y otro en la barra de menús (versión 1.3.0 o posterior).

- Haz clic en el icono del Dock para mostrar tus notas.
- Haz clic en el icono de la barra de menús para abrir un menú. Desde él puedes crear una nota, mostrar las notas o la lista de notas, abrir Ajustes o salir de RAMnotes.

Para ocultar un icono, abre **Ajustes → General** y desmarca **Mostrar icono en el Dock** o **Mostrar icono en la barra de menús**. Puedes ocultar los dos. Los atajos siguen funcionando. También puedes volver a abrir RAMnotes para mostrar tus notas.

### Desplazarse sobre la barra de menús

Puedes desplazarte sobre la barra de menús para mostrar tus notas. La barra de menús es la franja estrecha de la parte superior de la pantalla. Este gesto está desactivado de forma predeterminada.

1. Abre **Ajustes → Ventanas** y busca **Gestos de la barra de menús**.
2. Activa **Desplazarse en vertical en la barra de menús muestra las notas**. Después, desplázate hacia arriba o hacia abajo sobre la barra de menús para mostrar tus notas.
3. Si también quieres ver la lista de notas, activa **Desplazarse en horizontal en la barra de menús muestra las notas y la lista de notas**. Después, desplázate a la izquierda o a la derecha.

Vuelve a desplazarte para ocultar las notas. El gesto funciona con un trackpad o con un ratón con desplazamiento preciso. Si el gesto no funciona, lee el mensaje de estado que aparece debajo de las opciones.

## Escribir una nota

RAMnotes muestra el texto tal como lo escribes. En una nota Markdown, ves el signo `#` delante de un título y los asteriscos de `**bold**`. Para ver el texto con formato, abre el mismo archivo en un visor de Markdown.

Los comandos de ortografía, gramática y Servicios de macOS funcionan en RAMnotes.

Cada nota tiene su propio tamaño de letra. Pulsa <kbd>⌘+</kbd> para agrandar el texto y <kbd>⌘−</kbd> para reducirlo. Pulsa <kbd>⌘0</kbd> para volver al tamaño predeterminado. RAMnotes guarda el tamaño de letra en este Mac y no modifica el archivo.

### Enlaces

RAMnotes detecta los enlaces web y de correo en tu texto. Para abrir un enlace:

1. Mantén pulsada la tecla <kbd>⌘</kbd> y pon el puntero sobre el enlace. Aparece una línea debajo del enlace.
2. Haz clic en el enlace.

También puedes poner el cursor en un enlace y pulsar <kbd>⌥⌘Retorno</kbd>.

Cuando pegas o arrastras texto con formato, RAMnotes conserva las palabras y los enlaces, pero no el formato. Por ejemplo, un enlace en las palabras «release notes» se convierte en `[release notes](https://example.com)`. Funciona igual en las notas Markdown y en las de texto.

RAMnotes solo lee el portapapeles cuando pegas algo.

### Cerrar la ventana de una nota

Pulsa <kbd>⌘W</kbd> o haz clic en el botón de cierre. RAMnotes guarda los últimos cambios antes de cerrar la ventana. La nota sigue en la lista de notas. Para volver a abrirla, selecciónala en la lista y pulsa <kbd>Retorno</kbd>.

## Buscar una nota

1. Pulsa <kbd>⇧⌘F</kbd>. Se abre la lista de notas con el cursor en el campo de búsqueda.
2. Escribe una o varias palabras.
3. Pulsa <kbd>↑</kbd> o <kbd>↓</kbd> para seleccionar un resultado.
4. Pulsa <kbd>Retorno</kbd> para abrir la nota.

Así funciona la búsqueda:

- RAMnotes busca en los nombres de archivo y en el texto de las notas.
- No distingue entre mayúsculas y minúsculas.
- Si escribes dos o más palabras, RAMnotes solo encuentra las notas que las contienen todas.
- Cada resultado muestra un fragmento del texto que coincide.
- Las notas editadas más recientemente aparecen primero. Si el campo de búsqueda está vacío, la lista muestra todas las notas.

Para buscar en la nota abierta, pulsa <kbd>⌘F</kbd>.

## Dar color a una nota

El tono de fondo da a la nota un color claro. Úsalo para reconocer tus notas rápidamente. Por ejemplo, usa el verde para todas las notas del proyecto A y el azul para todas las de estudio.

Para elegir un tono, haz clic en el botón de la paleta en la ventana de la nota. También puedes elegir **Visualización → Tono de fondo**. Las opciones son **Sin color**, **Gris**, **Azul**, **Verde**, **Amarillo**, **Rojo** y **Morado**.

En la lista de notas, un pequeño punto de color indica el tono de cada nota. RAMnotes guarda los tonos en este Mac. El tono no modifica el archivo, y una copia del archivo no lo incluye.

## Dónde están tus notas

### La carpeta predeterminada

RAMnotes guarda las notas nuevas en la carpeta predeterminada. La eliges al abrir RAMnotes por primera vez. Para abrirla en el Finder, elige **Archivo → Mostrar carpeta de notas en Finder**.

Para usar otra carpeta:

1. Abre **Ajustes → General**.
2. Haz clic en **Elegir carpeta predeterminada…** y selecciona una carpeta.
3. Para trasladar tus notas, deja marcada la opción **Trasladar las notas existentes a la nueva ubicación**. Para dejarlas en la carpeta anterior, desmárcala.
4. Si macOS lo pide, da a RAMnotes acceso a la carpeta.

RAMnotes no traslada las notas que hayas añadido desde otras carpetas.

RAMnotes lee los archivos `.md` y `.txt` que están directamente en la carpeta predeterminada. No lee las subcarpetas. El archivo de una nota puede ocupar 20 MB como máximo.

### Elegir el formato de archivo

1. Abre **Ajustes → General**.
2. En **Formato predeterminado de archivo nuevo**, elige **Formato Markdown (.md)** para crear archivos `.md` o **Texto (.txt)** para crear archivos `.txt`.

RAMnotes usa este formato para todas las notas nuevas. Puedes abrir y editar los dos formatos en cualquier momento. Ambos usan texto UTF-8.

Si la carpeta predeterminada contiene notas en el otro formato, RAMnotes te pregunta si quieres convertirlas. Si aceptas, RAMnotes cambia la extensión de cada archivo. Si no aceptas, los archivos se quedan como están. El texto de las notas no cambia.

RAMnotes no convierte las notas de las subcarpetas ni las de otras carpetas. Si ya existe un archivo con el nombre nuevo, RAMnotes no modifica ninguno de los dos.

### Sincronizar con iCloud Drive u otro servicio en la nube

Para tener una copia de seguridad de tus notas y sincronizarlas, elige una carpeta predeterminada en iCloud Drive, Dropbox, Google Drive o un servicio parecido. Ese servicio sincroniza los archivos. RAMnotes no envía tus notas a ningún servidor.

### Añadir archivos de otras carpetas

Una nota puede estar en cualquier carpeta. Por ejemplo, puedes tener una nota en la carpeta de un proyecto. Para añadir archivos `.md` o `.txt` que ya tienes, elige **Archivo → Añadir archivos existentes…**. RAMnotes deja cada archivo en su carpeta.

### Trasladar una nota

1. En la lista de notas, haz clic en la nota con la tecla Control pulsada y elige **Trasladar a…**.
2. Elige una carpeta. También puedes cambiar el nombre del archivo.
3. Haz clic en **Trasladar**.

Para devolver una nota a la carpeta predeterminada, sigue los mismos pasos y elige la carpeta predeterminada.

### Cambiar el nombre de una nota de la carpeta predeterminada

1. En la lista de notas, haz clic en el nombre de la carpeta que aparece debajo de la nota. Se abre la ventana **Ubicación de la nota**.
2. Escribe un nombre de archivo nuevo.
3. Haz clic en **Guardar**.

También puedes trasladar el archivo de una nota o cambiarle el nombre en el Finder. RAMnotes actualiza la lista cuando detecta el cambio.

### Localizar o copiar el archivo de una nota

Para ver el archivo de una nota en el Finder, haz clic en la nota de la lista con la tecla Control pulsada y elige **Mostrar en Finder**.

Para guardar una copia de una nota que está en otra carpeta, haz clic en el nombre de la carpeta que aparece debajo de la nota. Después, haz clic en **Guardar una copia…**.

### Usar otro Mac

En el Mac nuevo, elige tu carpeta de notas en la ventana de bienvenida. Los permisos de las carpetas solo valen para un Mac, así que tienes que elegir la carpeta en cada uno.

## Eliminar una nota

1. Haz clic en **Trasladar a la Papelera** en la ventana de la nota o pulsa <kbd>⌘⌫</kbd>. RAMnotes te pregunta si quieres trasladar la nota.
2. Haz clic en **Trasladar a la Papelera**. RAMnotes traslada el archivo a la Papelera de macOS.

Para recuperar la nota, abre la Papelera en el Finder. Haz clic en el archivo con la tecla Control pulsada y elige **Sacar de la papelera**. Si la nota no aparece en la lista de notas, elige **Archivo → Añadir archivos existentes…** y selecciona el archivo.

## Si una nota no se guarda

Si RAMnotes no puede guardar una nota, la ventana de la nota muestra una advertencia. **No cierres la ventana.** Prueba una de estas opciones:

- Haz clic en **Exportar** para guardar el texto en otro archivo.
- Usa alguno de los otros botones de la advertencia, por ejemplo **Guardar una copia…**, **Localizar archivo…** o **Restaurar acceso al archivo…**. RAMnotes solo muestra los botones que pueden servir para esa nota.

Siempre que puede, RAMnotes guarda también una copia de recuperación de tu texto. Cierra la ventana solo cuando desaparezca la advertencia o después de exportar el texto.

Si queda texto sin guardar que ya no pertenece a ninguna nota, aparece en la parte inferior de la lista de notas. Haz clic en esa línea para abrir el texto. Después, expórtalo o descártalo.

### Si el archivo cambia fuera de RAMnotes

Otra app puede modificar o eliminar un archivo cuando todavía tienes cambios sin guardar. Si ocurre, RAMnotes guarda tu texto como una nota de recuperación aparte. Para abrir las dos notas, usa **Abrir original** y **Abrir recuperación** en la ventana de la nota. Lee las dos antes de eliminar una.

Si iCloud Drive o un disco no está disponible, espera a que lo esté. Después, vuelve a abrir la nota.

## Ajustes

Pulsa <kbd>⌘,</kbd> para abrir Ajustes.

- **General.** Elige la carpeta y el formato de archivo de las notas nuevas. Muestra u oculta el icono del Dock y el de la barra de menús. Activa **Abrir al iniciar sesión** para que RAMnotes se abra cuando inicies sesión.
- **Ventanas.** Elige cuándo se ocultan las notas. Configura los atajos globales y los gestos de la barra de menús. Activa **Mantener las ventanas de notas siempre delante** para ver tus notas por encima de otras ventanas.
- **Apariencia.** Elige la familia tipográfica, el grosor y el tamaño de letra, y el interlineado. Elige el tema de color: Sistema, Claro u Oscuro.
- **Atajos.** Cambia los atajos de teclado de los comandos de RAMnotes.
- **Acerca de.** Consulta la versión. Si instalaste RAMnotes desde GitHub, aquí también puedes buscar actualizaciones.

Si **Abrir al iniciar sesión** está activado, RAMnotes se abre en segundo plano y no muestra ninguna ventana. Usa el atajo para mostrar tus notas abiertas.

## Atajos de teclado

Puedes cambiar los atajos marcados con «Sí». Para los dos primeros, abre **Ajustes → Ventanas**. Para los demás, abre **Ajustes → Atajos**.

| Acción                                          | Atajo                            | Se puede cambiar |
| ----------------------------------------------- | -------------------------------- | ---------------- |
| Mostrar u ocultar las notas                     | <kbd>⌃Ç</kbd>                    | Sí               |
| Mostrar u ocultar las notas y la lista de notas | <kbd>⌃⌘Ç</kbd>                   | Sí               |
| Mostrar u ocultar la lista de notas             | <kbd>⌘L</kbd>                    | Sí               |
| Nota siguiente                                  | <kbd>⌘]</kbd>                    | Sí               |
| Nota anterior                                   | <kbd>⌘[</kbd>                    | Sí               |
| Trasladar la nota a la Papelera                 | <kbd>⌘⌫</kbd>                    | Sí               |
| Nueva nota                                      | <kbd>⌘N</kbd>                    |                  |
| Buscar en todas las notas                       | <kbd>⇧⌘F</kbd>                   |                  |
| Buscar en la nota abierta                       | <kbd>⌘F</kbd>                    |                  |
| Abrir el enlace donde está el cursor            | <kbd>⌥⌘Retorno</kbd>             |                  |
| Agrandar o reducir el texto                     | <kbd>⌘+</kbd> / <kbd>⌘−</kbd>    | Sí               |
| Usar el tamaño de letra predeterminado          | <kbd>⌘0</kbd>                    | Sí               |
| Ocultar las notas o cerrar un menú              | <kbd>Esc</kbd>                   |                  |
| Cerrar la ventana                               | <kbd>⌘W</kbd>                    |                  |
| Ventana siguiente o anterior                    | <kbd>⌘\`</kbd> / <kbd>⇧⌘\`</kbd> |                  |
| Mostrar todos los comandos                      | <kbd>⇧⌘?</kbd>                   |                  |
| Abrir Ajustes                                   | <kbd>⌘,</kbd>                    |                  |
| Salir de RAMnotes                               | <kbd>⌘Q</kbd>                    |                  |

En los teclados españoles, las teclas para pasar a la nota siguiente o a la anterior pueden ser otras; en **Ajustes → Atajos** puedes ver las que corresponden al tuyo. En los teclados alemanes y otros similares, por ejemplo, el atajo predeterminado para la nota siguiente es <kbd>⇧⌘Ü</kbd>.

Para deshacer, rehacer, cortar, copiar, pegar y seleccionar todo se usan los atajos habituales de macOS.

Si asignas <kbd>⌥⌘Retorno</kbd> a otro comando, deja de abrir enlaces.

## Actualizar RAMnotes

Si instalaste RAMnotes desde GitHub, elige **RAMnotes → Buscar actualizaciones…**. Para activar o desactivar la búsqueda automática, usa **Buscar actualizaciones automáticamente** en **Ajustes → Acerca de**.

### Actualizar desde la versión 1.2.0 o una anterior

Si no elegiste una carpeta predeterminada en una versión anterior, RAMnotes te pide que elijas una al abrir la versión 1.3.0 por primera vez. Después, RAMnotes traslada tus notas de su carpeta interna original a la carpeta nueva. Si ya habías elegido una carpeta, no cambia nada.
