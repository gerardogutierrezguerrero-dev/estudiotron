/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "nefritico",
  sistema: "genitourinario",
  orden: 25,
  titulo: "Orina color refresco de cola y párpados hinchados",
  resumen: "Estación ECOE-MT: adolescente de 12 años con edema palpebral, orina oscura y cefalea, dos semanas después de una infección de garganta.",
  dificultad: "Intermedio",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  sxClave: ["nefritico"],
  paciente: {
    nombre: "E.R.C., 12 años",
    ficha: [["Sexo", "Masculino"], ["Escolaridad", "Sexto de primaria"], ["Informante", "Su madre (confiable)"], ["Vive en", "Con sus padres y dos hermanos"]],
    motivo: "Madre: “Amaneció con los ojos hinchados y su orina está como Coca-Cola.”",
    escenario: "Consulta de urgencias pediátricas. El paciente y su madre.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Desde cuándo y cómo empezó la hinchazón?", a: "Desde hace <b>3 días</b>, en los <b>párpados al despertar</b>; ahora también en los tobillos por la tarde.", clave: true },
    { cat: "sem", q: "¿Cómo es la orina y cuánta hace?", a: "<b>Color refresco de cola</b>, sin espuma; <b>orina menos</b> de lo normal (2 veces al día).", clave: true },
    { cat: "alarma", q: "¿Dolor de cabeza, visión borrosa, convulsiones, falta de aire?", a: "<b>Cefalea</b> frontal desde ayer; sin alteraciones visuales ni convulsiones. Algo de tos al acostarse.", clave: true },
    { cat: "alarma", q: "¿Dolor al orinar, fiebre ahora, dolor de espalda?", a: "Sin disuria ni fiebre actual; leve dolor lumbar sordo." },
    { cat: "riesgo", q: "¿Ha estado enfermo en las últimas semanas?", a: "Hace <b>2 semanas</b> tuvo <b>dolor de garganta con fiebre</b> y “pus en las anginas”; no completó el antibiótico.", clave: true },
    { cat: "riesgo", q: "¿Enfermedades previas, familiares con enfermedad renal o lupus?", a: "Sano. Sin antecedentes familiares renales ni autoinmunes." },
    { q: "¿Lesiones en la piel recientes?", a: "No." },
  ],
  signos: [
    { l: "TA", v: "142/94", estado: "alto" },
    { l: "FC", v: "88 lpm" },
    { l: "FR", v: "22 rpm", estado: "alto" },
    { l: "Temp", v: "36.7 °C" },
    { l: "SpO₂", v: "96 %" },
    { l: "Peso", v: "44 kg (+3 kg)", estado: "alto" },
  ],
  signosNota: "<b>Hipertensión</b> para su edad (por encima del percentil 95 y ≥ 140/90 en ≥ 13 años: estadio 2) y aumento de peso: <b>retención de sodio y agua</b>.",
  inspeccionGeneral: "Facies abotagada con edema palpebral bilateral; activo, sin dificultad respiratoria.",
  exploracion: {
    regiones: [
      {
        id: "cabeza",
        nombre: "Cabeza y cuello",
        maniobras: [
          { n: "Edema palpebral y facial", fase: "I", rel: true, r: "<b>Edema palpebral</b> bilateral, firme." },
          { n: "Faringe y amígdalas", fase: "I", rel: true, r: "Amígdalas de tamaño normal, sin exudado (infección ya resuelta)." },
          { n: "Fondo de ojo", fase: "I", rel: true, r: "Sin papiledema ni hemorragias." },
          { n: "PVY", fase: "I", rel: true, r: "Discretamente elevada (sobrecarga de volumen)." },
        ],
      },
      {
        id: "torax",
        nombre: "Tórax y corazón",
        maniobras: [
          { n: "Auscultación pulmonar en bases", fase: "A", rel: true, r: "<b>Crepitantes finos</b> en ambas bases." },
          { n: "Auscultación cardiaca", fase: "A", rel: true, r: "Rítmico, <b>R3</b> suave; sin soplos." },
        ],
      },
      {
        id: "abdomen",
        nombre: "Abdomen y extremidades",
        orden: ["I", "A", "Pe", "P"],
        maniobras: [
          { n: "Matidez cambiante", fase: "Pe", rel: false, r: "Negativa: sin ascitis." },
          { n: "Puñopercusión lumbar", fase: "Pe", rel: true, r: "Molestia leve bilateral (riñones inflamados)." },
          { n: "Edema en miembros inferiores", fase: "P", rel: true, r: "Edema pretibial leve con fóvea 1+." },
        ],
      },
      {
        id: "piel",
        nombre: "Piel",
        orden: ["I", "P"],
        maniobras: [
          { n: "Búsqueda de impétigo o exantema", fase: "I", rel: false, r: "Sin lesiones." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome nefrítico", ok: true, exp: "Hematuria macroscópica, HAS, edema y oliguria." },
    { t: "Síndrome de sobrecarga de volumen / insuficiencia cardiaca congestiva", ok: true, exp: "Crepitantes, R3, PVY ↑ y aumento de peso." },
    { t: "Síndrome hipertensivo", ok: true, exp: "TA 142/94 con cefalea." },
    { t: "Síndrome nefrótico", ok: false, exp: "El edema es moderado, sin orina espumosa y con hematuria e HAS." },
    { t: "Síndrome urinario infeccioso", ok: false, exp: "Sin fiebre ni disuria." },
  ],
  diagnostico: [
    { t: "Glomerulonefritis aguda postestreptocócica", ok: true, exp: "Nefrítico 2 semanas después de faringoamigdalitis." },
    { t: "Nefropatía por IgA", ok: false, exp: "La hematuria aparece durante la infección, no semanas después." },
    { t: "Síndrome nefrótico de cambios mínimos", ok: false, exp: "Daría proteinuria masiva sin hematuria ni HAS." },
    { t: "Pielonefritis", ok: false, exp: "Sin fiebre ni leucocituria." },
  ],
  estudios: [
    { t: "EGO con sedimento", ok: true, resultado: "<b>Eritrocitos dismórficos</b> abundantes, <b>cilindros eritrocitarios</b>, proteína ++ (no nefrótica)." },
    { t: "Creatinina, urea y electrolitos", ok: true, resultado: "Creatinina <b>1.3 mg/dL</b> (elevada para su edad), K 5.1." },
    { t: "Complemento C3 y C4", ok: true, resultado: "<b>C3 bajo</b> (42 mg/dL); C4 normal." },
    { t: "Antiestreptolisinas O (ASO)", ok: true, resultado: "<b>Elevadas</b> (800 UI/mL)." },
    { t: "Biopsia renal inmediata", ok: false, exp: "Solo si la evolución es atípica (C3 bajo &gt; 8 semanas o deterioro rápido)." },
    { t: "Urocultivo", ok: false, exp: "No hay datos de infección urinaria." },
  ],
  cierre: {
    resumen: "<p>Adolescente con <b>hematuria macroscópica, edema palpebral, oliguria e hipertensión</b> 2 semanas después de una faringoamigdalitis: <b>síndrome nefrítico</b> con sobrecarga de volumen. Cilindros eritrocitarios, C3 bajo y ASO altas confirman <b>glomerulonefritis postestreptocócica</b>.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Orina color cola + cilindros eritrocitarios", "Hematuria glomerular"],
        ["TA 142/94, edema palpebral, +3 kg", "Retención de sodio y agua"],
        ["Crepitantes, R3, PVY ↑", "Sobrecarga de volumen"],
        ["Faringitis 2 semanas antes + C3 bajo", "Postinfecciosa (inmunocomplejos)"],
      ],
    },
    perlas: [
      "Nefrítico = <b>HAS + hematuria</b>; nefrótico = <b>edema masivo + espuma</b>.",
      "La latencia separa la postestreptocócica (1–3 semanas) de la IgA (simultánea).",
      "El C3 suele normalizarse en 6–8 semanas; si no, piensa en otra glomerulopatía.",
    ],
    tratamiento: "<ul><li>Restricción de sodio y líquidos, diurético de asa y antihipertensivo.</li><li>Antibiótico si persiste infección estreptocócica.</li><li>Vigilancia de TA, diuresis, creatinina y potasio.</li></ul>",
  },
  estacion: {
    puerta: "Paciente masculino de 12 años que acude con su madre por edema y orina oscura. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique al paciente y a su madre su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Presentarme con el niño y con su madre, explicar lo que haré con lenguaje adecuado a su edad y pedir permiso a ambos"),
    signosInterp: [
      { t: "Hipertensión para su edad, taquipnea leve y aumento de peso: retención de sodio y agua con sobrecarga de volumen", ok: true },
      { t: "TA normal para su edad", ok: false, exp: "142/94 es hipertensión estadio 2 en un adolescente." },
      { t: "Choque", ok: false },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura renal está afectada?", ops: [
        { t: "El glomérulo: el depósito de inmunocomplejos lo inflama, deja pasar eritrocitos y reduce la filtración", ok: true },
        { t: "El túbulo colector", ok: false },
        { t: "La pelvis renal", ok: false, exp: "Sería infección o lito, sin cilindros eritrocitarios." },
      ] },
      { item: "B2", q: "¿Cómo explicas el edema y la HAS?", ops: [
        { t: "Al filtrar menos, el riñón retiene sodio y agua: aumenta el volumen (edema, HAS, crepitantes, R3)", ok: true },
        { t: "Por pérdida masiva de proteínas en la orina", ok: false, exp: "Ese es el mecanismo del nefrótico." },
        { t: "Por alergia", ok: false },
      ] },
      { item: "B3", q: "¿Qué antecedente explica la fisiopatología?", ops: [
        { t: "Faringoamigdalitis por estreptococo del grupo A no tratada por completo, 2 semanas antes (latencia de inmunocomplejos)", ok: true },
        { t: "Tomar poca agua", ok: false },
        { t: "Antecedente familiar de diabetes", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Controlar la sobrecarga y la HAS (riesgo de edema pulmonar y encefalopatía), vigilar función renal y potasio; descartar glomerulonefritis rápidamente progresiva", ok: true },
        { t: "Dar antibiótico y enviarlo a casa", ok: false },
        { t: "Pedir biopsia hoy mismo", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Nefropatía por IgA", ok: true, exp: "Se distingue por la latencia y el C3 normal." },
      { t: "Nefritis lúpica", ok: true, exp: "Considerar si C4 también está bajo o hay datos sistémicos." },
      { t: "Síndrome nefrótico", ok: true, exp: "Proteinuria no nefrótica y presencia de HAS/hematuria lo descartan." },
      { t: "Síndrome urémico hemolítico", ok: true, exp: "No hay diarrea, anemia ni trombocitopenia." },
      { t: "Cistitis hemorrágica", ok: false, exp: "Los cilindros eritrocitarios indican origen glomerular." },
      { t: "Litiasis", ok: false, exp: "No hay cólico." },
    ],
    interpretacion: [
      { t: "Cilindros eritrocitarios y eritrocitos dismórficos con creatinina elevada, C3 bajo y ASO altas: glomerulonefritis postestreptocócica", ok: true },
      { t: "Proteinuria nefrótica", ok: false, exp: "Es ++, no masiva." },
      { t: "Infección urinaria", ok: false },
      { t: "Estudios normales", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarles que los filtros de los riñones se inflamaron por la infección de garganta y por eso retiene líquido y sube la presión",
      tecnicismo: "Cursa con glomerulonefritis aguda postinfecciosa con hipocomplementemia",
      plan: "Explicar que necesita hospitalizarse para controlar presión y líquidos, con poca sal y valoración por nefrología pediátrica",
      alarma: "Señalar signos de alarma: dolor de cabeza intenso, convulsiones, falta de aire o que deje de orinar",
      extra: ["Explicar que la mayoría de los niños se recuperan por completo en semanas"],
      falsa: "Decirles que es una alergia y que le den antihistamínico",
    }),
    verbaliza: [
      "“Hematuria, hipertensión y edema: síndrome nefrítico.”",
      "“Hay crepitantes y R3: sobrecarga de volumen.”",
      "“La infección de garganta fue hace 2 semanas: latencia típica de la postestreptocócica.”",
    ],
  },
});
