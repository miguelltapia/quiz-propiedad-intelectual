# Quiz de Propiedad Intelectual: Primer Parcial

Quiz para memorizar las **76 preguntas** del *Banco de Preguntas Resuelto de Propiedad Intelectual* (OMPI y Código Ingenios). Las preguntas, opciones, respuestas, retroalimentación y fuentes están copiadas **sin cambios** del banco.

| Sección | Preguntas | Cómo se responde |
|---|---|---|
| I. Selección múltiple | 1 a 30 | Eliges A, B, C o D |
| II. Emparejamiento | 31 a 45 | Eliges, fila por fila, qué corresponde a cada elemento de la tabla |
| III. Verdadero o falso | 46 a 76 | Eliges Verdadero o Falso |

## Cómo funciona

1. Cada **vuelta** pasa por **todas** las preguntas (las 76, o solo las secciones que elijas en Opciones), al azar o en orden. Si cierras la página, sigues donde te quedaste.
2. Respondes eligiendo una opción (no hay que escribir nada) y ves al instante si acertaste: la respuesta correcta se marca con resaltador amarillo y tu error se tacha en rojo.
3. Si fallas, ves la **respuesta correcta**, el **porqué** (la retroalimentación o justificación del banco) y la **fuente**.
4. La pregunta que fallaste **vuelve a salir** unas preguntas después, hasta que la aciertes **dos veces seguidas**.
5. Si aciertas una pregunta a la primera, queda **dominada** y no vuelve a salir en esa vuelta.
6. Al terminar la vuelta puedes **repasar solo las que fallaste** o hacer **otra vuelta completa**. Repite hasta que te las sepas todas.

Además:

- **Respuestas**: todas las preguntas con la respuesta resaltada, como en el banco, con buscador, filtro por sección y orden por las que más has fallado. Sirve para repasar leyendo.
- **Opciones**: elegir qué secciones practicar, orden al azar o como en el banco, mezclar o no las opciones A–D, pasar sola a la siguiente al acertar y borrar el progreso.
- **Teclado** (en computadora): 1–4 o A–D para responder, V o F en verdadero o falso, Enter para seguir.
- En verdadero o falso, después de responder se resalta la **palabra trampa** (la que el banco marca en negrita).
- Si eliges un tratado equivocado en las preguntas 1 a 15, una nota **«Tu elección»** te dice de qué trata ese tratado. Estas notas son un resumen añadido para estudiar; no están en el banco.
- El progreso se guarda en el navegador de cada persona. No hace falta cuenta.

## Publicarlo en GitHub (desde la página web)

1. Entra a [github.com](https://github.com) e inicia sesión.
2. Arriba a la derecha: **+** → **New repository**.
3. En *Repository name* escribe `quiz-propiedad-intelectual`, marca **Public** y pulsa **Create repository**.
4. En la página del repositorio vacío, haz clic en el enlace **uploading an existing file**.
5. Abre esta carpeta en tu computadora, selecciona **todo lo que tiene adentro** (`index.html`, `README.md` y las carpetas `css` y `js`) y arrástralo a la página de GitHub.
   Arrastra el contenido, no la carpeta `quiz-propiedad-intelectual` entera, para que `index.html` quede en la raíz del repositorio.
6. Espera a que se carguen los archivos y pulsa **Commit changes**.
7. Ve a **Settings** → **Pages** (menú de la izquierda). En *Build and deployment*, *Source*: **Deploy from a branch**. En *Branch* elige **main** y la carpeta **/ (root)**, y pulsa **Save**.
8. Espera uno o dos minutos y recarga esa página: arriba aparecerá el enlace del quiz, que será
   `https://TU-USUARIO.github.io/quiz-propiedad-intelectual/`

Comparte ese enlace con quien quieras. También funciona sin publicar: abre `index.html` con doble clic.

## Archivos

```
quiz-propiedad-intelectual/
├── index.html         la página del quiz
├── README.md          este archivo
├── css/
│   └── estilos.css    el diseño
└── js/
    ├── preguntas.js   las 76 preguntas con respuestas, retroalimentación y fuentes
    └── app.js         el funcionamiento del quiz
```

## Corregir o agregar preguntas

Todo el contenido está en `js/preguntas.js`. Puedes editarlo en GitHub con el lápiz ✏️ del archivo. Cada pregunta tiene esta forma:

```js
// Selección múltiple: "correcta" es la posición de la respuesta (0 = A, 1 = B, 2 = C, 3 = D)
{ n: 1, tipo: "opcion",
  texto: "Una industria quiere identificar el convenio general...",
  opciones: ["Convenio de París", "Arreglo de Niza", "Tratado PLT", "Convenio de Berna"], correcta: 0,
  retro: "París comprende la propiedad industrial.",
  fuente: "OMPI, Tratados administrados por la OMPI: París" },

// Emparejamiento: cada par es [elemento de la izquierda, respuesta correcta]
{ n: 31, tipo: "emparejar",
  texto: "Una consultora asigna a cada cliente el instrumento general pertinente. Relacione las necesidades.",
  columnas: ["Necesidad / Ámbito", "Instrumento Correspondiente"],
  pares: [["Propiedad industrial", "París"], ["Obras literarias y artísticas", "Berna"]],
  retro: "...", fuente: "..." },

// Verdadero o falso: respuesta true = VERDADERO, false = FALSO
{ n: 46, tipo: "vf", respuesta: true,
  texto: "Una oficina que estudia los tratados administrados por la OMPI...",
  justificacion: "La OMPI presenta esos tres grupos..." }
```

Las preguntas nuevas aparecen solas en el quiz, en el contador y en la lista de respuestas.

## Contenido

Fuente: *Banco de Preguntas Resuelto: Propiedad Intelectual, Base de Datos Propiedad Intelectual, Examen Primer Parcial* (OMPI, Tratados administrados por la OMPI, y Código Orgánico de la Economía Social de los Conocimientos, Creatividad e Innovación, «Código Ingenios», 2016).
