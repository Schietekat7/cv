## sesion 11 . css/generated.css
## Falla 1 
**Principio:** Jerarquía    
Línea: css/generated.css · línea [número de línea de main p, main li]

Qué falla: El interlineado (line-height: 1.1) deja los párrafos y listas muy pegados entre sí.

Por qué: Rompe la jerarquía visual y dificulta leer el contenido del CV frente a los encabezados.

Cómo la corregí: Cambié line-height a 1.5 y comprobé visualmente en el navegador que los bloques tuvieran mayor separación.

## Falla 2
**Principio:** Tipografía

Línea: css/generated.css
Qué falla: Falta definir font-family en body (y/o encabezados), por lo que usa la fuente base del navegador.

Por qué: Rompe la coherencia tipográfica y debilita el contraste entre títulos y texto corrido.

Cómo la corregí: Agregué una pila tipográfica clara en body (y/o main h2) y verifiqué la renderización en la pestaña Estilos.

## Falla 3
**Principio:** Espacio

Línea: css/generated.css

Qué falla: margin-bottom: 64px crea un hueco demasiado grande debajo del título.

Por qué: Rompe la proporción de la escala de espaciado y separa demasiado el encabezado de su contenido.

Cómo la corregí: Pedí a opencode ajustarlo a un valor de la escala (por ejemplo 24px o 32px) y revisé el margen calculado en Estilos.

## Falla 4
**Principio:** Color

Línea: css/generated.css

Qué falla: El color [color anterior, ej. #A8A29A] sobre [fondo, ej. #EAE6DC] no alcanza el contraste mínimo de 4.5:1.

Por qué: Rompe la legibilidad y accesibilidad del texto al tener bajo contraste con su fondo.

Cómo la corregí: Pedí a opencode un color más oscuro ([nuevo color]) y lo medí en el selector de color de Estilos hasta ver la palomita con ratio 4.5:1 o superior.

## git log --oneline
3540a5e (HEAD -> main, origin/main, origin/HEAD)  Modifica contraste en el css
0d0ea1c modificación realizada por open con la sugerencia del plan
b404e1c Modifica topología
6288c46 Modifica jerarquia de 1.1 a 1.5
8e0f9d3 modificación 1: se editó archivo index con nuevo enlace a js.generated
74daaaa Renombra interactions.js y agrega archivos faltantes
b9d54a9 first commit
cbd0673 Primer commit: CV en HTML, CSS y JavaScript

## Lo que encontro opencode
Línea	Principio	Qué falla	Evidencia
6	Color (4)	body { background-color: #FBFAF6 } pisa --bg de ambos temas. En tema oscuro el texto --text: #f3f1ea queda sobre crema.	1.08:1 (texto del cuerpo). --muted #9298a2 → 2.78:1. Ambos muy bajo 4.5:1. Síntoma extra: .site-header mezcla --bg oscuro sobre el body claro → banda oscura sobre crema.
15	Color (4)	.top-bar { background-color: #EAE6DC } en tema oscuro recibe texto heredado #f3f1ea.	1.10:1. Latente: .top-bar no existe en el HTML. Solo su p (línea 21) escapa con 4.98:1.
38	Espacio (3)	main p, main li { line-height: 1.5 } introduce un segundo interlineado frente al 1.6 del body (styles.css:85), partiendo el ritmo vertical entre cuerpo y contenido principal.	1.5 vs 1.6; dos valores para el mismo texto corrido.
10	Espacio (3)	header { padding: 24px 16px } suma 16px por fuera de .wrap, que ya aplica padding-inline: var(--gutter) (styles.css:162, 18.4–56px). El contenido del header queda 16px más adentro que el de main. Además el header crece a ~118px (24+70+24) contra scroll-margin-top: 92px (styles.css:144).	Desalineación de 16px en los bordes; ~26px de sección ocultos bajo el header fijo al usar los anclajes del nav.
16	Espacio (3)	.top-bar { padding: 8px 16px } repite el mismo 16px fijo fuera de la escala de gutter.	Latente: selector sin elemento en el markup.
26	Tipografía (2)	main h2 { font-family: Georgia, ... serif } cambia solo los h2 a serif; el resto de titulares usa --font-display = Bricolage Grotesque (styles.css:106), sans. Esta sí gana la cascada (main h2 = 0,0,2 > h2 = 0,0,1).	Visible en los 5 .section__title (index.html:174, 213, 302, 368, 413): 1 familia serif aislada entre 2 sans (display + body).
27	Jerarquía (1)	font-size: 2.25rem es un tamaño fijo, fuera de la escala fluida --step-*, y nunca se aplica: .section__title (0,1,0) vence a main h2 (0,0,2) y usa var(--step-3) (1.9–3rem).	Dos tamaños compitiendo para el mismo h2; el archivo no controla realmente la jerarquía de títulos.
28	Tipografía (2)	letter-spacing: -0.01em contradice el -0.025em base (styles.css:109) y queda anulado por -0.035em de .section__title (styles.css:728).	Declaración muerta: 3 valores de tracking distintos para el mismo rol.
22	Jerarquía (1)	font-size: 0.875rem (14px) fijo para texto meta, por encima de --step--1 (0.78–0.86rem) y de .eyebrow (0.7rem, styles.css:439). El texto secundario quedaría más grande que el resto de microtexto.	Latente (.top-bar sin uso), pero rompe el orden de la escala tipográfica.