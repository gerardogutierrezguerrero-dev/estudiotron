/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "fibroadenoma",
  sistema: "mama",
  orden: 32,
  titulo: "Bolita en el seno de una joven",
  resumen: "Estación ECOE-MT: mujer de 22 años que se palpó una “bolita” en la mama izquierda hace un mes; está muy preocupada por cáncer.",
  dificultad: "Básico",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "K.N.F., 22 años",
    ficha: [["Sexo", "Femenino"], ["Ocupación", "Estudiante de enfermería"], ["Escolaridad", "Universidad"], ["Vive en", "Con sus padres"]],
    motivo: "“Me encontré una bolita en el seno izquierdo y tengo miedo de que sea cáncer.”",
    escenario: "Consulta externa. Viene sola, se nota ansiosa.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Cuándo la notó y ha cambiado?", a: "Hace <b>1 mes</b>, al bañarse. <b>No ha crecido</b>; no cambia con la menstruación.", clave: true },
    { cat: "sem", q: "¿Duele? ¿Cómo la siente?", a: "<b>No duele</b>; “se mueve como una canica”.", clave: true },
    { cat: "alarma", q: "¿Salida de líquido o sangre por el pezón? ¿Cambios en la piel?", a: "Ninguno.", clave: true },
    { cat: "alarma", q: "¿Bolitas en la axila? ¿Pérdida de peso?", a: "No." },
    { cat: "riesgo", q: "¿Familiares con cáncer de mama u ovario?", a: "<b>Tía materna</b> con cáncer de mama a los 58 años. Madre sana.", clave: true },
    { cat: "riesgo", q: "Menarca, embarazos, anticonceptivos, tabaco", a: "Menarca a los 12; sin embarazos; anticonceptivos orales desde hace 2 años; no fuma.", clave: true },
    { q: "¿Fecha de la última menstruación?", a: "Hace 8 días (fase folicular: buen momento para explorar)." },
  ],
  signos: [
    { l: "TA", v: "112/72" },
    { l: "FC", v: "84 lpm" },
    { l: "FR", v: "16 rpm" },
    { l: "Temp", v: "36.6 °C" },
    { l: "IMC", v: "22" },
  ],
  signosNota: "Signos normales.",
  inspeccionGeneral: "Joven sana, ansiosa.",
  exploracion: {
    regiones: [
      {
        id: "mama-insp",
        nombre: "Inspección de ambas mamas",
        orden: ["I"],
        maniobras: [
          { n: "Sentada con brazos a los lados", fase: "I", rel: true, r: "Mamas simétricas, piel normal, pezones sin retracción." },
          { n: "Brazos arriba y manos en la cadera (contracción pectoral)", fase: "I", rel: true, r: "<b>Sin retracción ni hoyuelos</b>." },
        ],
      },
      {
        id: "mama-palp",
        nombre: "Palpación mamaria (en decúbito)",
        orden: ["P"],
        maniobras: [
          { n: "Palpación sistemática de mama izquierda (líneas verticales)", fase: "P", rel: true, r: "Nódulo de <b>2 cm</b> en el <b>cuadrante superoexterno, a las 2, a 4 cm del pezón</b>: <b>redondo, liso, elástico, muy móvil</b>, no doloroso, bien delimitado." },
          { n: "Palpación de mama derecha", fase: "P", rel: true, r: "Sin masas." },
          { n: "Compresión del pezón", fase: "P", rel: false, r: "Sin secreción." },
        ],
      },
      {
        id: "ganglios",
        nombre: "Ganglios",
        orden: ["P"],
        maniobras: [
          { n: "Axilares (centrales, pectorales, laterales, subescapulares)", fase: "P", rel: true, r: "<b>No palpables</b>." },
          { n: "Supraclaviculares e infraclaviculares", fase: "P", rel: true, r: "No palpables." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome de masa mamaria de características benignas", ok: true, exp: "Redonda, lisa, elástica, móvil, sin cambios de piel ni ganglios." },
    { t: "Síndrome de masa mamaria sospechosa de malignidad", ok: false, exp: "No es dura, irregular ni fija; sin retracción ni ganglios." },
    { t: "Síndrome de mastitis", ok: false, exp: "No hay dolor, calor ni fiebre." },
    { t: "Síndrome de secreción por el pezón", ok: false },
  ],
  diagnostico: [
    { t: "Fibroadenoma de mama izquierda", ok: true, exp: "Masa más frecuente en menores de 30 con características típicas." },
    { t: "Carcinoma de mama", ok: false, exp: "Raro a esta edad y sin rasgos sospechosos; se confirma con imagen." },
    { t: "Quiste mamario", ok: false, exp: "Más típico de 30–50 años, tenso y doloroso con el ciclo; el USG distingue." },
    { t: "Absceso mamario", ok: false, exp: "Sin dolor, calor ni lactancia." },
  ],
  estudios: [
    { t: "USG mamario", ok: true, resultado: "Nódulo <b>ovalado, circunscrito, paralelo a la piel, hipoecoico homogéneo</b>, 19 × 12 mm, sin sombra acústica: <b>BI-RADS 3</b> (probablemente benigno)." },
    { t: "Mastografía", ok: false, exp: "Poco útil en mama densa de una mujer de 22 años; el USG es el primer estudio." },
    { t: "Biopsia con aguja gruesa de inicio", ok: false, exp: "BI-RADS 3 en una joven permite vigilancia; biopsia si crece o la paciente lo prefiere." },
    { t: "Marcadores tumorales (CA 15-3)", ok: false, exp: "No sirven para diagnosticar." },
  ],
  cierre: {
    resumen: "<p>Mujer de 22 años con masa <b>redonda, lisa, elástica y muy móvil</b>, indolora, estable, sin cambios cutáneos ni adenopatías: características <b>benignas</b>. El USG la clasifica como <b>BI-RADS 3</b>, compatible con <b>fibroadenoma</b>.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Redonda, lisa, elástica, muy móvil", "Características benignas"],
        ["Sin retracción ni piel de naranja", "Sin infiltración"],
        ["Sin adenopatías axilares", "Sin diseminación"],
        ["USG: ovalado, circunscrito, paralelo a la piel", "BI-RADS 3"],
      ],
    },
    perlas: [
      "Describe la masa con <b>ubicación horaria y distancia al pezón</b>, tamaño, consistencia, bordes y movilidad.",
      "En menores de 30–35 años el primer estudio es el <b>USG</b>.",
      "Explora la mama en la <b>fase folicular</b> (5–10 días tras la menstruación).",
    ],
    tratamiento: "<ul><li>Vigilancia con USG en 6 meses; biopsia o resección si crece, es &gt; 3 cm o la paciente lo prefiere.</li></ul>",
  },
  estacion: {
    puerta: "Paciente femenina de 22 años que se palpó una masa en la mama. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique a la paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle en qué consiste la exploración mamaria, pedir consentimiento, ofrecer chaperón y cubrir lo que no se explora"),
    signosInterp: [
      { t: "Signos vitales normales", ok: true },
      { t: "Taquicardia que sugiere infección", ok: false, exp: "FC 84 es normal." },
      { t: "Fiebre", ok: false },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura origina la masa?", ops: [
        { t: "El lobulillo mamario: proliferación benigna del estroma y del epitelio (tumor fibroepitelial)", ok: true },
        { t: "El conducto galactóforo principal con papiloma", ok: false, exp: "Daría secreción por el pezón." },
        { t: "Un ganglio axilar", ok: false, exp: "Está dentro del parénquima mamario." },
      ] },
      { item: "B2", q: "¿Cómo correlacionas la historia con la exploración?", ops: [
        { t: "Masa indolora y estable que a la palpación es lisa, elástica y muy móvil, sin cambios de piel ni ganglios: características benignas", ok: true },
        { t: "Masa dura y fija con retracción: sospechosa", ok: false },
        { t: "Masa dolorosa cíclica: fibroquística", ok: false, exp: "No cambia con el ciclo ni duele." },
      ] },
      { item: "B3", q: "¿Cuál es su riesgo de cáncer?", ops: [
        { t: "Bajo: 22 años y un familiar de segundo grado con cáncer posmenopáusico; no cumple criterios de alto riesgo hereditario", ok: true },
        { t: "Alto, porque tiene una tía con cáncer", ok: false, exp: "Un familiar de segundo grado diagnosticado a los 58 años no la hace de alto riesgo." },
        { t: "Ninguno, nunca tendrá cáncer", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Confirmar con USG que es sólida y benigna, descartar malignidad y vigilar; atender su ansiedad", ok: true },
        { t: "Mastografía urgente y biopsia", ok: false },
        { t: "Decirle que no es nada sin estudios", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Quiste mamario", ok: true, exp: "El USG distingue sólido de líquido." },
      { t: "Tumor phyllodes", ok: true, exp: "Crece rápido y es grande; vigilar el crecimiento." },
      { t: "Carcinoma de mama", ok: true, exp: "Poco probable; descartarlo es parte del abordaje." },
      { t: "Cambios fibroquísticos", ok: true, exp: "Nodularidad dolorosa cíclica." },
      { t: "Mastitis", ok: false, exp: "No hay inflamación." },
      { t: "Ginecomastia", ok: false, exp: "Es de varones." },
    ],
    interpretacion: [
      { t: "USG con nódulo ovalado, circunscrito, paralelo a la piel, sin sombra: BI-RADS 3, compatible con fibroadenoma; vigilancia en 6 meses", ok: true },
      { t: "BI-RADS 5, requiere cirugía", ok: false },
      { t: "Quiste simple", ok: false, exp: "Es hipoecoico sólido, no anecoico." },
      { t: "Estudio no concluyente: repetir mañana", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que la bolita tiene las características de un tumor benigno muy común en mujeres jóvenes, que no es cáncer",
      tecnicismo: "Presenta nódulo sólido BI-RADS 3 compatible con fibroadenoma",
      plan: "Explicar que se vigilará con ultrasonido en 6 meses y que se puede retirar si crece o si ella lo prefiere",
      alarma: "Señalar signos de alarma: crecimiento rápido, piel retraída, secreción con sangre o bolitas en la axila",
      extra: ["Validar su preocupación y explicarle cómo autoexplorarse después de la menstruación"],
      falsa: "Decirle que seguramente es cáncer y que debe operarse de inmediato",
    }),
    verbaliza: [
      "“Inspecciono con los brazos a los lados, arriba y con contracción pectoral.”",
      "“Masa de 2 cm a las 2, a 4 cm del pezón: redonda, lisa, elástica y muy móvil.”",
      "“Ganglios axilares y supraclaviculares no palpables.”",
    ],
  },
});
