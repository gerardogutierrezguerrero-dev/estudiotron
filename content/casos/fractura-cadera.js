/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "fractura-cadera",
  sistema: "musculoesqueletico",
  orden: 31,
  titulo: "Caída en casa: no puede levantarse",
  resumen: "Estación ECOE-MT: mujer de 81 años que se cayó al ir al baño; dolor en la ingle derecha y no puede apoyar la pierna.",
  dificultad: "Intermedio",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "A.M.B., 81 años",
    ficha: [["Sexo", "Femenino"], ["Ocupación", "Ama de casa"], ["Escolaridad", "Primaria"], ["Vive en", "Con su hija"]],
    motivo: "“Me caí y me duele mucho la cadera; no puedo pararme.”",
    escenario: "Urgencias. Llega en camilla; la acompaña su hija.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Cómo fue la caída y dónde le duele?", a: "Anoche, al ir al baño a oscuras, <b>tropezó y cayó de lado</b> sobre la cadera derecha. Dolor en la <b>ingle derecha</b>, 8/10.", clave: true },
    { cat: "sem", q: "¿Pudo levantarse? ¿Qué empeora el dolor?", a: "<b>No pudo levantarse</b>; el dolor empeora con cualquier movimiento de la pierna.", clave: true },
    { cat: "alarma", q: "¿Se golpeó la cabeza? ¿Se desmayó antes de caer?", a: "No se golpeó la cabeza; <b>no perdió el conocimiento</b>; tropezó con un tapete.", clave: true },
    { cat: "alarma", q: "¿Hormigueo o pie frío? ¿Cuánto tiempo estuvo en el piso?", a: "Sin hormigueo. Estuvo <b>4 horas</b> en el piso hasta que la encontró su hija.", clave: true },
    { cat: "riesgo", q: "¿Ha tenido fracturas antes? ¿Osteoporosis?", a: "<b>Fractura de muñeca</b> a los 70 años con una caída menor. Menopausia a los 45. Nunca le hicieron densitometría.", clave: true },
    { cat: "riesgo", q: "¿Medicamentos, vista, caídas previas?", a: "Toma <b>clonazepam para dormir</b> y amlodipino. Usa lentes y tiene cataratas. Dos caídas en el último año." },
    { q: "¿Anticoagulantes?", a: "No." },
  ],
  signos: [
    { l: "TA", v: "112/68" },
    { l: "FC", v: "98 lpm" },
    { l: "FR", v: "18 rpm" },
    { l: "Temp", v: "36.3 °C" },
    { l: "SpO₂", v: "96 %" },
  ],
  signosNota: "Estable, con taquicardia leve por dolor. Vigila la hemoglobina: una fractura de cadera puede sangrar 500–1 000 mL.",
  inspeccionGeneral: "Adulta mayor álgida, orientada, mucosas algo secas tras horas en el piso.",
  exploracion: {
    regiones: [
      {
        id: "cadera",
        nombre: "Cadera y miembro inferior derecho",
        orden: ["I", "P", "Ar", "Mn"],
        maniobras: [
          { n: "Inspección de ambos miembros inferiores", fase: "I", rel: true, r: "Miembro inferior derecho <b>acortado</b> y en <b>rotación externa</b>." },
          { n: "Palpación de cadera y trocánter", fase: "P", rel: true, r: "Dolor en la ingle y sobre el trocánter mayor; sin herida." },
          { n: "Movilidad activa y pasiva de la cadera", fase: "Ar", rel: true, r: "<b>No puede elevar la pierna</b>; la movilidad pasiva es muy dolorosa (no forzarla)." },
          { n: "Medir longitud de ambos miembros", fase: "Mn", rel: true, r: "Derecho <b>2 cm más corto</b>." },
        ],
      },
      {
        id: "nv",
        nombre: "Estado neurovascular distal",
        orden: ["I", "P"],
        maniobras: [
          { n: "Coloración y temperatura del pie", fase: "I", rel: true, r: "Pie rosado y tibio." },
          { n: "Pulsos pedio y tibial posterior, llenado capilar, sensibilidad", fase: "P", rel: true, r: "Pulsos presentes, llenado &lt; 2 s, sensibilidad conservada." },
        ],
      },
      {
        id: "general",
        nombre: "Exploración general",
        maniobras: [
          { n: "Cabeza y columna (lesiones asociadas)", fase: "I", rel: true, r: "Sin hematomas craneales; columna sin dolor." },
          { n: "Piel en zonas de apoyo", fase: "I", rel: true, r: "Eritema en sacro y talón que palidece (riesgo de úlcera por presión)." },
          { n: "Auscultación cardiaca", fase: "A", rel: false, r: "Rítmica, sin soplos." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome de fractura (cadera derecha)", ok: true, exp: "Dolor, impotencia funcional, acortamiento y rotación externa." },
    { t: "Síndrome de caídas / fragilidad", ok: true, exp: "Caídas repetidas, benzodiacepina, cataratas." },
    { t: "Síndrome osteoporótico", ok: true, exp: "Fractura previa por fragilidad y menopausia temprana." },
    { t: "Luxación de cadera", ok: false, exp: "La posterior da rotación interna; la caída fue de bajo impacto." },
    { t: "Síncope", ok: false, exp: "Tropezó, sin pérdida de conciencia." },
  ],
  diagnostico: [
    { t: "Fractura de cuello femoral derecho por fragilidad (osteoporosis)", ok: true, exp: "Caída de propia altura en mujer de 81 años con acortamiento y rotación externa." },
    { t: "Contusión de cadera", ok: false, exp: "No explica el acortamiento ni la incapacidad para elevar la pierna." },
    { t: "Luxación posterior de cadera", ok: false, exp: "Requiere alta energía y da rotación interna." },
    { t: "Fractura de pelvis", ok: false, exp: "Se descarta con la Rx; la deformidad apunta al fémur." },
  ],
  estudios: [
    { t: "Radiografía AP de pelvis y axial de cadera", ok: true, resultado: "<b>Fractura subcapital desplazada del cuello femoral derecho</b> (Garden IV)." },
    { t: "BH, química, electrolitos, CK y coagulación", ok: true, resultado: "Hb 11.4, creatinina 1.2, <b>CK 980</b> (rabdomiólisis leve por las horas en el piso)." },
    { t: "ECG y valoración preoperatoria", ok: true, resultado: "Ritmo sinusal, sin isquemia." },
    { t: "RM de cadera de inicio", ok: false, exp: "Solo si la Rx es normal y persiste la sospecha (fractura oculta)." },
    { t: "Densitometría urgente", ok: false, exp: "Se hace después; no cambia el manejo agudo." },
  ],
  cierre: {
    resumen: "<p>Adulta mayor con caída de propia altura, dolor inguinal, incapacidad para apoyar y miembro <b>acortado y en rotación externa</b>: <b>fractura de cuello femoral</b> por fragilidad, confirmada por Rx. Estado neurovascular distal conservado. Hay que tratar también la <b>causa de las caídas</b> y la <b>osteoporosis</b>.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Acortamiento y rotación externa", "Fractura de cadera desplazada"],
        ["No eleva la pierna", "Pérdida de continuidad ósea"],
        ["Pulsos y sensibilidad conservados", "Sin lesión neurovascular"],
        ["Fractura previa de muñeca", "Osteoporosis (fractura por fragilidad)"],
      ],
    },
    perlas: [
      "Rotación <b>externa</b> + acortamiento = fractura de cadera; rotación <b>interna</b> = luxación posterior.",
      "Explora siempre el <b>estado neurovascular distal</b> y la piel de las zonas de apoyo.",
      "Toda fractura por fragilidad obliga a estudiar la <b>osteoporosis</b> y las <b>caídas</b> (fármacos, vista, entorno).",
    ],
    tratamiento: "<ul><li>Analgesia (bloqueo nervioso), tromboprofilaxis, cirugía en &lt; 48 h (artroplastia en desplazadas).</li><li>Retirar benzodiacepinas, valorar cataratas, adaptar la casa; tratamiento de osteoporosis tras la fractura.</li></ul>",
  },
  estacion: {
    puerta: "Paciente femenina de 81 años después de una caída. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique a la paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle a ella y a su hija lo que haré, pedir permiso y avisarle que no forzaré la pierna para no causarle más dolor"),
    signosInterp: [
      { t: "Estable con taquicardia leve por dolor; vigilar sangrado oculto de la fractura y deshidratación por las horas en el piso", ok: true },
      { t: "Choque hipovolémico", ok: false, exp: "TA 112/68 sin hipoperfusión." },
      { t: "Signos normales, puede irse a casa", ok: false },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura está lesionada y por qué la pierna rota hacia afuera?", ops: [
        { t: "El cuello del fémur; al perder continuidad, los músculos rotadores externos y el psoas giran el fragmento distal hacia afuera y lo acortan", ok: true },
        { t: "La articulación sacroiliaca", ok: false },
        { t: "La rodilla", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el dolor con la exploración?", ops: [
        { t: "Dolor inguinal con impotencia funcional, acortamiento y rotación externa: fractura de cadera", ok: true },
        { t: "Dolor muscular; la deformidad es por la posición en la camilla", ok: false },
        { t: "Dolor lumbar irradiado", ok: false },
      ] },
      { item: "B3", q: "¿Qué factores explican la fractura?", ops: [
        { t: "Osteoporosis (menopausia temprana, fractura previa) y riesgo de caídas (benzodiacepina, cataratas, tapete, oscuridad)", ok: true },
        { t: "Solo la mala suerte", ok: false },
        { t: "Tomar amlodipino como causa principal", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Analgesia, Rx de pelvis y cadera, valoración neurovascular y preoperatoria para cirugía temprana; descartar síncope y otras lesiones", ok: true },
        { t: "Pedirle que camine para ver si puede", ok: false },
        { t: "Alta con analgésico", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Fractura de pelvis (ramas púbicas)", ok: true, exp: "Da dolor inguinal sin rotación externa marcada; la Rx distingue." },
      { t: "Fractura intertrocantérica", ok: true, exp: "Similar en clínica; la Rx la localiza." },
      { t: "Luxación de prótesis o de cadera", ok: true, exp: "No tiene prótesis; la posterior rota hacia adentro." },
      { t: "Síncope como causa de la caída", ok: true, exp: "Se descarta por el relato de tropiezo." },
      { t: "Artrosis de cadera", ok: false, exp: "No explica la incapacidad súbita tras la caída." },
      { t: "Hernia inguinal", ok: false },
    ],
    interpretacion: [
      { t: "Fractura subcapital desplazada del cuello femoral (Garden IV); CK elevada por rabdomiólisis leve tras horas en el piso", ok: true },
      { t: "Rx normal", ok: false },
      { t: "Fractura de pelvis", ok: false },
      { t: "Luxación posterior", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que con la caída se rompió el hueso del muslo cerca de la cadera",
      tecnicismo: "Presenta fractura subcapital de cuello femoral Garden IV",
      plan: "Explicar que necesita valoración por ortopedia y probablemente cirugía en los próximos días, con control del dolor",
      alarma: "Avisar que informe si el pie se enfría, se adormece o el dolor aumenta mucho",
      extra: ["Recomendar a la familia retirar tapetes, poner luz nocturna y revisar con su médico el medicamento para dormir"],
      falsa: "Decirle que es un golpe y que camine con bastón en casa",
    }),
    verbaliza: [
      "“El miembro derecho está acortado y en rotación externa.”",
      "“No fuerzo la movilidad pasiva.”",
      "“Pulsos, llenado capilar y sensibilidad distales conservados.”",
      "“Busco la causa de la caída y datos de osteoporosis.”",
    ],
  },
});
