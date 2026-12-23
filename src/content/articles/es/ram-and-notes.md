---
title: Por qué hice RAMnotes, una app de notas rápidas para Mac
headline: RAM y notas, o por qué hice una app de notas a corto plazo para Mac
description: Por qué hice RAMnotes, una app para Mac pequeña y rápida para notas a corto plazo, y cómo la uso con mis proyectos de IA.
published: 2026-11-11
updated: 2026-12-23
---

Todo empezó con unas cuantas ideas que quería guardar para más tarde. Y... lo típico: mientras decidía en qué app apuntarlas, se me olvidaron. Aquellas ideas se perdieron, pero ahora tenemos RAMnotes, que me parece una idea todavía mejor.

Primero probé Notas, la app de Apple. Es estupenda y rápida, pero volver a una nota me lleva más tiempo del que me gustaría. Es el sitio ideal para notas largas e importantes que quieres tener en todos tus dispositivos Apple. Para notas rápidas, de usar y tirar, es demasiado. Las viejas se amontonan enseguida y, si no haces limpieza, cuesta encontrar algo y las notas dejan de servir.

Luego están las herramientas para equipos, como Notion y Coda, y las bases de conocimientos, como Obsidian. Todas son buenas apps, pero tantas funciones las hacen pesadas. Yo quería algo sencillo: que fuera rápida, que estuviera ahí cuando la necesitara y que se abriera con un clic o un atajo.

Entonces pensé en cómo funciona la RAM (memoria de acceso aleatorio) de un ordenador. Es memoria a corto plazo, rápida de leer y de escribir. Intenté convertir esa idea en una app y salió RAMnotes.

|                              | La RAM de tu Mac                           | RAMnotes                                                          |
| ---------------------------- | ------------------------------------------ | ----------------------------------------------------------------- |
| Qué guarda                   | Lo que los programas necesitan ahora mismo | Lo que tú necesitas ahora mismo                                   |
| Velocidad                    | Se escribe y se lee muy rápido             | Un atajo para mostrar u ocultar                                   |
| Cuánto dura                  | Hasta que apagas el Mac                    | Hasta que decides que ya no necesitas la nota                     |
| Almacenamiento a largo plazo | El disco                                   | Notas de Apple, Obsidian o donde guardes lo que quieres conservar |

Cuanto más trabajaba en ella, más trucos útiles encontraba. Estos son mis favoritos.

## Pequeña y rápida

RAMnotes está escrita en Swift, el lenguaje nativo de las apps para Mac. La única biblioteca externa es Sparkle, que se encarga de las actualizaciones de la versión de GitHub. La app entera ocupa menos de 10 MB y apenas consume recursos del Mac, porque todo es texto sin formato.

RAMnotes puede abrirse al arrancar el Mac[^1] y quedarse oculta hasta que la necesites. Pulsa <kbd>⌃Ç</kbd> (Control + Ç; en teclados de EE. UU., Control + \\)[^2] y aparecen tus notas. O una sola, si es la única que tienes abierta. Pulsa <kbd>Esc</kbd> o el mismo atajo otra vez para ocultarlas. ¿No te gustan los atajos? No pasa nada: desplázate sobre la barra de menús.[^3] Una vez para mostrar las notas y otra para ocultarlas. Cuesta imaginar algo más sencillo.

El cursor se queda en la última nota que usaste, así que sigues justo donde lo dejaste.

Vale la pena recordar unas pocas teclas:

| Teclas                        | Qué hacen                                     |
| ----------------------------- | --------------------------------------------- |
| <kbd>⌃Ç</kbd>                 | Mostrar u ocultar tus notas                   |
| <kbd>⌃⌘Ç</kbd>                | Mostrar tus notas junto con la lista de notas |
| <kbd>Esc</kbd>                | Ocultar tus notas                             |
| <kbd>⇧⌘F</kbd>                | Buscar en todas las notas                     |
| <kbd>⌘+</kbd> y <kbd>⌘−</kbd> | Agrandar o reducir el texto de la nota actual |

Podrías tener una sola nota para siempre. Es tu memoria a corto plazo, así que organízala como quieras. Pero hay buenas razones para tener unas cuantas.

## Divide y vencerás

Hace mucho tiempo se inventaron las notas adhesivas: cuadraditos de papel de colores que podías pegar en el monitor o en la mesa. Es una forma natural de recordar cosas, y Hollywood ha construido más de una trama en torno a una contraseña garabateada en uno de ellos. Esa contraseña es un ejemplo clásico de memoria a corto plazo.[^4] Hoy tenemos el teléfono lleno de recordatorios, pero ¿dónde están nuestras notas adhesivas?[^5]

Las notas adhesivas son una forma rápida de ponerte algo justo delante de los ojos, y su diseño es magnífico. Los colores ayudan a distinguirlas, y recuerdas dónde está cada una porque se queda donde la pusiste.

