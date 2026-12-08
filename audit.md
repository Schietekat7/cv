## sesion 11 . css/generated.css
## Falla 1 
Principio: Jerarquía    
Línea: css/generated.css · línea [número de línea de main p, main li]

Qué falla: El interlineado (line-height: 1.1) deja los párrafos y listas muy pegados entre sí.

Por qué: Rompe la jerarquía visual y dificulta leer el contenido del CV frente a los encabezados.

Cómo la corregí: Cambié line-height a 1.5 y comprobé visualmente en el navegador que los bloques tuvieran mayor separación.

## Falla 2
Principio: Tipografía

Línea: css/generated.css
Qué falla: Falta definir font-family en body (y/o encabezados), por lo que usa la fuente base del navegador.

Por qué: Rompe la coherencia tipográfica y debilita el contraste entre títulos y texto corrido.

Cómo la corregí: Agregué una pila tipográfica clara en body (y/o main h2) y verifiqué la renderización en la pestaña Estilos.

## Falla 3
Principio: Espacio

Línea: css/generated.css

Qué falla: margin-bottom: 64px crea un hueco demasiado grande debajo del título.

Por qué: Rompe la proporción de la escala de espaciado y separa demasiado el encabezado de su contenido.

Cómo la corregí: Pedí a opencode ajustarlo a un valor de la escala (por ejemplo 24px o 32px) y revisé el margen calculado en Estilos.

## Falla 4
Principio: Color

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

