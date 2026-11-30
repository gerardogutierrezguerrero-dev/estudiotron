/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "iam-inferior",
  sistema: "cardiovascular",
  orden: 21,
  titulo: "Dolor opresivo en el pecho con sudoración",
  resumen: "Estación ECOE-MT: hombre de 59 años, diabético y fumador, con dolor opresivo retroesternal de 50 minutos en reposo.",
  dificultad: "Intermedio",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  sxClave: ["cardiopatia-isquemica"],
  paciente: {
    nombre: "R.M.T., 59 años",
    ficha: [["Sexo", "Masculino"], ["Ocupación", "Comerciante"], ["Escolaridad", "Preparatoria"], ["Vive en", "Con su esposa e hijos"]],
    motivo: "“Siento una presión muy fuerte en el pecho, como si tuviera un elefante encima.”",
    escenario: "Urgencias. Llega traído por su hijo; está pálido y sudoroso.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Cuándo empezó y qué estaba haciendo?", a: "Hace <b>50 minutos</b>, <b>en reposo</b>, viendo televisión. No ha cedido.", clave: true },
    { cat: "sem", q: "¿Cómo es el dolor, dónde y a dónde se corre?", a: "<b>Opresivo</b>, retroesternal, 9/10, <b>irradiado a la mandíbula y al brazo izquierdo</b>. No cambia con la respiración ni con la posición.", clave: true },
    { cat: "alarma", q: "¿Sudoración, náusea, falta de aire, desmayo?", a: "<b>Sudoración fría</b>, <b>náusea</b> y vómito una vez; sensación de desmayo al pararse.", clave: true },
    { cat: "alarma", q: "¿Dolor que se va a la espalda, diferente en brazos?", a: "No se va a la espalda; no es desgarrante." },
    { cat: "riesgo", q: "¿Enfermedades crónicas?", a: "<b>Diabetes tipo 2</b> (10 años), <b>hipertensión</b> y <b>colesterol alto</b>; toma metformina y losartán de forma irregular.", clave: true },
    { cat: "riesgo", q: "¿Fuma? ¿Antecedentes familiares?", a: "<b>Fuma</b> 15 cigarrillos al día. Su padre murió de un infarto a los 55 años.", clave: true },
    { q: "¿Había tenido dolor parecido antes?", a: "Molestias breves al subir escaleras el último mes, que cedían al descansar." },
  ],
  signos: [
    { l: "TA", v: "94/60", estado: "bajo" },
    { l: "FC", v: "52 lpm", estado: "bajo" },
    { l: "FR", v: "22 rpm", estado: "alto" },
    { l: "Temp", v: "36.4 °C" },
    { l: "SpO₂", v: "95 %" },
    { l: "Glucosa capilar", v: "212 mg/dL", estado: "alto" },
  ],
  signosNota: "<b>Bradicardia con hipotensión</b> en un dolor isquémico: orienta a infarto de <b>cara inferior</b> (la coronaria derecha irriga el nodo sinusal y el AV) y posible afección del ventrículo derecho.",
  inspeccionGeneral: "Pálido, diaforético, ansioso, con el puño cerrado sobre el esternón (signo de Levine).",
  exploracion: {
    regiones: [
      {
        id: "cuello",
        nombre: "Cuello",
        maniobras: [
          { n: "Presión venosa yugular", fase: "I", rel: true, r: "<b>PVY elevada</b> (6 cm sobre el ángulo esternal) con <b>pulmones limpios</b>." },
          { n: "Pulso carotídeo", fase: "P", rel: false, r: "Simétrico, amplitud disminuida." },
        ],
      },
      {
        id: "precordio",
        nombre: "Precordio",
        maniobras: [
          { n: "Inspección del precordio", fase: "I", rel: false, r: "Sin alteraciones visibles." },
          { n: "Palpación del ápex y frémitos", fase: "P", rel: true, r: "Ápex en 5º EIC LMC, no desplazado; sin frémitos. El dolor <b>no se reproduce</b> a la palpación." },
          { n: "Auscultación en los 4 focos", fase: "A", rel: true, r: "Bradicardia rítmica, <b>R4</b>; <b>sin soplos nuevos</b> ni frote." },
        ],
      },
      {
        id: "pulmon",
        nombre: "Pulmones",
        maniobras: [
          { n: "Auscultación pulmonar", fase: "A", rel: true, r: "<b>Sin crepitantes</b>: Killip I." },
        ],
      },
      {
        id: "periferia",
        nombre: "Periferia",
        maniobras: [
          { n: "Pulsos en ambos brazos y TA bilateral", fase: "P", rel: true, r: "Pulsos simétricos; TA 94/60 en ambos brazos (diferencia &lt; 10 mmHg)." },
          { n: "Llenado capilar y temperatura de la piel", fase: "P", rel: true, r: "Llenado 3 s, piel fría y húmeda." },
          { n: "Edema de miembros inferiores", fase: "I", rel: false, r: "Sin edema." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome coronario agudo", ok: true, exp: "Dolor opresivo &gt; 20 min en reposo con irradiación y diaforesis." },
    { t: "Síndrome de bajo gasto / hipoperfusión", ok: true, exp: "TA 94/60, piel fría, llenado lento." },
    { t: "Bradiarritmia", ok: true, exp: "FC 52 con hipotensión." },
    { t: "Insuficiencia cardiaca izquierda", ok: false, exp: "Pulmones limpios, sin R3." },
    { t: "Síndrome de disección aórtica", ok: false, exp: "Dolor opresivo, no desgarrante; pulsos y TA simétricos." },
  ],
  diagnostico: [
    { t: "Infarto agudo de miocardio con elevación del ST de cara inferior con extensión a ventrículo derecho", ok: true, exp: "Bradicardia, hipotensión, PVY alta con pulmones limpios." },
    { t: "Angina estable", ok: false, exp: "Dura más de 20 min y es en reposo." },
    { t: "Pericarditis aguda", ok: false, exp: "Dolor opresivo sin frote ni cambio con la posición." },
    { t: "Tromboembolia pulmonar", ok: false, exp: "El dolor es opresivo con irradiación típica; el ECG lo aclarará." },
  ],
  estudios: [
    { t: "ECG de 12 derivaciones en menos de 10 minutos (con derivaciones derechas)", ok: true, resultado: "<b>Elevación del ST en DII, DIII y aVF</b> con depresión recíproca en DI y aVL; <b>elevación del ST en V4R</b>. Bradicardia sinusal 52." },
    { t: "Troponina de alta sensibilidad seriada", ok: true, resultado: "0 h: 85 ng/L; 1 h: <b>420 ng/L</b> (curva ascendente)." },
    { t: "Glucosa, química, electrolitos y BH", ok: true, resultado: "Glucosa 220, K 4.3, creatinina 1.0, Hb 14.6." },
    { t: "Ecocardiograma a la cabecera", ok: true, resultado: "Hipocinesia inferior y del ventrículo derecho; sin derrame pericárdico ni insuficiencia mitral significativa." },
    { t: "Esperar la troponina antes de activar la reperfusión", ok: false, exp: "Con elevación del ST se reperfunde sin esperar la troponina." },
    { t: "Angiotomografía de aorta de rutina", ok: false, exp: "No hay datos de disección." },
  ],
  cierre: {
    resumen: "<p>Hombre con múltiples factores de riesgo y dolor isquémico típico de 50 minutos. La <b>bradicardia con hipotensión</b> y la <b>PVY elevada con pulmones limpios</b> orientan a un <b>IAM inferior con infarto de ventrículo derecho</b>, que el ECG confirma (ST elevado en DII, DIII, aVF y V4R). Necesita <b>reperfusión urgente</b>.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Dolor opresivo &gt; 20 min en reposo, irradiado, con diaforesis", "Isquemia aguda"],
        ["FC 52 y TA 94/60", "Coronaria derecha: nodo sinusal/AV"],
        ["PVY alta con pulmones limpios", "Infarto de ventrículo derecho"],
        ["Sin soplo nuevo ni frote", "Sin complicación mecánica ni pericarditis"],
      ],
    },
    perlas: [
      "PVY alta + pulmones limpios + hipotensión en un IAM inferior = <b>ventrículo derecho</b>: pide V4R.",
      "En el infarto del VD <b>evita nitratos</b> (dependen de la precarga).",
      "Compara la TA en ambos brazos: descarta disección antes de anticoagular.",
    ],
    tratamiento: "<ul><li>Activar código infarto: angioplastia primaria (puerta-balón &lt; 90 min) o fibrinólisis si no está disponible a tiempo.</li><li>Aspirina, inhibidor P2Y12, anticoagulación.</li><li>Líquidos IV por la hipotensión del VD; atropina si la bradicardia es sintomática. Sin nitratos.</li></ul>",
  },
  estacion: {
    puerta: "Paciente masculino de 59 años con dolor torácico. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique al paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle brevemente lo que voy a hacer, pedir permiso y avisar que trabajaremos rápido porque su dolor es importante"),
    signosInterp: [
      { t: "Bradicardia con hipotensión y taquipnea en un dolor isquémico: compromiso hemodinámico; orienta a infarto inferior o de ventrículo derecho", ok: true },
      { t: "Signos vitales normales", ok: false, exp: "FC 52 y TA 94/60 con dolor isquémico no son normales." },
      { t: "Crisis hipertensiva", ok: false, exp: "La TA está baja." },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué arteria y qué territorio están comprometidos?", ops: [
        { t: "La coronaria derecha: cara inferior del ventrículo izquierdo, ventrículo derecho y nodo sinusal/AV", ok: true },
        { t: "La descendente anterior: cara anterior", ok: false, exp: "Daría ST elevado en V1–V4 y suele cursar con taquicardia." },
        { t: "La aorta ascendente", ok: false, exp: "No hay datos de disección." },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el dolor con la exploración?", ops: [
        { t: "Dolor isquémico típico; la PVY alta con pulmones limpios indica falla del ventrículo derecho y la bradicardia, afección del sistema de conducción irrigado por la coronaria derecha", ok: true },
        { t: "El dolor es muscular porque la exploración pulmonar es normal", ok: false },
        { t: "La PVY alta indica insuficiencia cardiaca izquierda", ok: false, exp: "En la IC izquierda habría crepitantes." },
      ] },
      { item: "B3", q: "¿Qué factores de riesgo explican la aterosclerosis?", ops: [
        { t: "Diabetes, hipertensión, dislipidemia y tabaquismo mal controlados, varón &gt; 45 años y padre con infarto prematuro", ok: true },
        { t: "Solo la edad", ok: false },
        { t: "Ver televisión", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "ECG en &lt; 10 min y reperfusión urgente; descartar disección aórtica antes de anticoagular", ok: true },
        { t: "Dar nitroglicerina sublingual y observar", ok: false, exp: "Con hipotensión e infarto del VD los nitratos pueden causar colapso." },
        { t: "Esperar la troponina para decidir", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Disección aórtica", ok: true, exp: "Se descarta por dolor no desgarrante y pulsos/TA simétricos." },
      { t: "Tromboembolia pulmonar", ok: true, exp: "También da PVY alta; el ECG con ST inferior orienta a infarto." },
      { t: "Pericarditis", ok: true, exp: "Sin frote, dolor no posicional." },
      { t: "Taponamiento cardiaco", ok: true, exp: "El eco no muestra derrame." },
      { t: "Costocondritis", ok: false, exp: "El dolor no se reproduce a la palpación y hay inestabilidad." },
      { t: "Crisis de ansiedad", ok: false, exp: "Hay alteraciones hemodinámicas objetivas." },
    ],
    interpretacion: [
      { t: "ST elevado en DII, DIII, aVF y V4R con troponina en ascenso: IAMCEST inferior con infarto del VD; eco con hipocinesia inferior y del VD, sin complicaciones mecánicas", ok: true },
      { t: "IAMCEST anterior", ok: false, exp: "Las derivaciones afectadas son las inferiores." },
      { t: "Angina inestable", ok: false, exp: "Hay elevación del ST y troponina positiva." },
      { t: "Pericarditis por elevación difusa del ST", ok: false, exp: "La elevación es regional con imagen recíproca." },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle con palabras sencillas que una arteria de su corazón está tapada y una parte del músculo no recibe sangre",
      tecnicismo: "Cursa con IAMCEST inferoposterior con extensión a VD",
      plan: "Explicar que necesita destapar la arteria de inmediato (cateterismo) en un hospital con hemodinamia",
      alarma: "Avisarle que si el dolor aumenta, siente que se desmaya o le falta el aire, lo diga de inmediato",
      extra: ["Recomendar a futuro dejar de fumar y controlar diabetes, presión y colesterol"],
      falsa: "Decirle que probablemente es gastritis y que espere a ver si se le quita",
    }),
    verbaliza: [
      "“Dolor opresivo de más de 20 minutos en reposo: síndrome coronario agudo hasta demostrar lo contrario.”",
      "“Bradicardia e hipotensión: pienso en la coronaria derecha.”",
      "“PVY alta con pulmones limpios: ventrículo derecho.”",
      "“Comparo la TA en ambos brazos para descartar disección.”",
    ],
  },
});
