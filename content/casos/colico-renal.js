/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "colico-renal",
  sistema: "genitourinario",
  orden: 24,
  titulo: "Dolor de espalda que baja a la ingle",
  resumen: "Estación ECOE-MT: hombre de 34 años con dolor lumbar izquierdo súbito e insoportable que se irradia a la ingle, con orina rosada.",
  dificultad: "Básico",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "F.J.O., 34 años",
    ficha: [["Sexo", "Masculino"], ["Ocupación", "Albañil (trabaja al sol)"], ["Escolaridad", "Secundaria"], ["Vive en", "Mexicali"]],
    motivo: "“Tengo un dolor horrible en la espalda que se me baja hasta los huevos, no aguanto.”",
    escenario: "Urgencias. Camina de un lado a otro del cubículo.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Cuándo empezó y cómo es el dolor?", a: "Hace <b>3 horas</b>, <b>súbito</b>, en la <b>fosa lumbar izquierda</b>, <b>tipo cólico</b> (va y viene en oleadas), 10/10.", clave: true },
    { cat: "sem", q: "¿A dónde se corre? ¿Hay alguna posición que lo calme?", a: "Se corre al <b>flanco, la ingle y el testículo izquierdo</b>. <b>Ninguna posición</b> lo alivia.", clave: true },
    { cat: "alarma", q: "¿Fiebre o escalofríos?", a: "<b>No</b> ha tenido fiebre.", clave: true },
    { cat: "alarma", q: "¿Cómo está orinando? ¿Ha visto sangre?", a: "Orina <b>rosada</b>, con ganas frecuentes de orinar; sigue orinando cantidad normal.", clave: true },
    { cat: "riesgo", q: "¿Cuánta agua toma? ¿Le había pasado?", a: "Trabaja al sol y toma <b>menos de 1 litro de agua</b> al día, mucho refresco. Su padre tuvo “piedras en el riñón”.", clave: true },
    { cat: "riesgo", q: "¿Gota, enfermedades o medicamentos?", a: "Sin gota ni enfermedades; no toma medicamentos." },
    { q: "¿Náusea o vómito?", a: "Náusea y vómito 2 veces." },
  ],
  signos: [
    { l: "TA", v: "146/90", estado: "alto" },
    { l: "FC", v: "102 lpm", estado: "alto" },
    { l: "FR", v: "20 rpm" },
    { l: "Temp", v: "36.8 °C" },
    { l: "SpO₂", v: "98 %" },
  ],
  signosNota: "Taquicardia e HAS leve por <b>dolor</b>; <b>afebril</b>. Si tuviera fiebre, sería una obstrucción infectada (urgencia).",
  inspeccionGeneral: "Inquieto, diaforético, <b>no encuentra posición</b>, se sujeta el flanco izquierdo.",
  exploracion: {
    regiones: [
      {
        id: "abdomen",
        nombre: "Abdomen",
        orden: ["I", "A", "Pe", "P"],
        maniobras: [
          { n: "Inspección", fase: "I", rel: false, r: "Plano, sin distensión ni hernias." },
          { n: "Auscultación", fase: "A", rel: false, r: "Ruidos ligeramente disminuidos." },
          { n: "Percusión abdominal", fase: "Pe", rel: false, r: "Timpanismo normal; sin dolor a la percusión." },
          { n: "Palpación abdominal y signos peritoneales", fase: "P", rel: true, r: "Blando, molestia en flanco izquierdo; <b>sin rigidez ni rebote</b>." },
          { n: "Puntos ureterales", fase: "P", rel: true, r: "<b>Punto ureteral medio izquierdo doloroso</b>." },
        ],
      },
      {
        id: "lumbar",
        nombre: "Región lumbar",
        maniobras: [
          { n: "Puñopercusión lumbar (Giordano)", fase: "Pe", rel: true, r: "<b>Giordano positivo izquierdo</b>; derecho negativo." },
          { n: "Palpación del ángulo costovertebral", fase: "P", rel: false, r: "Doloroso a la izquierda." },
        ],
      },
      {
        id: "genital",
        nombre: "Genitales",
        orden: ["I", "P"],
        maniobras: [
          { n: "Inspección y palpación testicular", fase: "P", rel: true, r: "Testículos en posición normal, no dolorosos, <b>reflejo cremastérico presente</b> (descarta torsión)." },
          { n: "Regiones inguinales", fase: "P", rel: true, r: "Sin hernias." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome doloroso abdominal tipo cólico renoureteral", ok: true, exp: "Dolor lumbar súbito irradiado a la ingle, paciente inquieto." },
    { t: "Síndrome urinario (hematuria con urgencia)", ok: true, exp: "Orina rosada con polaquiuria." },
    { t: "Síndrome de irritación peritoneal", ok: false, exp: "No hay rigidez ni rebote; el paciente se mueve." },
    { t: "Síndrome febril / pielonefritis", ok: false, exp: "Afebril." },
  ],
  diagnostico: [
    { t: "Litiasis ureteral izquierda (cólico renoureteral) no complicada", ok: true, exp: "Cólico típico con hematuria, sin fiebre ni datos de sepsis." },
    { t: "Pielonefritis aguda", ok: false, exp: "Sin fiebre; dolor cólico, no sordo." },
    { t: "Torsión testicular", ok: false, exp: "Testículo normal con cremastérico presente." },
    { t: "Aneurisma de aorta abdominal roto", ok: false, exp: "Joven, sin masa pulsátil ni hipotensión." },
  ],
  estudios: [
    { t: "EGO", ok: true, resultado: "<b>Eritrocitos 30–40/campo</b>, leucocitos 2–4, nitritos negativos, cristales de oxalato de calcio, pH 5.5." },
    { t: "TC simple de abdomen y pelvis", ok: true, resultado: "<b>Lito de 5 mm en el uréter izquierdo</b> a nivel del cruce iliaco con <b>hidronefrosis leve</b>." },
    { t: "Creatinina y BH", ok: true, resultado: "Creatinina 1.0; leucocitos 9 800." },
    { t: "Urografía excretora", ok: false, exp: "Sustituida por la TC simple." },
    { t: "Cistoscopia", ok: false, exp: "No está indicada en un cólico agudo." },
    { t: "Gammagrama renal", ok: false, exp: "No es estudio de urgencia." },
  ],
  cierre: {
    resumen: "<p>Joven deshidratado crónicamente con <b>dolor cólico súbito</b> en la fosa lumbar irradiado a ingle y testículo, <b>inquieto</b>, con hematuria, Giordano y punto ureteral medio positivos, sin fiebre y sin irritación peritoneal: <b>cólico renoureteral</b>. La TC muestra un lito de 5 mm con hidronefrosis leve.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Paciente inquieto sin posición antiálgica", "Dolor visceral cólico, no peritoneal"],
        ["Punto ureteral medio + y Giordano +", "Lito en el uréter a la altura del cruce iliaco"],
        ["Cremastérico presente", "Descarta torsión testicular"],
        ["Afebril", "Sin obstrucción infectada"],
      ],
    },
    perlas: [
      "El paciente con cólico <b>se mueve</b>; el de peritonitis se queda quieto.",
      "Cólico renal + <b>fiebre</b> = urgencia: derivación de la vía urinaria.",
      "Explora siempre los testículos en un dolor irradiado al escroto.",
    ],
    tratamiento: "<ul><li>Analgesia con AINE (y opioide si no cede).</li><li>Litos &lt; 10 mm: tratamiento expulsivo con tamsulosina e hidratación.</li><li>Colar la orina para analizar el lito; aumentar la ingesta de agua a &gt; 2.5 L/día.</li></ul>",
  },
  estacion: {
    puerta: "Paciente masculino de 34 años con dolor lumbar intenso. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique al paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle lo que voy a hacer, pedir permiso (incluida la revisión de genitales con chaperón) y reconocer que tiene mucho dolor"),
    signosInterp: [
      { t: "Taquicardia e HAS leve explicadas por el dolor; afebril, sin datos de sepsis", ok: true },
      { t: "Crisis hipertensiva que requiere tratamiento urgente", ok: false, exp: "La TA sube por el dolor; se controla al tratarlo." },
      { t: "Sepsis de origen urinario", ok: false, exp: "No hay fiebre." },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura está obstruida y por qué el dolor llega al testículo?", ops: [
        { t: "El uréter izquierdo; su inervación (T11–L2) es compartida con el testículo y la ingle, por eso el dolor se refiere ahí", ok: true },
        { t: "El testículo izquierdo", ok: false, exp: "El testículo es normal a la exploración." },
        { t: "El colon descendente", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el dolor con la exploración?", ops: [
        { t: "Dolor cólico por distensión del uréter; punto ureteral y Giordano + sin irritación peritoneal, y hematuria por el roce del lito", ok: true },
        { t: "Dolor peritoneal; el paciente está inmóvil", ok: false, exp: "Está inquieto." },
        { t: "Dolor muscular por cargar", ok: false, exp: "No explica la hematuria." },
      ] },
      { item: "B3", q: "¿Qué factores favorecen la litiasis?", ops: [
        { t: "Poca ingesta de agua con exposición al calor (orina concentrada), refrescos y antecedente familiar", ok: true },
        { t: "Ser hombre joven únicamente", ok: false },
        { t: "Ninguno", ok: false },
      ] },
      { item: "B4", q: "¿Qué debes descartar con prioridad?", ops: [
        { t: "Obstrucción infectada (fiebre), torsión testicular, abdomen agudo y aneurisma aórtico en mayores", ok: true },
        { t: "Nada; es solo dolor", ok: false },
        { t: "Cáncer de próstata", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Pielonefritis", ok: true, exp: "Afebril; se descarta." },
      { t: "Torsión testicular", ok: true, exp: "Cremastérico presente, testículo normal." },
      { t: "Apendicitis o diverticulitis", ok: true, exp: "Sin irritación peritoneal." },
      { t: "Aneurisma aórtico", ok: true, exp: "Considerar en &gt; 60 años; aquí improbable." },
      { t: "Hiperplasia prostática", ok: false, exp: "No da cólico agudo en un joven." },
      { t: "Lumbalgia mecánica", ok: false, exp: "No explica la hematuria ni el cólico." },
    ],
    interpretacion: [
      { t: "Hematuria con cristales de oxalato y TC con lito ureteral de 5 mm e hidronefrosis leve; función renal normal y sin leucocitosis: cólico no complicado", ok: true },
      { t: "EGO con infección urinaria", ok: false, exp: "Nitritos negativos y pocos leucocitos." },
      { t: "Lesión renal aguda", ok: false, exp: "Creatinina normal." },
      { t: "TC normal", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que tiene una piedra pequeña atorada en el tubo que lleva la orina del riñón a la vejiga",
      tecnicismo: "Presenta urolitiasis ureteral izquierda con ureterohidronefrosis grado I",
      plan: "Explicar el tratamiento del dolor, el medicamento para ayudar a expulsarla y que colará la orina",
      alarma: "Señalar signos de alarma: fiebre, escalofríos, dejar de orinar o vómito que no cede (regresar de inmediato)",
      extra: ["Recomendar tomar más de 2.5 litros de agua al día y reducir refrescos"],
      falsa: "Decirle que es un dolor de espalda por cargar y que se ponga una pomada",
    }),
    verbaliza: [
      "“El paciente no encuentra posición: dolor cólico visceral.”",
      "“No hay rigidez ni rebote: descarto irritación peritoneal.”",
      "“Giordano y punto ureteral medio positivos a la izquierda.”",
      "“Reflejo cremastérico presente: no es torsión.”",
    ],
  },
});