RAMnotes funciona igual. Deja el fondo predeterminado o elige uno de los seis tonos claros, y sabrás qué nota es cuál antes de leer una palabra. Por ejemplo, el proyecto A puede ir en verde y los apuntes de clase, en azul.

<ul data-stickies>
<li data-tone="green">Proyecto A<br>preguntar por el tamaño del logo</li>
<li data-tone="blue">Estudio<br>capítulo 4, página 112</li>
<li data-tone="yellow">Wifi de la cafetería<br>croissant2026</li>
<li data-tone="red" data-size="large">LLAMAR AL DENTISTA</li>
</ul>

Cada nota tiene también su propio tamaño de letra. Pulsa <kbd>⌘+</kbd> o <kbd>⌘−</kbd>, y una nota puede susurrar o gritar. En Ajustes puedes elegir el tipo de letra, el tamaño predeterminado y el interlineado, tanto por accesibilidad como para que tus notas se vean a tu gusto.

No hay herramientas de formato, y es a propósito. En cuanto te pones a dar formato, ya estás procesando la información, y RAMnotes es para el momento anterior. No tengo previsto añadir formato visual. Lo que sí hice en la versión 1.2.0 fue poner `.md` como formato predeterminado para que otras herramientas puedan abrir el mismo archivo. Así puedes abrir la nota de un proyecto en Obsidian sin exportarla.

Si prefieres `.txt` para las notas nuevas, elige «Texto (.txt)» en Ajustes → General.

## Guárdala. Úsala.

RAMnotes hace algo poco habitual en una app de notas: te deja guardar las notas en sitios distintos.

La primera vez eliges una carpeta predeterminada, y puedes cambiarla más adelante en Ajustes. Para tener copia de seguridad y sincronización, elige una carpeta de iCloud Drive, Dropbox, Google Drive u otro servicio en la nube.

Pero mi sitio favorito para una nota es dentro de un proyecto de IA.[^6]

Se habla mucho del patrón de Andrej Karpathy para el conocimiento personal[^7] y de otros sistemas parecidos en los que la IA gestiona tus notas. Eso funciona bien con Obsidian y otras herramientas pensadas para guardar 10 000 notas y dibujar con ellas un grafo precioso.

Lo que me desespera de todas estas herramientas es lo difícil que resulta hacer algo pequeño, como apuntar una idea o guardar un enlace.

Con RAMnotes, la cosa va así:

<ol data-steps>
<li>Guarda la nota en la carpeta de tu proyecto.</li>
<li>Ejecuta o programa una tarea que lea la nota y añada lo importante a tu base de conocimientos.</li>
<li>Deja que la IA actualice la nota cuando termine: que borre el texto, que deje un informe o lo que le hayas pedido.</li>
<li>La próxima vez que abras RAMnotes, los cambios ya estarán ahí.</li>
</ol>

La RAM da a los programas de tu Mac un almacenamiento rápido a corto plazo. RAMnotes hace lo mismo con tu mente. Es un búfer para tus pensamientos.[^8]

Si quieres comparar RAMnotes con otras apps, lo cuento en [¿Qué app de notas para cada cosa? Comparativa de 12 apps para Mac](/articles/mac-note-taking-apps).

[^1]: Viene desactivado. Activa «Abrir al iniciar sesión» en los ajustes. Te lo recomiendo, porque hace la vida más fácil.

[^2]: Es el atajo predeterminado y puedes cambiarlo en los ajustes. ¿Por qué Control (⌃) y no Comando (⌘)? Hace mucho cambié la tecla de bloqueo de mayúsculas para que funcionara como Control, ¡y es comodísimo! No entiendo por qué no viene así de serie. En serio, ¿quién necesita el bloqueo de mayúsculas a estas alturas? Se cambia en Ajustes del Sistema. De nada.

[^3]: La barra de menús es la franja estrecha de la parte superior de la pantalla, con los menús de las apps y los controles. El gesto de desplazamiento viene desactivado. Actívalo en Ajustes → Ventanas.

[^4]: No te recomiendo guardar contraseñas ni claves en RAMnotes, aunque a veces yo mismo lo hago durante un rato.

[^5]: macOS tiene Notas Adhesivas (Stickies) desde 1994 (System 7.5), y hoy sigue viniendo con macOS. Su diseño es tan esqueumórfico que las notas parecen pegadas de verdad a la pantalla. (Es broma).

[^6]: Recuerda que puedes guardar notas distintas (con tonos distintos) en proyectos distintos. ¿Ves por dónde voy?

[^7]: [gist.github.com/karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

[^8]: Mi otra idea era llamarla «BufferNotes». Pero la RAM es cara y valiosa en estos tiempos, así que viene bien tener más. Además, «ram» en inglés es un carnero: la oveja más dura del rebaño. 🐏
