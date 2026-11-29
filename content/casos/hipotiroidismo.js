/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "hipotiroidismo",
  sistema: "endocrino",
  orden: 28,
  titulo: "Cansancio, frío y aumento de peso",
  resumen: "Estación ECOE-MT: mujer de 46 años con fatiga progresiva, intolerancia al frío, estreñimiento y menstruaciones abundantes.",
  dificultad: "Básico",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "L.P.G., 46 años",
    ficha: [["Sexo", "Femenino"], ["Ocupación", "Secretaria"], ["Escolaridad", "Carrera técnica"], ["Vive en", "Con su esposo y dos hijos"]],
    motivo: "“Estoy cansada todo el tiempo, tengo mucho frío y he subido de peso aunque como poco.”",
    escenario: "Consulta externa de medicina familiar.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Desde cuándo está cansada y cómo ha evolucionado?", a: "Desde hace <b>8 meses</b>, progresivo; duerme mucho y aun así está cansada. Se siente “lenta para pensar”.", clave: true },
    { cat: "sem", q: "¿Qué otros cambios ha notado?", a: "<b>Intolerancia al frío</b>, <b>piel seca</b>, se le cae el cabello, <b>estreñimiento</b>, subió <b>6 kg</b> con poco apetito.", clave: true },
    { cat: "alarma", q: "¿Somnolencia extrema, hinchazón de cara, falta de aire?", a: "Cara “hinchada” por la mañana; sin falta de aire ni somnolencia extrema.", clave: true },
    { cat: "alarma", q: "¿Cómo son sus menstruaciones? ¿Tristeza?", a: "<b>Más abundantes</b> desde hace meses. Ánimo bajo, sin ideas de muerte." },
    { cat: "riesgo", q: "¿Enfermedades autoinmunes en usted o su familia?", a: "Su <b>madre tiene hipotiroidismo</b>; ella tiene <b>vitíligo</b>.", clave: true },
    { cat: "riesgo", q: "¿Cirugía o radiación en el cuello? ¿Medicamentos (amiodarona, litio)?", a: "Ninguno.", clave: true },
    { q: "¿Hormigueo en las manos?", a: "Sí, en los dedos de ambas manos por la noche." },
  ],
  signos: [
    { l: "TA", v: "138/92", estado: "alto" },
    { l: "FC", v: "54 lpm", estado: "bajo" },
    { l: "FR", v: "14 rpm" },
    { l: "Temp", v: "35.9 °C", estado: "bajo" },
    { l: "IMC", v: "29.5" },
  ],
  signosNota: "<b>Bradicardia</b>, temperatura baja e <b>hipertensión diastólica</b>: un metabolismo “lento”.",
  inspeccionGeneral: "Habla lenta, voz ronca, facies abotagada con edema periorbitario, piel pálida-amarillenta.",
  exploracion: {
    regiones: [
      {
        id: "cara",
        nombre: "Cara y piel",
        orden: ["I", "P"],
        maniobras: [
          { n: "Facies y cejas", fase: "I", rel: true, r: "<b>Edema periorbitario</b>, <b>pérdida del tercio externo de las cejas</b>, macroglosia leve." },
          { n: "Piel y cabello", fase: "P", rel: true, r: "Piel <b>seca, fría y áspera</b>; cabello quebradizo. Manchas de vitíligo en manos." },
        ],
      },
      {
        id: "tiroides",
        nombre: "Tiroides",
        maniobras: [
          { n: "Inspección del cuello al deglutir", fase: "I", rel: true, r: "Aumento de volumen difuso que asciende con la deglución." },
          { n: "Palpación de la tiroides (abordaje posterior)", fase: "P", rel: true, r: "<b>Bocio difuso, firme, “ahulado”</b>, no doloroso, sin nódulos." },
          { n: "Auscultación de la tiroides", fase: "A", rel: true, r: "<b>Sin soplo</b> (no hay hipervascularidad)." },
          { n: "Ganglios cervicales", fase: "P", rel: false, r: "No palpables." },
        ],
      },
      {
        id: "neuro",
        nombre: "Neurológica y extremidades",
        orden: ["Mo", "S", "R"],
        maniobras: [
          { n: "Edema de piernas (fóvea)", fase: "Mo", rel: true, r: "Edema pretibial <b>sin fóvea</b> (mixedema)." },
          { n: "Tinel y Phalen", fase: "S", rel: true, r: "Positivos bilaterales (túnel del carpo)." },
          { n: "Reflejo aquíleo", fase: "R", rel: true, r: "<b>Fase de relajación lenta</b> (“reflejo colgado”)." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome hipotiroideo", ok: true, exp: "Fatiga, frío, estreñimiento, bradicardia, piel seca, relajación lenta del reflejo." },
    { t: "Síndrome de bocio difuso", ok: true, exp: "Tiroides aumentada, firme y ahulada." },
    { t: "Síndrome del túnel del carpo", ok: true, exp: "Parestesias nocturnas, Tinel y Phalen +." },
    { t: "Síndrome tirotóxico", ok: false, exp: "Tendría taquicardia, piel caliente e hiperreflexia." },
    { t: "Síndrome nefrótico", ok: false, exp: "El edema es sin fóvea y no hay orina espumosa." },
  ],
  diagnostico: [
    { t: "Hipotiroidismo primario por tiroiditis de Hashimoto", ok: true, exp: "Bocio ahulado, autoinmunidad personal y familiar." },
    { t: "Depresión mayor", ok: false, exp: "No explica bradicardia, bocio ni reflejo lento; descartarla tras corregir la tiroides." },
    { t: "Hipotiroidismo central", ok: false, exp: "No hay datos de enfermedad hipofisaria y hay bocio." },
    { t: "Síndrome de Cushing", ok: false, exp: "Sin estrías violáceas ni debilidad proximal." },
  ],
  estudios: [
    { t: "TSH y T4 libre", ok: true, resultado: "<b>TSH 48 mUI/L</b> (alta), <b>T4 libre 0.4 ng/dL</b> (baja)." },
    { t: "Anticuerpos anti-TPO", ok: true, resultado: "<b>Positivos</b> (&gt; 600 UI/mL)." },
    { t: "Perfil de lípidos, BH, sodio y CK", ok: true, resultado: "Colesterol LDL 182, Hb 11.2 (normocítica), Na 134, CK 310 (leve ↑)." },
    { t: "Gammagrama tiroideo", ok: false, exp: "No se necesita en el hipotiroidismo primario con anti-TPO positivos." },
    { t: "Cortisol tras dexametasona", ok: false, exp: "No hay datos de Cushing." },
    { t: "RM de hipófisis", ok: false, exp: "La TSH alta localiza la falla en la tiroides." },
  ],
  cierre: {
    resumen: "<p>Mujer con un cuadro de <b>enlentecimiento global</b>: fatiga, frío, estreñimiento, aumento de peso, bradicardia, piel seca, edema sin fóvea y <b>relajación lenta del aquíleo</b>, con bocio ahulado y autoinmunidad. TSH alta con T4L baja y anti-TPO positivos: <b>hipotiroidismo primario por Hashimoto</b>.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Bradicardia, hipotermia, HAS diastólica", "Metabolismo reducido"],
        ["Pérdida del tercio externo de las cejas, piel seca", "Signos cutáneos de hipotiroidismo"],
        ["Bocio firme ahulado sin soplo", "Tiroiditis autoinmune"],
        ["Relajación lenta del aquíleo", "Signo neuromuscular de hipotiroidismo"],
      ],
    },
    perlas: [
      "Explora la tiroides <b>por detrás</b> y pide que <b>degluta</b>.",
      "El <b>reflejo colgado</b> (relajación lenta) es más útil que la intensidad del reflejo.",
      "Si la TSH es normal pero la clínica es clara, mide T4L: el hipotiroidismo central tiene TSH normal o baja.",
    ],
    tratamiento: "<ul><li>Levotiroxina en ayuno, con ajuste por TSH a las 6–8 semanas.</li><li>Revaloración de lípidos y anemia tras normalizar la función tiroidea.</li></ul>",
  },
  estacion: {
    puerta: "Paciente femenina de 46 años con cansancio. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique a la paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle que revisaré su cuello, piel y reflejos, y pedir permiso para tocar su cuello por detrás"),
    signosInterp: [
      { t: "Bradicardia, hipotermia leve e hipertensión diastólica: compatibles con un metabolismo disminuido", ok: true },
      { t: "Signos vitales normales", ok: false, exp: "FC 54 y temperatura 35.9 °C no son normales en ella." },
      { t: "Datos de tirotoxicosis", ok: false, exp: "Serían taquicardia y fiebre." },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué glándula falla y dónde está?", ops: [
        { t: "La tiroides, en la cara anterior del cuello por debajo del cartílago cricoides, que sube al deglutir; falla primaria por destrucción autoinmune", ok: true },
        { t: "La hipófisis", ok: false, exp: "En ese caso la TSH estaría baja y no habría bocio." },
        { t: "Las suprarrenales", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas los síntomas con la exploración?", ops: [
        { t: "La falta de hormona tiroidea enlentece todo: bradicardia, frío, estreñimiento y relajación lenta del reflejo; el mixedema da edema sin fóvea", ok: true },
        { t: "Los síntomas son por depresión y la exploración es normal", ok: false },
        { t: "Es una insuficiencia cardiaca", ok: false, exp: "El edema es sin fóvea y no hay congestión." },
      ] },
      { item: "B3", q: "¿Qué factores de riesgo tiene?", ops: [
        { t: "Mujer de edad media, madre con hipotiroidismo y otra enfermedad autoinmune (vitíligo)", ok: true },
        { t: "Ser secretaria", ok: false },
        { t: "Consumo de amiodarona", ok: false, exp: "No la toma." },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Confirmar con TSH y T4L, iniciar levotiroxina y descartar depresión y otras causas de fatiga", ok: true },
        { t: "Dar antidepresivo sin estudios", ok: false },
        { t: "Pedir biopsia de tiroides", ok: false, exp: "No hay nódulo." },
      ] },
    ],
    diferenciales: [
      { t: "Depresión", ok: true, exp: "Comparte fatiga y ánimo bajo; no explica los signos físicos." },
      { t: "Anemia", ok: true, exp: "La Hb es 11.2; contribuye, pero no explica todo el cuadro." },
      { t: "Hipotiroidismo central", ok: true, exp: "Se descarta por TSH alta." },
      { t: "Síndrome nefrótico", ok: true, exp: "Edema sin fóvea y sin proteinuria." },
      { t: "Enfermedad de Graves", ok: false, exp: "Da hipertiroidismo, no lentitud." },
      { t: "Migraña", ok: false },
    ],
    interpretacion: [
      { t: "TSH alta con T4L baja y anti-TPO positivos: hipotiroidismo primario autoinmune (Hashimoto); colesterol y CK altos son consecuencia", ok: true },
      { t: "Hipotiroidismo subclínico", ok: false, exp: "La T4L está baja: es franco." },
      { t: "Hipertiroidismo", ok: false },
      { t: "Hipotiroidismo central", ok: false, exp: "La TSH está alta." },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que su glándula tiroides trabaja menos de lo necesario y por eso todo su cuerpo va más lento",
      tecnicismo: "Presenta hipotiroidismo primario por tiroiditis de Hashimoto con anti-TPO positivos",
      plan: "Explicar que tomará una pastilla diaria de hormona tiroidea en ayunas y que se ajustará con análisis en 6–8 semanas",
      alarma: "Señalar signos de alarma: somnolencia extrema, confusión o frío intenso que no cede",
      extra: ["Explicar que mejorará en semanas y que el tratamiento suele ser de por vida"],
      falsa: "Decirle que es cansancio por el trabajo y que haga ejercicio",
    }),
    verbaliza: [
      "“Bradicardia y temperatura baja: metabolismo lento.”",
      "“Palpo la tiroides por detrás mientras deglute: bocio difuso ahulado.”",
      "“El aquíleo tiene relajación lenta.”",
    ],
  },
});
