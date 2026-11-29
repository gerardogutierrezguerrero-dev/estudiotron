/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "absceso-periamigdalino",
  sistema: "cabeza-cuello",
  orden: 36,
  titulo: "Dolor de garganta que no deja tragar",
  resumen: "Estación ECOE-MT: hombre de 23 años con faringitis de 5 días que empeoró: no puede tragar, voz de “papa caliente” y no abre bien la boca.",
  dificultad: "Intermedio",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "O.R.D., 23 años",
    ficha: [["Sexo", "Masculino"], ["Ocupación", "Repartidor"], ["Escolaridad", "Preparatoria"], ["Vive en", "Con su hermano"]],
    motivo: "“Me duele mucho la garganta del lado izquierdo, no puedo ni tragar saliva.”",
    escenario: "Urgencias. Habla con la voz apagada y escupe saliva en un pañuelo.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Desde cuándo y cómo ha evolucionado?", a: "Hace <b>5 días</b> dolor de garganta con fiebre; tomó amoxicilina 2 días y la dejó. Desde hace <b>2 días</b> el dolor es <b>mucho peor del lado izquierdo</b>.", clave: true },
    { cat: "sem", q: "¿A dónde se corre el dolor? ¿Puede abrir la boca y tragar?", a: "Se irradia al <b>oído izquierdo</b>; <b>le cuesta abrir la boca</b> y no puede tragar ni su saliva.", clave: true },
    { cat: "alarma", q: "¿Falta de aire, ruido al respirar, cambio en la voz?", a: "Voz <b>apagada (“de papa caliente”)</b>; <b>sin falta de aire</b> ni ruido al respirar.", clave: true },
    { cat: "alarma", q: "¿Hinchazón o dolor en el cuello o el pecho? ¿Rigidez del cuello?", a: "Le duele el lado izquierdo del cuello; mueve el cuello sin problema; sin dolor torácico.", clave: true },
    { cat: "riesgo", q: "¿Había tenido infecciones de anginas? ¿Fuma?", a: "<b>Amigdalitis repetidas</b> (3 al año); <b>fuma</b> 10 cigarrillos al día.", clave: true },
    { cat: "riesgo", q: "¿Diabetes, VIH, alergias a medicamentos?", a: "Ninguna." },
    { q: "¿Cansancio intenso, ganglios en otras partes, hígado o bazo?", a: "No." },
  ],
  signos: [
    { l: "TA", v: "122/78" },
    { l: "FC", v: "104 lpm", estado: "alto" },
    { l: "FR", v: "18 rpm" },
    { l: "Temp", v: "38.8 °C", estado: "alto" },
    { l: "SpO₂", v: "98 %" },
  ],
  signosNota: "Fiebre con taquicardia; FR y SpO₂ normales: <b>sin compromiso de la vía aérea</b> por ahora.",
  inspeccionGeneral: "Febril, babea, inclina la cabeza hacia el lado izquierdo; aliento fétido.",
  exploracion: {
    regiones: [
      {
        id: "boca",
        nombre: "Boca y orofaringe",
        orden: ["I", "P"],
        maniobras: [
          { n: "Apertura bucal", fase: "I", rel: true, r: "<b>Trismus</b>: apertura de 2 cm (normal 3–5 cm)." },
          { n: "Inspección de la orofaringe con abatelenguas y luz", fase: "I", rel: true, r: "<b>Abombamiento del pilar y paladar blando izquierdo</b> con <b>desviación de la úvula a la derecha</b>; amígdala izquierda desplazada hacia la línea media, con exudado." },
          { n: "Palpación cuidadosa del paladar (con guante)", fase: "P", rel: false, r: "Zona fluctuante en el polo superior izquierdo." },
        ],
      },
      {
        id: "cuello",
        nombre: "Cuello",
        orden: ["I", "P"],
        maniobras: [
          { n: "Inspección y movilidad del cuello", fase: "I", rel: true, r: "Sin aumento de volumen difuso; movilidad conservada (va en contra de un absceso profundo)." },
          { n: "Ganglios cervicales", fase: "P", rel: true, r: "<b>Adenopatía yugulodigástrica izquierda</b> de 2 cm, dolorosa y móvil." },
          { n: "Tráquea", fase: "P", rel: true, r: "Central." },
        ],
      },
      {
        id: "oido",
        nombre: "Oído",
        orden: ["I"],
        maniobras: [
          { n: "Otoscopia izquierda", fase: "I", rel: true, r: "<b>Normal</b>: la otalgia es <b>referida</b> (nervio glosofaríngeo)." },
        ],
      },
      {
        id: "abdomen",
        nombre: "Abdomen",
        orden: ["I", "A", "Pe", "P"],
        maniobras: [
          { n: "Palpación de hígado y bazo", fase: "P", rel: false, r: "No palpables (va en contra de mononucleosis)." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome faringoamigdalino complicado (absceso periamigdalino)", ok: true, exp: "Abombamiento del pilar, desviación de la úvula, trismus y voz de papa caliente." },
    { t: "Síndrome febril", ok: true, exp: "38.8 °C con taquicardia." },
    { t: "Síndrome adenopático cervical reactivo", ok: true, exp: "Ganglio doloroso y móvil." },
    { t: "Síndrome de obstrucción de la vía aérea superior", ok: false, exp: "Sin estridor, disnea ni desaturación (vigilar)." },
    { t: "Síndrome meníngeo", ok: false, exp: "Mueve el cuello sin rigidez." },
  ],
  diagnostico: [
    { t: "Absceso periamigdalino izquierdo", ok: true, exp: "Faringoamigdalitis que se complica con abombamiento unilateral y trismus." },
    { t: "Faringoamigdalitis estreptocócica no complicada", ok: false, exp: "No da trismus ni desviación de la úvula." },
    { t: "Absceso retrofaríngeo o parafaríngeo", ok: false, exp: "Daría rigidez o aumento de volumen del cuello; considerar si hay dudas (TC)." },
    { t: "Mononucleosis infecciosa", ok: false, exp: "Afectación bilateral, sin abombamiento unilateral, con esplenomegalia." },
  ],
  estudios: [
    { t: "Aspiración con aguja del área abombada (diagnóstica y terapéutica)", ok: true, resultado: "Se obtienen <b>4 mL de pus</b>; cultivo: <i>Streptococcus pyogenes</i> y anaerobios." },
    { t: "BH", ok: true, resultado: "Leucocitos 16 400 con neutrofilia." },
    { t: "TC de cuello con contraste", ok: false, exp: "Solo si hay dudas de extensión a espacios profundos o falta de respuesta." },
    { t: "Monospot", ok: false, exp: "Sin datos de mononucleosis." },
    { t: "Radiografía de tórax", ok: false, exp: "No hay datos pulmonares." },
  ],
  cierre: {
    resumen: "<p>Joven con amigdalitis recurrente y tratamiento incompleto, que desarrolla <b>dolor unilateral intenso</b>, odinofagia, sialorrea, <b>trismus</b> y <b>voz de papa caliente</b>. La exploración muestra <b>abombamiento del pilar izquierdo con desviación de la úvula</b>: <b>absceso periamigdalino</b>, confirmado con la aspiración de pus.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Abombamiento del pilar con úvula desviada al lado contrario", "Colección periamigdalina"],
        ["Trismus", "Inflamación del músculo pterigoideo medial"],
        ["Otalgia con otoscopia normal", "Dolor referido (IX par)"],
        ["Cuello móvil, sin estridor", "Sin extensión profunda ni obstrucción"],
      ],
    },
    perlas: [
      "La <b>úvula se desvía al lado sano</b> en el absceso periamigdalino.",
      "Busca siempre datos de <b>vía aérea</b>: estridor, disnea, imposibilidad de manejar secreciones.",
      "Explora el oído: una otalgia con oído normal es <b>referida</b>.",
    ],
    tratamiento: "<ul><li>Drenaje (aspiración o incisión) + antibiótico (penicilina con metronidazol o amoxicilina-clavulanato) + analgesia e hidratación.</li><li>Valorar amigdalectomía por recurrencias.</li></ul>",
  },
  estacion: {
    puerta: "Paciente masculino de 23 años con odinofagia. <b>Realice la anamnesis y la exploración física dirigida de cabeza y cuello, establezca su diagnóstico sindromático y comunique al paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle que revisaré su boca, garganta y cuello, pedir permiso y tener cuidado porque le duele abrir la boca"),
    signosInterp: [
      { t: "Fiebre con taquicardia; FR y SpO₂ normales: sin compromiso de la vía aérea por ahora", ok: true },
      { t: "Insuficiencia respiratoria por obstrucción alta", ok: false, exp: "SpO₂ 98 % y FR normal." },
      { t: "Signos normales", ok: false },
    ],
    razonamiento: [
      { item: "B1", q: "¿Dónde está la colección y por qué hay trismus?", ops: [
        { t: "Entre la cápsula de la amígdala y el músculo constrictor superior; la inflamación irrita el pterigoideo medial y limita la apertura", ok: true },
        { t: "En el espacio retrofaríngeo", ok: false, exp: "Daría abombamiento de la pared posterior y rigidez del cuello." },
        { t: "En la articulación temporomandibular", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas los síntomas con la exploración?", ops: [
        { t: "Dolor unilateral con odinofagia y voz apagada; el absceso abomba el pilar y empuja la úvula al lado contrario; el oído es normal porque el dolor es referido", ok: true },
        { t: "Es una otitis media que causa dolor de garganta", ok: false, exp: "La otoscopia es normal." },
        { t: "Es una amigdalitis simple bilateral", ok: false },
      ] },
      { item: "B3", q: "¿Qué factores favorecieron la complicación?", ops: [
        { t: "Amigdalitis recurrentes, tratamiento antibiótico incompleto y tabaquismo", ok: true },
        { t: "Ser repartidor", ok: false },
        { t: "Ninguno", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Asegurar que la vía aérea esté libre, drenar el absceso y dar antibiótico; descartar extensión a espacios profundos del cuello", ok: true },
        { t: "Dar solo antibiótico oral y alta", ok: false },
        { t: "Esperar a que drene solo", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Absceso parafaríngeo o retrofaríngeo", ok: true, exp: "Cuello móvil y sin aumento difuso; TC si hay duda." },
      { t: "Epiglotitis", ok: true, exp: "Daría estridor y dificultad respiratoria; la orofaringe se vería casi normal." },
      { t: "Mononucleosis infecciosa", ok: true, exp: "Bilateral con esplenomegalia." },
      { t: "Celulitis periamigdalina (sin colección)", ok: true, exp: "La aspiración de pus confirma el absceso." },
      { t: "Otitis media aguda", ok: false, exp: "Otoscopia normal." },
      { t: "Parotiditis", ok: false, exp: "No hay aumento de la parótida." },
    ],
    interpretacion: [
      { t: "Aspiración con pus (estreptococo y anaerobios) y leucocitosis neutrofílica: absceso periamigdalino confirmado y drenado", ok: true },
      { t: "Sin pus: celulitis", ok: false },
      { t: "Leucocitosis linfocítica: mononucleosis", ok: false },
      { t: "Estudios normales", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que la infección de las anginas formó una bolsa de pus a un lado de la garganta",
      tecnicismo: "Presenta absceso periamigdalino izquierdo con trismus",
      plan: "Explicar que se drenó el pus, que tomará antibiótico completo y que lo valorará otorrinolaringología",
      alarma: "Señalar signos de alarma: falta de aire, ruido al respirar, no poder tragar líquidos o hinchazón del cuello",
      extra: ["Recomendar terminar siempre el antibiótico y dejar de fumar"],
      falsa: "Decirle que es una gripa y que haga gárgaras",
    }),
    verbaliza: [
      "“Hay trismus: apertura de 2 cm.”",
      "“El pilar izquierdo está abombado y la úvula se desvía a la derecha.”",
      "“Sin estridor ni desaturación: vía aérea libre.”",
      "“Otoscopia normal: la otalgia es referida.”",
    ],
  },
});
