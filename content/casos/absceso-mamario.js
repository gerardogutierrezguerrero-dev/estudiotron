/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "absceso-mamario",
  sistema: "mama",
  orden: 33,
  titulo: "Seno rojo y doloroso durante la lactancia",
  resumen: "Estación ECOE-MT: mujer de 27 años, 4 semanas después del parto, con fiebre y una zona roja, caliente y muy dolorosa en la mama derecha.",
  dificultad: "Básico",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "D.L.H., 27 años",
    ficha: [["Sexo", "Femenino"], ["Ocupación", "Contadora (incapacidad por maternidad)"], ["Escolaridad", "Licenciatura"], ["Vive en", "Con su pareja y su bebé"]],
    motivo: "“Tengo calentura y el seno derecho rojo, caliente y me duele muchísimo al amamantar.”",
    escenario: "Consulta de urgencias. Viene con su bebé de 4 semanas.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Desde cuándo y cómo empezó?", a: "Hace <b>5 días</b>: zona dolorosa y roja en la mama derecha; tomó paracetamol. Desde hace 2 días hay una <b>bola blanda muy dolorosa</b>.", clave: true },
    { cat: "sem", q: "¿Cómo es el dolor y qué lo empeora?", a: "Pulsátil, 8/10, empeora al amamantar; dejó de dar ese seno hace 3 días por el dolor.", clave: true },
    { cat: "alarma", q: "¿Fiebre, escalofríos, malestar general?", a: "<b>Fiebre de 39 °C</b> con escalofríos desde ayer.", clave: true },
    { cat: "alarma", q: "¿Salida de pus por el pezón o la piel?", a: "Un poco de líquido amarillento al exprimir." },
    { cat: "riesgo", q: "¿Cómo va la lactancia? ¿Grietas en el pezón?", a: "<b>Grietas</b> en el pezón derecho desde la primera semana por mal agarre; <b>vaciado incompleto</b>.", clave: true },
    { cat: "riesgo", q: "¿Diabetes, tabaquismo, infecciones previas?", a: "Sin enfermedades; no fuma.", clave: true },
    { q: "¿Cómo está el bebé?", a: "Sano, sin fiebre." },
  ],
  signos: [
    { l: "TA", v: "110/70" },
    { l: "FC", v: "108 lpm", estado: "alto" },
    { l: "FR", v: "18 rpm" },
    { l: "Temp", v: "38.9 °C", estado: "alto" },
    { l: "SpO₂", v: "98 %" },
  ],
  signosNota: "Fiebre con taquicardia y TA normal: infección con respuesta sistémica, sin choque.",
  inspeccionGeneral: "Febril, álgica, protege la mama derecha.",
  exploracion: {
    regiones: [
      {
        id: "mama",
        nombre: "Mama derecha",
        orden: ["I", "P"],
        maniobras: [
          { n: "Inspección comparativa", fase: "I", rel: true, r: "<b>Eritema en cuña</b> en el cuadrante superoexterno derecho; <b>grieta</b> en el pezón." },
          { n: "Palpación", fase: "P", rel: true, r: "Induración caliente con una zona central de 3 cm <b>fluctuante</b> y muy dolorosa." },
          { n: "Mama izquierda", fase: "P", rel: false, r: "Normal, ingurgitada." },
        ],
      },
      {
        id: "ganglios",
        nombre: "Ganglios",
        orden: ["P"],
        maniobras: [
          { n: "Axilares derechos", fase: "P", rel: true, r: "Ganglio axilar de 1 cm, <b>blando, móvil y doloroso</b> (reactivo)." },
        ],
      },
      {
        id: "puerperio",
        nombre: "Exploración del puerperio",
        orden: ["I", "P"],
        maniobras: [
          { n: "Útero y loquios", fase: "P", rel: true, r: "Útero involucionado, no doloroso; loquios normales (descarta endometritis)." },
          { n: "Pantorrillas", fase: "P", rel: false, r: "Sin datos de TVP." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome infeccioso mamario con colección (absceso)", ok: true, exp: "Mastitis con zona fluctuante." },
    { t: "Síndrome febril", ok: true, exp: "38.9 °C con taquicardia." },
    { t: "Síndrome de masa mamaria sospechosa de malignidad", ok: false, exp: "Es inflamatoria en la lactancia, con fiebre y fluctuación." },
    { t: "Endometritis puerperal", ok: false, exp: "Útero y loquios normales." },
  ],
  diagnostico: [
    { t: "Absceso mamario puerperal derecho (complicación de mastitis)", ok: true, exp: "Mastitis con fluctuación en una mujer lactando con grietas y vaciado incompleto." },
    { t: "Mastitis sin complicación", ok: false, exp: "La fluctuación indica una colección de pus." },
    { t: "Carcinoma inflamatorio", ok: false, exp: "No da fiebre ni fluctuación; pensarlo si no mejora con tratamiento." },
    { t: "Galactocele", ok: false, exp: "Es indoloro y sin fiebre." },
  ],
  estudios: [
    { t: "USG mamario", ok: true, resultado: "<b>Colección hipoecoica</b> de 3 × 2.5 cm con detritus y pared irregular: absceso." },
    { t: "Cultivo del material drenado", ok: true, resultado: "<i>S. aureus</i> sensible a meticilina." },
    { t: "BH y PCR", ok: true, resultado: "Leucocitos 15 200, PCR 96 mg/L." },
    { t: "Mastografía", ok: false, exp: "Dolorosa y poco útil en la lactancia; el USG es el estudio." },
    { t: "Biopsia de inicio", ok: false, exp: "Solo si no mejora o hay datos atípicos." },
  ],
  cierre: {
    resumen: "<p>Puérpera lactando con grietas y vaciado incompleto que desarrolla <b>mastitis</b> y, al no vaciar la mama, un <b>absceso</b> (zona fluctuante). El USG confirma la colección. Requiere <b>drenaje</b> y antibiótico, y <b>continuar la lactancia</b>.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Eritema en cuña con grieta del pezón", "Puerta de entrada bacteriana"],
        ["Fluctuación", "Colección de pus: absceso"],
        ["Ganglio blando, móvil y doloroso", "Reactivo (no tumoral)"],
        ["Fiebre y taquicardia", "Respuesta sistémica"],
      ],
    },
    perlas: [
      "En la mastitis <b>no se suspende la lactancia</b>: suspenderla favorece el absceso.",
      "<b>Fluctuación</b> = absceso = drenaje.",
      "Mama roja que no mejora con antibiótico → descarta <b>carcinoma inflamatorio</b>.",
    ],
    tratamiento: "<ul><li>Drenaje (aspiración guiada por USG o incisión) y antibiótico antiestafilocócico.</li><li>Continuar lactancia o extracción; corregir el agarre (consejería de lactancia); analgesia.</li></ul>",
  },
  estacion: {
    puerta: "Paciente femenina de 27 años en puerperio con fiebre y dolor mamario. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique a la paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle la exploración, pedir consentimiento, ofrecer chaperón y cuidar su privacidad"),
    signosInterp: [
      { t: "Fiebre con taquicardia y TA normal: infección con respuesta sistémica, sin choque", ok: true },
      { t: "Choque séptico", ok: false },
      { t: "Signos normales para el puerperio", ok: false },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura está infectada?", ops: [
        { t: "El parénquima mamario (lobulillos y estroma), con una colección de pus en el cuadrante superoexterno", ok: true },
        { t: "La piel únicamente (celulitis)", ok: false, exp: "La fluctuación indica colección profunda." },
        { t: "El músculo pectoral", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas la historia con la exploración?", ops: [
        { t: "Las grietas permitieron la entrada de <i>S. aureus</i> y la leche estancada lo favoreció; la mastitis progresó a absceso (fluctuación)", ok: true },
        { t: "Es un tumor que creció rápido", ok: false },
        { t: "Es ingurgitación normal", ok: false, exp: "No hay fiebre ni fluctuación en la ingurgitación." },
      ] },
      { item: "B3", q: "¿Qué factores favorecieron la infección?", ops: [
        { t: "Grietas en el pezón por mal agarre, vaciado incompleto y suspender la lactancia de ese lado", ok: true },
        { t: "Ser contadora", ok: false },
        { t: "Tener un bebé sano", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Confirmar la colección con USG, drenarla y dar antibiótico sin suspender la lactancia; descartar carcinoma inflamatorio si no mejora", ok: true },
        { t: "Suspender la lactancia definitivamente", ok: false },
        { t: "Solo antibiótico oral sin drenaje", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Mastitis sin absceso", ok: true, exp: "El USG distingue si hay colección." },
      { t: "Carcinoma inflamatorio", ok: true, exp: "Afebril y sin respuesta a antibiótico; biopsia si persiste." },
      { t: "Galactocele infectado", ok: true, exp: "Quiste de leche que puede infectarse." },
      { t: "Ingurgitación mamaria", ok: true, exp: "Bilateral, sin fiebre alta ni fluctuación." },
      { t: "Fibroadenoma", ok: false, exp: "Es indoloro y sin inflamación." },
      { t: "Ginecomastia", ok: false },
    ],
    interpretacion: [
      { t: "USG con colección hipoecoica de 3 cm con detritus: absceso; cultivo con <i>S. aureus</i> y leucocitosis", ok: true },
      { t: "USG normal: solo mastitis", ok: false },
      { t: "Masa sólida sospechosa", ok: false },
      { t: "Quiste simple", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que la infección del seno formó una bolsa de pus que hay que sacar",
      tecnicismo: "Presenta absceso mamario puerperal por <i>S. aureus</i> secundario a mastitis lactacional",
      plan: "Explicar el drenaje, el antibiótico compatible con la lactancia y el apoyo para corregir el agarre",
      alarma: "Señalar signos de alarma: fiebre que no baja en 48 h, enrojecimiento que se extiende, mareo",
      extra: ["Explicar que puede y debe seguir amamantando o extrayendo la leche: no daña al bebé"],
      falsa: "Decirle que deje de amamantar para siempre y que se ponga fomentos",
    }),
    verbaliza: [
      "“Eritema en cuña con grieta en el pezón.”",
      "“Zona fluctuante de 3 cm: absceso.”",
      "“Ganglio axilar blando y doloroso: reactivo.”",
      "“No se suspende la lactancia.”",
    ],
  },
});
