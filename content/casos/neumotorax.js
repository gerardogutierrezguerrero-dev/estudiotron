/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "neumotorax",
  sistema: "torax",
  orden: 20,
  titulo: "Dolor torácico súbito en un joven delgado",
  resumen: "Estación ECOE-MT: estudiante de 21 años, alto y delgado, con dolor torácico izquierdo y falta de aire que empezaron de golpe en reposo.",
  dificultad: "Básico",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  sxClave: ["neumotorax"],
  paciente: {
    nombre: "A.S.R., 21 años",
    ficha: [["Sexo", "Masculino"], ["Ocupación", "Estudiante de ingeniería"], ["Talla / peso", "1.88 m / 62 kg (IMC 17.5)"], ["Vive en", "Con sus padres"]],
    motivo: "“Estaba sentado estudiando y de repente me dio un piquete en el pecho y me falta el aire.”",
    escenario: "Urgencias, 2 horas después del inicio.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Cómo y cuándo empezó el dolor?", a: "Hace 2 h, <b>súbito</b>, en <b>reposo</b>, en el <b>hemitórax izquierdo</b>.", clave: true },
    { cat: "sem", q: "¿Cómo es, a dónde se corre y qué lo empeora?", a: "Punzante, 6/10, se irradia al hombro izquierdo, <b>empeora al inspirar</b>. No es opresivo.", clave: true },
    { cat: "alarma", q: "¿Le falta el aire? ¿Mareo, desmayo, sudoración?", a: "<b>Disnea leve</b> al hablar mucho. Sin mareo ni desmayo.", clave: true },
    { cat: "alarma", q: "¿Fiebre, tos o flema?", a: "No." },
    { cat: "riesgo", q: "¿Fuma o consume alguna sustancia inhalada?", a: "<b>Fuma 10 cigarrillos al día</b> desde los 16 años y <b>marihuana</b> los fines de semana.", clave: true },
    { cat: "riesgo", q: "¿Le había pasado antes? ¿Enfermedades pulmonares o familiares?", a: "Nunca. Sin asma ni EPOC. Su tío tuvo “un pulmón ponchado”." },
    { q: "¿Golpe, procedimiento o viaje reciente?", a: "Ninguno." },
  ],
  signos: [
    { l: "TA", v: "124/78" },
    { l: "FC", v: "104 lpm", estado: "alto" },
    { l: "FR", v: "22 rpm", estado: "alto" },
    { l: "Temp", v: "36.7 °C" },
    { l: "SpO₂", v: "95 %" },
  ],
  signosNota: "Taquicardia y taquipnea leves, TA normal, sin fiebre: <b>estable</b>. Si apareciera hipotensión, piensa en neumotórax a tensión.",
  inspeccionGeneral: "Joven longilíneo, ansioso, sentado; respira superficial. Sin cianosis.",
  exploracion: {
    regiones: [
      {
        id: "torax",
        nombre: "Tórax (comparativo)",
        maniobras: [
          { n: "Inspección y movilidad", fase: "I", rel: true, r: "<b>Menor movilidad del hemitórax izquierdo</b>; sin deformidades ni heridas." },
          { n: "Expansión torácica", fase: "P", rel: true, r: "<b>Disminuida a la izquierda</b>." },
          { n: "Vibraciones vocales", fase: "P", rel: true, r: "<b>Disminuidas</b> en todo el hemitórax izquierdo." },
          { n: "Percusión comparativa", fase: "Pe", rel: true, r: "<b>Hiperresonancia</b> en el hemitórax izquierdo; derecho claro pulmonar." },
          { n: "Ruidos respiratorios", fase: "A", rel: true, r: "<b>Murmullo vesicular muy disminuido</b> a la izquierda, sin agregados." },
        ],
      },
      {
        id: "cuello",
        nombre: "Cuello",
        maniobras: [
          { n: "PVY", fase: "I", rel: true, r: "No ingurgitada." },
          { n: "Posición de la tráquea", fase: "P", rel: true, r: "<b>Central</b> (no es a tensión)." },
          { n: "Enfisema subcutáneo", fase: "P", rel: false, r: "Sin crepitación." },
        ],
      },
      {
        id: "cardio",
        nombre: "Corazón",
        maniobras: [
          { n: "Auscultación cardiaca", fase: "A", rel: true, r: "Ruidos rítmicos, taquicárdicos, sin frote ni soplos." },
          { n: "Pulsos y llenado capilar", fase: "P", rel: false, r: "Simétricos, llenado &lt; 2 s." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome de neumotórax (izquierdo)", ok: true, exp: "Hiperresonancia unilateral con vibraciones y murmullo disminuidos." },
    { t: "Síndrome doloroso torácico pleurítico", ok: true, exp: "Dolor punzante súbito que empeora al inspirar." },
    { t: "Síndrome de derrame pleural", ok: false, exp: "Sería mate, no hiperresonante." },
    { t: "Síndrome broncoespástico", ok: false, exp: "La hiperresonancia es unilateral y no hay sibilancias." },
    { t: "Choque obstructivo", ok: false, exp: "TA normal, PVY normal y tráquea central." },
  ],
  diagnostico: [
    { t: "Neumotórax espontáneo primario izquierdo", ok: true, exp: "Joven, alto, delgado, fumador, sin enfermedad pulmonar previa." },
    { t: "Neumotórax a tensión", ok: false, exp: "Requiere hipotensión, PVY alta y tráquea desviada." },
    { t: "Pericarditis aguda", ok: false, exp: "No hay frote y el tórax izquierdo es hiperresonante." },
    { t: "Tromboembolia pulmonar", ok: false, exp: "No explica la hiperresonancia unilateral." },
  ],
  estudios: [
    { t: "Radiografía de tórax PA", ok: true, resultado: "<b>Línea pleural visceral</b> a 3 cm de la pared en el ápice izquierdo, <b>sin trama pulmonar por fuera</b>; mediastino central." },
    { t: "USG pulmonar a la cabecera", ok: true, resultado: "<b>Ausencia de deslizamiento pleural</b> en la cara anterior izquierda; <b>signo del código de barras</b> en modo M; punto pulmonar identificado." },
    { t: "ECG", ok: true, resultado: "Taquicardia sinusal, sin alteraciones del ST." },
    { t: "Troponina", ok: false, exp: "El dolor es pleurítico en un joven sin factores coronarios." },
    { t: "Dímero D", ok: false, exp: "La exploración ya explica el cuadro." },
    { t: "Espirometría", ok: false, exp: "Contraindicada en un neumotórax agudo." },
  ],
  cierre: {
    resumen: "<p>Varón joven, longilíneo y fumador con dolor pleurítico súbito en reposo. La exploración muestra <b>hiperresonancia unilateral</b> con vibraciones y murmullo disminuidos y tráquea central: <b>neumotórax espontáneo primario</b> sin datos de tensión. La Rx confirma la línea pleural sin trama por fuera.</p>",
    hallazgos: {
      cols: ["Fase", "Hallazgo", "Qué significa"],
      filas: [
        ["Palpación", "Expansión y vibraciones ↓ a la izquierda", "Aire entre pulmón y pared"],
        ["Percusión", "Hiperresonancia unilateral", "Aire pleural"],
        ["Auscultación", "Murmullo muy disminuido", "Pulmón colapsado"],
        ["Cuello", "Tráquea central, PVY normal", "No es a tensión"],
      ],
    },
    perlas: [
      "Hiperresonancia <b>unilateral</b> = neumotórax; <b>bilateral</b> = atrapamiento aéreo.",
      "Busca siempre los datos de <b>tensión</b>: hipotensión, PVY alta, tráquea desviada. Si están, se descomprime sin Rx.",
      "El tabaco (incluida la marihuana) multiplica el riesgo de neumotórax espontáneo y de recurrencia.",
    ],
    tratamiento: "<ul><li>Estable y sintomático: aspiración con aguja o sonda pleural de pequeño calibre según tamaño (BTS 2023); los pequeños y asintomáticos pueden observarse.</li><li>Suspender el tabaco; evitar buceo y vuelos hasta la resolución.</li></ul>",
  },
  estacion: {
    puerta: "Paciente masculino de 21 años con dolor torácico y disnea de inicio súbito. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique al paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle que voy a revisar su pecho, pedirle permiso para descubrir el tórax y cuidar su privacidad"),
    signosInterp: [
      { t: "Taquicardia y taquipnea leves con TA y SpO₂ conservadas: estable, sin datos de neumotórax a tensión", ok: true },
      { t: "Choque obstructivo", ok: false, exp: "La TA es normal." },
      { t: "Signos vitales normales", ok: false, exp: "FC 104 y FR 22 están elevadas." },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué espacio anatómico está ocupado y por qué suena hueco?", ops: [
        { t: "El espacio pleural izquierdo, ocupado por aire que separa la pleura visceral de la parietal y colapsa el pulmón", ok: true },
        { t: "Los alvéolos, llenos de aire atrapado", ok: false, exp: "Eso sería atrapamiento aéreo difuso (bilateral)." },
        { t: "El pericardio", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el dolor con la exploración?", ops: [
        { t: "Dolor pleurítico súbito por rotura de una bula; el aire pleural explica la hiperresonancia y el murmullo disminuido del mismo lado", ok: true },
        { t: "Dolor opresivo por isquemia; la exploración es normal", ok: false },
        { t: "Dolor muscular por la postura al estudiar", ok: false, exp: "No explica los hallazgos pulmonares." },
      ] },
      { item: "B3", q: "¿Qué factores de riesgo tiene?", ops: [
        { t: "Varón joven, alto y delgado (bulas apicales subpleurales), tabaquismo y marihuana, y antecedente familiar", ok: true },
        { t: "Estudiar mucho", ok: false },
        { t: "No tiene factores de riesgo", ok: false },
      ] },
      { item: "B4", q: "¿Qué debes descartar primero?", ops: [
        { t: "Neumotórax a tensión (hipotensión, PVY alta, tráquea desviada), y después síndrome coronario, TEP y pericarditis como causas de dolor torácico", ok: true },
        { t: "Ansiedad", ok: false },
        { t: "Nada; es benigno", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Neumotórax a tensión", ok: true, exp: "Se descarta por TA, PVY y tráquea normales." },
      { t: "Tromboembolia pulmonar", ok: true, exp: "Dolor pleurítico y taquicardia; no explica la hiperresonancia." },
      { t: "Pericarditis", ok: true, exp: "Sin frote ni cambios en el ECG." },
      { t: "Síndrome coronario agudo", ok: true, exp: "El ECG normal y la edad lo hacen improbable." },
      { t: "Neumonía", ok: false, exp: "Sin fiebre ni matidez." },
      { t: "Derrame pleural", ok: false, exp: "Sería mate." },
    ],
    interpretacion: [
      { t: "Línea pleural sin trama por fuera y USG sin deslizamiento: neumotórax izquierdo confirmado; mediastino central, sin tensión; ECG sin isquemia", ok: true },
      { t: "Rx con derrame pleural", ok: false },
      { t: "Rx normal", ok: false, exp: "Hay una línea pleural visible." },
      { t: "Neumotórax a tensión", ok: false, exp: "El mediastino está central." },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que entró aire alrededor del pulmón izquierdo y por eso el pulmón se desinfló en parte",
      tecnicismo: "Presenta neumotórax espontáneo primario por rotura de bulas subpleurales apicales",
      plan: "Explicar que se quedará en urgencias para sacar el aire o vigilarlo según el tamaño, con valoración por cirugía de tórax",
      alarma: "Señalar signos de alarma: falta de aire que aumenta, mareo, labios morados",
      extra: ["Recomendar dejar de fumar tabaco y marihuana para reducir el riesgo de que se repita"],
      falsa: "Decirle que es un dolor muscular y que tome un analgésico en casa",
    }),
    verbaliza: [
      "“Comparo ambos hemitórax: la izquierda se mueve menos.”",
      "“Hiperresonancia de un solo lado con murmullo disminuido: neumotórax.”",
      "“TA normal, PVY normal y tráquea central: no es a tensión.”",
    ],
  },
});
