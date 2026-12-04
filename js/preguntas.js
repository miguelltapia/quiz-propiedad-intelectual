/*
  Banco de preguntas: Propiedad Intelectual, Examen Primer Parcial.
  Preguntas, opciones, respuestas, retroalimentación y fuentes copiadas sin cambios
  del "Banco de Preguntas Resuelto - Propiedad Intelectual" (OMPI y Código Ingenios).

  Tipos de pregunta:
    opcion     Selección múltiple. "correcta" es la posición de la respuesta: 0 = A, 1 = B, 2 = C, 3 = D.
    emparejar  Emparejamiento. "columnas" son los encabezados de la tabla y cada par es
               [elemento de la izquierda, respuesta correcta de la derecha].
    vf         Verdadero o falso. "respuesta": true = VERDADERO, false = FALSO.
               "trampa" es la palabra que el banco resalta en negrita (la que vuelve falsa la frase).
               En la justificación, *texto* se muestra en cursiva, como en el banco.
*/
window.BANCO = {
  titulo: "Base de Datos Propiedad Intelectual — Examen Primer Parcial",
  preguntas: [

    /* ---------- I. SELECCIÓN MÚLTIPLE ---------- */
    { n: 1, tipo: "opcion",
      texto: "Una industria quiere identificar el convenio general que abarca patentes, marcas y diseños. ¿Cuál corresponde?",
      opciones: ["Convenio de París", "Arreglo de Niza", "Tratado PLT", "Convenio de Berna"], correcta: 0,
      retro: "París comprende la propiedad industrial.",
      fuente: "OMPI, Tratados administrados por la OMPI: París" },

    { n: 2, tipo: "opcion",
      texto: "Una editorial internacional busca el convenio básico sobre obras literarias y artísticas. ¿Cuál debe estudiar?",
      opciones: ["Convenio Fonogramas", "Convenio de Berna", "Convención de Roma", "Tratado de Beijing"], correcta: 1,
      retro: "Berna protege obras literarias y artísticas.",
      fuente: "OMPI, Tratados administrados por la OMPI: Berna" },

    { n: 3, tipo: "opcion",
      texto: "Una distribuidora de televisión analiza la protección de señales portadoras de programas transmitidas por satélite. ¿Qué convenio corresponde?",
      opciones: ["Convención de Roma", "Tratado de Beijing", "Convenio de Bruselas", "Convenio Fonogramas"], correcta: 2,
      retro: "Bruselas se refiere a esas señales.",
      fuente: "OMPI, Tratados administrados por la OMPI: Bruselas" },

    { n: 4, tipo: "opcion",
      texto: "Un exportador detecta indicaciones engañosas de procedencia en bienes competidores. ¿Qué instrumento aborda específicamente esa materia?",
      opciones: ["Arreglo de Madrid (marcas)", "Arreglo de Niza", "Arreglo de Lisboa", "Arreglo de Madrid (indicaciones de procedencia)"], correcta: 3,
      retro: "El primer Arreglo de Madrid citado trata las indicaciones falsas o engañosas de procedencia.",
      fuente: "OMPI, Tratados administrados por la OMPI: Madrid: indicaciones de procedencia" },

    { n: 5, tipo: "opcion",
      texto: "Una productora cinematográfica analiza los derechos de los actores sobre sus interpretaciones audiovisuales. ¿Qué tratado es específico?",
      opciones: ["Tratado de Beijing", "WPPT", "Convenio de Bruselas", "Convenio Fonogramas"], correcta: 0,
      retro: "Beijing aborda las interpretaciones y ejecuciones audiovisuales.",
      fuente: "OMPI, Tratados administrados por la OMPI: Beijing" },

    { n: 6, tipo: "opcion",
      texto: "Una biblioteca diseña un servicio de acceso a libros para personas con discapacidad visual. ¿Qué tratado responde a esa finalidad?",
      opciones: ["Tratado de Beijing", "Tratado de Marrakech", "Convenio de Berna", "WCT"], correcta: 1,
      retro: "Marrakech facilita el acceso a obras publicadas para personas con dificultades de acceso al texto impreso.",
      fuente: "OMPI, Tratados administrados por la OMPI: Marrakech" },

    { n: 7, tipo: "opcion",
      texto: "Una oficina busca armonizar formalidades de solicitudes nacionales de patentes, no presentar solicitudes internacionales. ¿Qué tratado corresponde?",
      opciones: ["Arreglo de Estrasburgo", "Tratado de Budapest", "PLT", "PCT"], correcta: 2,
      retro: "PLT aborda formalidades de patentes; PCT es un sistema de solicitud internacional.",
      fuente: "OMPI, Tratados administrados por la OMPI: PLT y PCT" },

    { n: 8, tipo: "opcion",
      texto: "Una empresa deportiva consulta el tratado específicamente dedicado al símbolo olímpico. ¿Cuál es?",
      opciones: ["Tratado de Singapur", "Convenio de París", "Tratado de Riad", "Tratado de Nairobi"], correcta: 3,
      retro: "Nairobi protege el símbolo olímpico.",
      fuente: "OMPI, Tratados administrados por la OMPI: Nairobi" },

    { n: 9, tipo: "opcion",
      texto: "Una empresa biotecnológica necesita el reconocimiento internacional del depósito de microorganismos para un procedimiento de patente. ¿Qué instrumento corresponde?",
      opciones: ["Tratado de Budapest", "Arreglo de Estrasburgo", "PLT", "PCT"], correcta: 0,
      retro: "Budapest se ocupa del depósito de microorganismos.",
      fuente: "OMPI, Tratados administrados por la OMPI: Budapest" },

    { n: 10, tipo: "opcion",
      texto: "Una empresa de muebles quiere gestionar el registro internacional de sus diseños, no clasificarlos. ¿Qué instrumento debe considerar?",
      opciones: ["Tratado de Riad", "Arreglo de La Haya", "Arreglo de Niza", "Arreglo de Locarno"], correcta: 1,
      retro: "La Haya corresponde al registro internacional de diseños.",
      fuente: "OMPI, Tratados administrados por la OMPI: La Haya" },

    { n: 11, tipo: "opcion",
      texto: "Una asociación agrícola busca un sistema internacional de registro de denominaciones de origen. ¿Cuál corresponde?",
      opciones: ["Arreglo de Madrid (indicaciones de procedencia)", "Arreglo de Madrid (marcas)", "Arreglo de Lisboa", "Arreglo de Niza"], correcta: 2,
      retro: "Lisboa se refiere al registro internacional de denominaciones de origen.",
      fuente: "OMPI, Tratados administrados por la OMPI: Lisboa" },

    { n: 12, tipo: "opcion",
      texto: "Una empresa tecnológica desea iniciar la búsqueda de protección por patente en varios países mediante una solicitud internacional. ¿Qué instrumento corresponde?",
      opciones: ["PLT", "Arreglo de Estrasburgo", "Tratado de Budapest", "PCT"], correcta: 3,
      retro: "PCT facilita la solicitud internacional, no concede por sí mismo una patente mundial.",
      fuente: "OMPI, Tratados administrados por la OMPI: PCT" },

    { n: 13, tipo: "opcion",
      texto: "Un gestor de marcas debe ordenar los productos y servicios que distinguirá un signo. ¿Qué clasificación utiliza?",
      opciones: ["Niza", "Viena", "Estrasburgo", "Locarno"], correcta: 0,
      retro: "Niza clasifica productos y servicios para marcas.",
      fuente: "OMPI, Tratados administrados por la OMPI: Niza" },

    { n: 14, tipo: "opcion",
      texto: "Una oficina quiere organizar documentos de patentes por campos tecnológicos. ¿Qué clasificación corresponde?",
      opciones: ["Locarno", "Estrasburgo", "Niza", "Viena"], correcta: 1,
      retro: "Estrasburgo establece la clasificación internacional de patentes.",
      fuente: "OMPI, Tratados administrados por la OMPI: Estrasburgo" },

    { n: 15, tipo: "opcion",
      texto: "Un investigador estudia propiedad intelectual, recursos genéticos y conocimientos tradicionales asociados. ¿Qué instrumento aborda específicamente ese conjunto?",
      opciones: ["Convenio de París", "Tratado de Washington", "Tratado GRATK", "Tratado de Budapest"], correcta: 2,
      retro: "GRATK aborda esas tres materias.",
      fuente: "OMPI, Tratados administrados por la OMPI: GRATK" },

    { n: 16, tipo: "opcion",
      texto: "Un investigador termina un artículo original sin registrarlo. ¿Qué condición determina el nacimiento de los derechos de autor?",
      opciones: ["La primera comercialización", "La publicación en revista", "La inscripción administrativa", "La creación de la obra"], correcta: 3,
      retro: "La creación origina los derechos sin formalidades.",
      fuente: "Código Ingenios (2016), art. 101-102" },

    { n: 17, tipo: "opcion",
      texto: "Una empresa desarrolla una aplicación original. ¿Qué elemento es protegible por derecho de autor?",
      opciones: ["La expresión original del programa", "La idea general de automatizar", "El método matemático en sí mismo", "El procedimiento comercial en sí mismo"], correcta: 0,
      retro: "La expresión original es protegible, no ideas o métodos en sí.",
      fuente: "Código Ingenios (2016), art. 104 y 107" },

    { n: 18, tipo: "opcion",
      texto: "Una editorial traduce una novela con derechos patrimoniales vigentes. ¿Qué requiere para la protección de la traducción original como obra derivada?",
      opciones: ["Cambiar el título", "Autorización del titular de la obra originaria", "Solo mencionar al autor", "Registrar primero la traducción"], correcta: 1,
      retro: "La protección de obras derivadas presupone la autorización correspondiente.",
      fuente: "Código Ingenios (2016), art. 105" },

    { n: 19, tipo: "opcion",
      texto: "Una sociedad adquiere derechos patrimoniales de una novela. ¿Qué condición adquiere?",
      opciones: ["Titular de la paternidad moral", "Coautora por cesión", "Titular patrimonial, sin ser autora", "Autora por registro"], correcta: 2,
      retro: "La autoría corresponde a personas naturales.",
      fuente: "Código Ingenios (2016), art. 108" },

    { n: 20, tipo: "opcion",
      texto: "Una universidad utiliza una tesis original con fines académicos no comerciales. ¿Qué régimen establece el Código?",
      opciones: ["Dominio público automático", "Titularidad exclusiva de la universidad", "Cesión obligatoria al centro educativo", "Titularidad del autor y licencia institucional gratuita, intransferible y no exclusiva"], correcta: 3,
      retro: "La licencia institucional no elimina la titularidad del autor.",
      fuente: "Código Ingenios (2016), art. 114" },

    { n: 21, tipo: "opcion",
      texto: "Dos investigadores crean una obra unitaria en colaboración. ¿Qué necesitan para divulgarla por primera vez?",
      opciones: ["Consentimiento de todos los autores", "Consentimiento del primer autor únicamente", "Registro previo en sustitución del consentimiento", "Acuerdo del financiador únicamente"], correcta: 0,
      retro: "La primera divulgación requiere consentimiento de todos.",
      fuente: "Código Ingenios (2016), art. 112" },

    { n: 22, tipo: "opcion",
      texto: "Una empresa reproduce el texto oficial de una resolución judicial. ¿Qué condición tiene ese texto?",
      opciones: ["Obra derivada de la sentencia", "Materia no protegible por derecho de autor", "Obra protegida exclusivamente a favor del juez", "Obra colectiva privada del tribunal"], correcta: 1,
      retro: "Los textos judiciales oficiales se excluyen de protección.",
      fuente: "Código Ingenios (2016), art. 107" },

    { n: 23, tipo: "opcion",
      texto: "Una obra reúne requisitos para protección industrial y autoral. ¿Cómo se relacionan ambas?",
      opciones: ["La autoral impide la industrial", "Son necesariamente excluyentes", "Son independientes y compatibles", "La industrial extingue la autoral"], correcta: 2,
      retro: "El Código admite protección acumulada.",
      fuente: "Código Ingenios (2016), art. 103" },

    { n: 24, tipo: "opcion",
      texto: "Un cantante interpreta una composición ajena. ¿Cómo se relacionan sus derechos conexos con los del compositor?",
      opciones: ["Sustituyen los derechos del compositor", "Extinguen los derechos patrimoniales de la composición", "Convierten al cantante en coautor automáticamente", "No afectan la protección autoral del compositor"], correcta: 3,
      retro: "Los derechos conexos no afectan la protección de autor.",
      fuente: "Código Ingenios (2016), art. 221" },

    { n: 25, tipo: "opcion",
      texto: "Una compañía discográfica detecta copias no autorizadas de su fonograma. ¿Qué facultad específica puede invocar como productora?",
      opciones: ["Autorizar o prohibir la reproducción del fonograma", "Reivindicar la autoría de la letra por producirlo", "Impedir toda reventa lícita del ejemplar", "Exigir la paternidad sobre la composición"], correcta: 0,
      retro: "El productor controla la reproducción del fonograma.",
      fuente: "Código Ingenios (2016), art. 228-229" },

    { n: 26, tipo: "opcion",
      texto: "Un comerciante revende un ejemplar de fonograma introducido lícitamente en el comercio. ¿Qué derecho se agota respecto de esa reventa?",
      opciones: ["Comunicación pública de la obra", "Distribución del ejemplar", "Arrendamiento del ejemplar", "Reproducción del fonograma"], correcta: 1,
      retro: "El agotamiento afecta las sucesivas reventas, no el arrendamiento ni la reproducción.",
      fuente: "Código Ingenios (2016), art. 229" },

    { n: 27, tipo: "opcion",
      texto: "Una empresa pretende retransmitir emisiones ajenas sin autorización. ¿Qué titular puede invocar su derecho conexo sobre la emisión?",
      opciones: ["El distribuidor de receptores", "El comprador de un receptor", "El organismo de radiodifusión", "El anunciante por financiar publicidad"], correcta: 2,
      retro: "El organismo controla la retransmisión de sus emisiones.",
      fuente: "Código Ingenios (2016), art. 232" },

    { n: 28, tipo: "opcion",
      texto: "Un compositor desea ejercer directamente un derecho patrimonial exclusivo. ¿Qué regla general rige su afiliación a una sociedad de gestión colectiva?",
      opciones: ["Impide siempre la gestión individual", "Es obligatoria para cualquier derecho exclusivo", "Extingue la titularidad patrimonial", "Es voluntaria y no elimina el ejercicio directo"], correcta: 3,
      retro: "La afiliación es voluntaria; existen derechos de remuneración de gestión colectiva obligatoria que deben distinguirse.",
      fuente: "Código Ingenios (2016), art. 121 y 241" },

    { n: 29, tipo: "opcion",
      texto: "Un grupo de titulares desea constituir una sociedad de gestión colectiva. ¿Cuántos socios titulares ecuatorianos exige como mínimo el Código?",
      opciones: ["Cincuenta", "Veinticinco", "Cuarenta", "Cien"], correcta: 0,
      retro: "El mínimo legal es cincuenta.",
      fuente: "Código Ingenios (2016), art. 243" },

    { n: 30, tipo: "opcion",
      texto: "Una sociedad propone tarifas por uso de su repertorio. ¿Qué condición debe observar?",
      opciones: ["Aprobación exclusiva del consejo sin autorización administrativa", "Razonabilidad, equidad, proporcionalidad y autorización administrativa", "Aprobación exclusiva de cada usuario sin autorización administrativa", "Tarifa uniforme obligatoria sin considerar uso"], correcta: 1,
      retro: "Las tarifas se someten a autorización de la autoridad competente.",
      fuente: "Código Ingenios (2016), art. 251" },

    /* ---------- II. EMPAREJAMIENTO ---------- */
    { n: 31, tipo: "emparejar",
      texto: "Una consultora asigna a cada cliente el instrumento general pertinente. Relacione las necesidades.",
      columnas: ["Necesidad / Ámbito", "Instrumento Correspondiente"],
      pares: [
        ["Propiedad industrial", "París"],
        ["Obras literarias y artísticas", "Berna"],
        ["Señales de programas por satélite", "Bruselas"],
        ["Símbolo olímpico", "Nairobi"]
      ],
      retro: "Los instrumentos tienen objetos diferenciados.",
      fuente: "OMPI, Tratados administrados por la OMPI: París, Berna, Bruselas, Nairobi" },

    { n: 32, tipo: "emparejar",
      texto: "Una industria cultural compara tratados especializados. Relacione cada ámbito.",
      columnas: ["Ámbito Especializado", "Tratado Correspondiente"],
      pares: [
        ["Derecho de autor en entorno digital", "WCT"],
        ["Intérpretes y productores de fonogramas, tratado de 1996", "WPPT"],
        ["Interpretaciones audiovisuales", "Beijing"],
        ["Acceso a textos para personas con discapacidad visual", "Marrakech"]
      ],
      retro: "Los tratados distinguen derechos de autor, prestaciones y acceso.",
      fuente: "OMPI, Tratados administrados por la OMPI: WCT, WPPT, Beijing, Marrakech" },

    { n: 33, tipo: "emparejar",
      texto: "Una empresa internacional asigna sistemas a sus trámites.",
      columnas: ["Trámite Internacional", "Sistema / Tratado"],
      pares: [
        ["Solicitud internacional de patente", "PCT"],
        ["Registro internacional de diseños", "La Haya"],
        ["Registro internacional de denominaciones de origen", "Lisboa"],
        ["Depósito de microorganismos para patentes", "Budapest"]
      ],
      retro: "Cada sistema facilita un trámite distinto.",
      fuente: "OMPI, Tratados administrados por la OMPI: Registro" },

    { n: 34, tipo: "emparejar",
      texto: "Una oficina organiza cuatro bases de datos. Relacione cada contenido con su clasificación.",
      columnas: ["Contenido", "Clasificación Internacional"],
      pares: [
        ["Productos y servicios de marcas", "Niza"],
        ["Diseños industriales", "Locarno"],
        ["Campos tecnológicos de patentes", "Estrasburgo"],
        ["Elementos figurativos de marcas", "Viena"]
      ],
      retro: "Las clasificaciones ordenan información, no conceden derechos.",
      fuente: "OMPI, Tratados administrados por la OMPI: Clasificación" },

    { n: 35, tipo: "emparejar",
      texto: "Un equipo compara tratados de armonización y protección especializada.",
      columnas: ["Materia y Año", "Tratado"],
      pares: [
        ["Formalidades de marcas, instrumento de 1994", "TLT"],
        ["Procedimientos de marcas, instrumento de 2006", "Singapur"],
        ["Formalidades de patentes, instrumento de 2000", "PLT"],
        ["Esquemas de trazado de circuitos integrados", "Washington"]
      ],
      retro: "Los ámbitos y fechas permiten distinguir los instrumentos.",
      fuente: "OMPI, Tratados administrados por la OMPI: TLT, Singapur, PLT, Washington" },

    { n: 36, tipo: "emparejar",
      texto: "Una consultora distingue las categorías de protección de distintas creaciones.",
      columnas: ["Creación o Elemento", "Categoría Jurídica"],
      pares: [
        ["Programa informático original", "Obra protegible"],
        ["Traducción original autorizada", "Obra derivada"],
        ["Texto oficial de sentencia", "Texto oficial excluido"],
        ["Método de operación en sí mismo", "Procedimiento no protegible"]
      ],
      retro: "Se protege la expresión original, no métodos ni textos oficiales excluidos.",
      fuente: "Código Ingenios (2016), art. 104-107" },

    { n: 37, tipo: "emparejar",
      texto: "Una firma determina la titularidad y representación en varios casos.",
      columnas: ["Supuesto de Hecho", "Figura Jurídica"],
      pares: [
        ["Escritor que crea una novela", "Autor persona natural"],
        ["Empresa que recibe derechos de explotación", "Titular patrimonial derivado"],
        ["Nombre del autor indicado habitualmente en la obra", "Presunción de autoría"],
        ["Editor identificado de obra anónima mientras el autor no se revele", "Representante del autor"]
      ],
      retro: "Autoría, titularidad, presunción y representación son figuras distintas.",
      fuente: "Código Ingenios (2016), art. 108, 110 y 117" },

    { n: 38, tipo: "emparejar",
      texto: "Una institución analiza modalidades de producción intelectual.",
      columnas: ["Proceso de Creación", "Modalidad de Obra"],
      pares: [
        ["Libro unitario creado conjuntamente", "Obra en colaboración"],
        ["Enciclopedia coordinada y divulgada por una editorial con aportes fusionados", "Obra colectiva"],
        ["Tesis original resultante de actividad académica", "Obra de institución educativa"],
        ["Traducción autorizada de novela", "Obra derivada"]
      ],
      retro: "La modalidad depende del proceso de creación y relación con obras anteriores.",
      fuente: "Código Ingenios (2016), art. 105, 112-114" },

    { n: 39, tipo: "emparejar",
      texto: "Una editorial identifica derechos exclusivos según la operación.",
      columnas: ["Operación", "Derecho Patrimonial Exclusivo"],
      pares: [
        ["Impresión de ejemplares", "Reproducción"],
        ["Lectura pública ante una audiencia", "Comunicación pública"],
        ["Venta de ejemplares físicos", "Distribución"],
        ["Traducción a otro idioma", "Transformación"]
      ],
      retro: "Cada operación representa una modalidad de explotación.",
      fuente: "Código Ingenios (2016), art. 120, 122-124" },

    { n: 40, tipo: "emparejar",
      texto: "Un escritor protege su vínculo personal con una obra.",
      columnas: ["Facultad Ejercida", "Derecho Moral"],
      pares: [
        ["Mantener inédita una novela", "Divulgación"],
        ["Exigir reconocimiento de autoría", "Paternidad"],
        ["Oponerse a deformación perjudicial para su reputación", "Integridad"],
        ["Consultar el ejemplar único en poder de tercero conforme a la ley", "Acceso al ejemplar"]
      ],
      retro: "Son facultades morales reconocidas al autor.",
      fuente: "Código Ingenios (2016), art. 118" },

    { n: 41, tipo: "emparejar",
      texto: "Una empresa de entretenimiento identifica los titulares según su participación.",
      columnas: ["Participación", "Titular"],
      pares: [
        ["Compositor de canción original", "Autor"],
        ["Cantante que interpreta la canción", "Artista intérprete"],
        ["Empresa que produce el fonograma", "Productor de fonogramas"],
        ["Entidad que transmite emisiones", "Organismo de radiodifusión"]
      ],
      retro: "La autoría se distingue de las categorías de derechos conexos.",
      fuente: "Código Ingenios (2016), art. 100, 108, 223, 227 y 232" },

    { n: 42, tipo: "emparejar",
      texto: "Un asesor distingue operaciones y derechos conexos.",
      columnas: ["Operación", "Figura o Derecho Aplicable"],
      pares: [
        ["Copia comercial de fonograma", "Reproducción"],
        ["Reventa de ejemplar lícitamente comercializado", "Agotamiento de distribución"],
        ["Nueva transmisión de una emisión ajena", "Retransmisión"],
        ["Alquiler de ejemplar vendido", "Arrendamiento no agotado"]
      ],
      retro: "El agotamiento de distribución no elimina otras facultades.",
      fuente: "Código Ingenios (2016), art. 228-229 y 232" },

    { n: 43, tipo: "emparejar",
      texto: "Una empresa analiza las prestaciones de una producción musical. Relacione cada situación con la regla jurídica.",
      columnas: ["Situación", "Regla Jurídica"],
      pares: [
        ["Protección de la interpretación junto al derecho del compositor", "Independencia de derechos conexos respecto al autor"],
        ["Artista que reclama reconocimiento de su nombre", "Derecho moral del intérprete"],
        ["Productor que controla copias de su fonograma", "Derecho exclusivo de reproducción"],
        ["Titular que cede derechos exclusivos sin perder remuneración irrenunciable prevista", "Remuneración equitativa"]
      ],
      retro: "Se distinguen facultades exclusivas, morales y de remuneración.",
      fuente: "Código Ingenios (2016), art. 221, 223, 225 y 228" },

    { n: 44, tipo: "emparejar",
      texto: "Un grupo prepara la constitución de una sociedad de gestión colectiva.",
      columnas: ["Aspecto Constitutivo", "Regla o Requisito"],
      pares: [
        ["Decisión de incorporarse a la sociedad", "Afiliación voluntaria"],
        ["Aprobación de estatutos", "Autoridad nacional competente"],
        ["Número mínimo de titulares ecuatorianos", "Cincuenta socios"],
        ["Acreditación de recursos para administrar los derechos eficazmente", "Requisito de funcionamiento"]
      ],
      retro: "La constitución y la autorización tienen requisitos específicos.",
      fuente: "Código Ingenios (2016), art. 241-244" },

    { n: 45, tipo: "emparejar",
      texto: "Una auditoría financiera verifica obligaciones ordinarias de una sociedad.",
      columnas: ["Obligación o Parámetro", "Límite o Periodicidad"],
      pares: [
        ["Gastos administrativos y de gestión ordinarios", "Máximo 30%"],
        ["Distribución obligatoria a titulares", "Mínimo 50%"],
        ["Publicación de balance y resultados", "Al menos anual"],
        ["Información detallada a socios", "Al menos semestral"]
      ],
      retro: "El Código establece límites ordinarios y obligaciones de transparencia; autoriza excepciones al límite de gastos bajo condiciones.",
      fuente: "Código Ingenios (2016), art. 246 y 249" },

    /* ---------- III. VERDADERO Y FALSO ---------- */
    { n: 46, tipo: "vf", respuesta: true,
      texto: "Una oficina que estudia los tratados administrados por la OMPI distingue protección, registro y clasificación como grupos funcionales.",
      justificacion: "La OMPI presenta esos tres grupos, además del convenio constitutivo. (OMPI: Clasificación general)" },

    { n: 47, tipo: "vf", respuesta: true,
      texto: "Un exportador que estudia el registro internacional de marcas encuentra tanto el Arreglo de Madrid sobre marcas como su Protocolo en el grupo de registro.",
      justificacion: "Ambos instrumentos figuran en ese grupo. (OMPI: Registro)" },

    { n: 48, tipo: "vf", respuesta: true,
      texto: "Una oficina que identifica elementos figurativos de marcas puede organizar esa información mediante el Acuerdo de Viena.",
      justificacion: "Viena clasifica elementos figurativos de marcas. (OMPI: Viena)" },

    { n: 49, tipo: "vf", respuesta: false, trampa: "embargables",
      texto: "Los derechos morales del autor son irrenunciables, inalienables, embargables e imprescriptibles.",
      justificacion: "El art. 118 del Código Ingenios establece que los derechos morales son *inembargables*, no embargables." },

    { n: 50, tipo: "vf", respuesta: true,
      texto: "El derecho de importación podrá ejercerse para suspender el ingreso de copias no autorizadas de una obra en puertos y fronteras, así como para retirar los ejemplares que ya hubieren egresado.",
      justificacion: "Facultad reconocida expresamente dentro del derecho exclusivo de importación (Código Ingenios, art. 125)." },

    { n: 51, tipo: "vf", respuesta: false, trampa: "nacional",
      texto: "En el procedimiento PCT, el solicitante tiene la posibilidad de modificar la solicitud internacional durante el examen preliminar nacional.",
      justificacion: "En el PCT el procedimiento corresponde al examen preliminar *internacional* (Capítulo II del PCT), no nacional." },

    { n: 52, tipo: "vf", respuesta: false,
      texto: "De conformidad con las disposiciones relativas a los titulares de derechos de autor, tanto las personas naturales como las personas jurídicas pueden ser consideradas autoras de una obra y titulares de sus derechos patrimoniales.",
      justificacion: "Solo la persona natural puede ser considerada autora; las personas jurídicas únicamente pueden ser titulares derivados de derechos patrimoniales (Código Ingenios, art. 108)." },

    { n: 53, tipo: "vf", respuesta: false,
      texto: "En las obras creadas bajo relación de dependencia laboral o por encargo, salvo pacto en contrario o disposición especial contenida en el Código Ingenios, la titularidad de las obras corresponderá al empleador o contratante.",
      justificacion: "En el Código Ingenios (art. 115), la regla general en obras bajo relación de dependencia o encargo es que la titularidad corresponde al autor, salvo pacto en contrario o disposición especial." },

    { n: 54, tipo: "vf", respuesta: true,
      texto: "Un autor que crea una obra bajo encargo conserva, como regla general y salvo pacto contrario o disposición especial, la titularidad de la obra.",
      justificacion: "El artículo establece esa regla general. (Código Ingenios, art. 115)" },

    { n: 55, tipo: "vf", respuesta: true,
      texto: "Una sociedad de gestión colectiva debe mantener una base de datos de información sobre las obras y prestaciones que administra.",
      justificacion: "El Código exige mantener una base de datos. (Código Ingenios, art. 250)" },

    { n: 56, tipo: "vf", respuesta: false,
      texto: "Una consultora clasifica el Convenio constitutivo de la OMPI como tratado de registro internacional.",
      justificacion: "El convenio constitutivo se distingue de los tres grupos funcionales. (OMPI: Convenio de la OMPI)" },

    { n: 57, tipo: "vf", respuesta: false,
      texto: "Una empresa de diseños sostiene que el Arreglo de Locarno es un sistema de registro internacional de diseños.",
      justificacion: "Locarno es clasificación, no registro. (OMPI: Locarno)" },

    { n: 58, tipo: "vf", respuesta: false,
      texto: "Una compañía discográfica identifica el Convenio Fonogramas como un tratado de clasificación de obras musicales.",
      justificacion: "Figura entre los tratados de protección. (OMPI: Convenio Fonogramas)" },

    { n: 59, tipo: "vf", respuesta: true,
      texto: "Constituye un derecho patrimonial del autor la distribución pública de ejemplares o copias de la obra mediante la venta, arrendamiento o alquiler.",
      justificacion: "Corresponde al contenido del derecho exclusivo de distribución reconocido en el Código Ingenios (art. 120 y 123)." },

    { n: 60, tipo: "vf", respuesta: true,
      texto: "Las sociedades de gestión colectiva son personas jurídicas sin fines de lucro, cuyo objeto social es la gestión colectiva de derechos patrimoniales de autor o derechos conexos, o de ambos.",
      justificacion: "Definición legal establecida en el Código Ingenios (art. 238)." },

    { n: 61, tipo: "vf", respuesta: true,
      texto: "Las sociedades de gestión colectiva deberán mantener actualizada una base de datos de acceso público con información clara y precisa de las obras, interpretaciones o ejecuciones, emisiones o fonogramas cuyos derechos de autor o derechos conexos gestionan.",
      justificacion: "Obligación expresa de transparencia y acceso público (Código Ingenios, art. 250)." },

    { n: 62, tipo: "vf", respuesta: false,
      texto: "Una oficina sostiene que el Tratado de Singapur se ocupa de formalidades de patentes, no de marcas.",
      justificacion: "Singapur se refiere al derecho de marcas. (OMPI: Singapur)" },

    { n: 63, tipo: "vf", respuesta: false,
      texto: "Una empresa de marcas afirma que el Protocolo de Madrid pertenece al grupo de clasificación.",
      justificacion: "Pertenece al grupo de registro. (OMPI: Protocolo de Madrid)" },

    { n: 64, tipo: "vf", respuesta: false,
      texto: "Un investigador afirma que la Convención de Roma protege exclusivamente las invenciones industriales.",
      justificacion: "Se refiere a artistas intérpretes, productores de fonogramas y organismos de radiodifusión. (OMPI: Roma)" },

    { n: 65, tipo: "vf", respuesta: false, trampa: "exclusiva",
      texto: "La autoridad nacional competente en materia de propiedad intelectual podrá otorgar licencias obligatorias para el territorio nacional de manera exclusiva, en los casos y para los tipos de obras establecidos en el Código Ingenios.",
      justificacion: "Las licencias obligatorias se conceden de manera *no exclusiva* (Código Ingenios, art. 217)." },

    { n: 66, tipo: "vf", respuesta: false, trampa: "exclusivamente",
      texto: "La remuneración equitativa por la comunicación pública de las interpretaciones y ejecuciones fijadas en fonogramas publicados con fines comerciales corresponderá exclusivamente a los productores de fonogramas.",
      justificacion: "Corresponde tanto a los artistas intérpretes o ejecutantes como a los productores de fonogramas (remuneración única compartida, art. 225 y 230)." },

    { n: 67, tipo: "vf", respuesta: true,
      texto: "La duración de la protección de los derechos de los artistas intérpretes o ejecutantes será de cincuenta años, contados a partir del primero de enero del año siguiente a aquel en que tuvo lugar la interpretación o ejecución, o de su fijación, según el caso.",
      justificacion: "Plazo de protección previsto para los derechos patrimoniales de los artistas intérpretes o ejecutantes (Código Ingenios, art. 226)." },

    { n: 68, tipo: "vf", respuesta: false,
      texto: "La afiliación de los titulares de derechos de autor o de derechos conexos a una sociedad de gestión colectiva será obligatoria.",
      justificacion: "La afiliación es voluntaria; ningún titular está obligado a pertenecer a una sociedad de gestión colectiva (Código Ingenios, art. 241)." },

    { n: 69, tipo: "vf", respuesta: true,
      texto: "El Convenio de Bruselas establece la obligación de los Estados contratantes de tomar medidas adecuadas para impedir la distribución no autorizada de señales portadoras de programas transmitidas por satélite.",
      justificacion: "Objeto central del Convenio sobre la distribución de señales portadoras de programas transmitidas por satélite (Convenio de Bruselas)." },

    { n: 70, tipo: "vf", respuesta: false,
      texto: "Una empresa de microelectrónica identifica el Tratado de Washington como un instrumento que ya ha entrado en vigor según el portal consultado.",
      justificacion: "El portal de la OMPI lo incluye entre los instrumentos que todavía no han entrado en vigor. (OMPI: Washington)" },

    { n: 71, tipo: "vf", respuesta: false,
      texto: "Un editor de una obra anónima adquiere definitivamente la condición de autor por aparecer identificado en ella.",
      justificacion: "Actúa como representante hasta que el autor revele su identidad y justifique su calidad. (Código Ingenios, art. 117)" },

    { n: 72, tipo: "vf", respuesta: false,
      texto: "Una empresa que compra un ejemplar de fonograma puede arrendarlo comercialmente invocando el agotamiento del derecho de distribución.",
      justificacion: "El agotamiento no afecta el derecho exclusivo de impedir el arrendamiento. (Código Ingenios, art. 229)" },

    { n: 73, tipo: "vf", respuesta: false,
      texto: "Una sociedad puede decidir unilateralmente pagar las recaudaciones después del semestre siguiente a su percepción, sin autorización administrativa.",
      justificacion: "El reparto debe efectuarse conforme a los plazos legales y estatutarios bajo supervisión administrativa, sin postergación unilateral arbitraria (Código Ingenios, art. 249)." },

    { n: 74, tipo: "vf", respuesta: true,
      texto: "Los derechos de propiedad intelectual constituyen una excepción al dominio público para incentivar el desarrollo tecnológico, científico y artístico, y responderán a la función y responsabilidad social.",
      justificacion: "Principio rector consagrado expresamente en el Código Ingenios (art. 85)." },

    { n: 75, tipo: "vf", respuesta: true,
      texto: "No son objeto de protección por el derecho de autor las ideas contenidas en las obras literarias y artísticas, el contenido ideológico o técnico de las obras científicas, ni su aprovechamiento industrial o comercial.",
      justificacion: "Exclusión expresa establecida en el Código Ingenios (art. 107)." },

    { n: 76, tipo: "vf", respuesta: true,
      texto: "Constituye un derecho moral del autor reivindicar la paternidad de su obra en cualquier momento y exigir que se mencione o se excluya su nombre o seudónimo cuando lo permita el uso normal de la obra.",
      justificacion: "Facultad moral de paternidad reconocida al autor en el Código Ingenios (art. 118)." }
  ],

  /*
    Nota de estudio añadida (NO está en el banco): de qué trata cada tratado.
    Se muestra como "Tu elección" cuando eliges un tratado incorrecto en las preguntas 1 a 15,
    para que veas por qué esa opción no era.
  */
  glosario: {
    "Convenio de París": "propiedad industrial en general: patentes, marcas y diseños industriales.",
    "Convenio de Berna": "obras literarias y artísticas (derecho de autor).",
    "Convenio Fonogramas": "protege a los productores de fonogramas contra copias no autorizadas.",
    "Convención de Roma": "artistas intérpretes, productores de fonogramas y organismos de radiodifusión.",
    "Tratado de Beijing": "interpretaciones y ejecuciones audiovisuales.",
    "Convenio de Bruselas": "señales portadoras de programas transmitidas por satélite.",
    "WPPT": "tratado de 1996 sobre interpretaciones o ejecuciones y fonogramas.",
    "WCT": "derecho de autor en el entorno digital.",
    "Tratado de Marrakech": "acceso a obras publicadas para personas con discapacidad visual.",
    "Arreglo de Niza": "clasificación de productos y servicios para marcas.",
    "Niza": "clasificación de productos y servicios para marcas.",
    "Viena": "clasificación de los elementos figurativos de las marcas.",
    "Arreglo de Estrasburgo": "clasificación internacional de patentes.",
    "Estrasburgo": "clasificación internacional de patentes.",
    "Arreglo de Locarno": "clasificación de diseños industriales (clasifica, no registra).",
    "Locarno": "clasificación de diseños industriales.",
    "Arreglo de La Haya": "registro internacional de diseños industriales.",
    "Arreglo de Lisboa": "registro internacional de denominaciones de origen.",
    "Arreglo de Madrid (marcas)": "registro internacional de marcas.",
    "Arreglo de Madrid (indicaciones de procedencia)": "indicaciones de procedencia falsas o engañosas.",
    "Tratado PLT": "armoniza formalidades de solicitudes nacionales y regionales de patentes.",
    "PLT": "armoniza formalidades de solicitudes nacionales y regionales de patentes.",
    "PCT": "solicitud internacional de patentes (no concede una patente mundial).",
    "Tratado de Budapest": "depósito de microorganismos para procedimientos de patente.",
    "Tratado de Singapur": "procedimientos de registro de marcas (2006).",
    "Tratado de Riad": "formalidades para proteger diseños industriales (2024).",
    "Tratado de Nairobi": "protección del símbolo olímpico.",
    "Tratado de Washington": "esquemas de trazado de circuitos integrados (aún no está en vigor).",
    "Tratado GRATK": "propiedad intelectual, recursos genéticos y conocimientos tradicionales asociados."
  }
};
