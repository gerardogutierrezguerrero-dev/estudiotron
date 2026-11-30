/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "gota",
  sistema: "musculoesqueletico",
  orden: 30,
  titulo: "Dedo gordo rojo que no soporta ni la sábana",
  resumen: "Estación ECOE-MT: hombre de 52 años despertado en la madrugada por dolor intenso, enrojecimiento e hinchazón del primer dedo del pie.",
  dificultad: "Básico",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  sxClave: ["monoartritis"],
  paciente: {
    nombre: "H.D.C., 52 años",
    ficha: [["Sexo", "Masculino"], ["Ocupación", "Vendedor"], ["Escolaridad", "Licenciatura"], ["Vive en", "Con su esposa"]],
    motivo: "“Me despertó un dolor horrible en el dedo gordo; no aguanto ni que me toque la sábana.”",
    escenario: "Consulta de urgencias. Llega cojeando con una sandalia.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Cuándo empezó y cómo fue?", a: "Hoy a las <b>3 de la mañana</b>, <b>súbito</b>; alcanzó su máximo en <b>12 horas</b>. 10/10.", clave: true },
    { cat: "sem", q: "¿Dónde exactamente y cómo está la piel?", a: "<b>Primera articulación metatarsofalángica derecha</b>, <b>roja, caliente e hinchada</b>; no tolera ni la sábana.", clave: true },
    { cat: "alarma", q: "¿Fiebre, escalofríos, heridas en el pie, otras articulaciones?", a: "Febrícula, sin escalofríos. <b>Sin heridas</b>. Solo esa articulación.", clave: true },
    { cat: "alarma", q: "¿Prótesis, uso de drogas IV, relaciones sexuales de riesgo?", a: "Ninguna." },
    { cat: "riesgo", q: "¿Qué comió o bebió ayer? ¿Alcohol?", a: "Fiesta: <b>cerveza</b> (8 latas) y <b>mariscos</b>. Bebe cerveza cada fin de semana.", clave: true },
    { cat: "riesgo", q: "¿Enfermedades y medicamentos?", a: "<b>Hipertensión</b> tratada con <b>hidroclorotiazida</b>, obesidad. Un episodio parecido más leve hace un año que cedió en una semana.", clave: true },
    { q: "¿Bolitas en orejas o codos?", a: "No ha notado." },
  ],
  signos: [
    { l: "TA", v: "148/92", estado: "alto" },
    { l: "FC", v: "92 lpm" },
    { l: "FR", v: "16 rpm" },
    { l: "Temp", v: "37.8 °C", estado: "alto" },
    { l: "IMC", v: "32" },
  ],
  signosNota: "Febrícula: puede aparecer en la gota, pero <b>obliga a descartar artritis séptica</b>. HAS no controlada.",
  inspeccionGeneral: "Obeso, cojea, protege el pie derecho.",
  exploracion: {
    regiones: [
      {
        id: "pie",
        nombre: "Pie derecho",
        orden: ["I", "P", "Ar"],
        maniobras: [
          { n: "Inspección de la 1ª MTF", fase: "I", rel: true, r: "<b>Eritema</b> intenso y <b>aumento de volumen</b> de la 1ª MTF derecha (<b>podagra</b>); piel brillante, sin heridas." },
          { n: "Palpación", fase: "P", rel: true, r: "<b>Calor</b> y <b>dolor exquisito</b>; derrame." },
          { n: "Movilidad pasiva", fase: "Ar", rel: true, r: "Dolor intenso con cualquier movimiento: <b>artritis</b> (no celulitis)." },
        ],
      },
      {
        id: "tofos",
        nombre: "Búsqueda de tofos y otras articulaciones",
        orden: ["I", "P"],
        maniobras: [
          { n: "Pabellones auriculares, codos y manos", fase: "I", rel: true, r: "<b>Sin tofos</b> visibles." },
          { n: "Otras articulaciones (rodillas, tobillos)", fase: "P", rel: true, r: "Sin otras articulaciones afectadas." },
        ],
      },
      {
        id: "general",
        nombre: "Exploración general",
        maniobras: [
          { n: "Ganglios inguinales", fase: "P", rel: false, r: "No palpables." },
          { n: "Pulsos pedios", fase: "P", rel: true, r: "Presentes y simétricos." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome de monoartritis aguda", ok: true, exp: "Una articulación roja, caliente, con dolor exquisito." },
    { t: "Síndrome febril leve", ok: true, exp: "37.8 °C." },
    { t: "Poliartritis simétrica", ok: false, exp: "Solo una articulación." },
    { t: "Síndrome de celulitis", ok: false, exp: "El dolor aumenta con el movimiento pasivo: es intraarticular." },
  ],
  diagnostico: [
    { t: "Crisis aguda de gota (podagra)", ok: true, exp: "Varón obeso con tiazida, alcohol y purinas; crisis previa autolimitada." },
    { t: "Artritis séptica", ok: false, exp: "Hay que descartarla con artrocentesis; los cristales con Gram y cultivo negativos la excluyen." },
    { t: "Pseudogota", ok: false, exp: "Afecta rodilla o muñeca en mayores; cristales romboides." },
    { t: "Artritis reumatoide", ok: false, exp: "Es poliarticular simétrica y crónica." },
  ],
  estudios: [
    { t: "Artrocentesis: cristales, leucocitos, Gram y cultivo", ok: true, resultado: "Líquido turbio, 22 000 leucocitos (80 % PMN); <b>cristales en aguja con birrefringencia negativa</b> intracelulares; <b>Gram negativo</b>, cultivo sin desarrollo." },
    { t: "BH, PCR y creatinina", ok: true, resultado: "Leucocitos 11 600, PCR 48 mg/L, creatinina 1.1." },
    { t: "Ácido úrico sérico", ok: true, resultado: "6.4 mg/dL (puede ser normal durante la crisis; repetir en 2–4 semanas)." },
    { t: "Radiografía del pie", ok: false, exp: "En la primera crisis suele ser normal; no cambia la conducta inicial." },
    { t: "Factor reumatoide", ok: false, exp: "No hay datos de AR." },
  ],
  cierre: {
    resumen: "<p>Hombre con factores clásicos (alcohol, purinas, tiazida, obesidad) y <b>podagra</b> de inicio nocturno. La artrocentesis muestra <b>cristales de urato con birrefringencia negativa</b> y Gram/cultivo negativos: <b>crisis aguda de gota</b>; la artritis séptica queda descartada.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["1ª MTF roja, caliente, dolor exquisito", "Podagra"],
        ["Dolor con movimiento pasivo", "Artritis (intraarticular), no celulitis"],
        ["Cristales en aguja, birrefringencia negativa", "Urato monosódico: gota"],
        ["Ácido úrico normal en la crisis", "No descarta gota"],
      ],
    },
    perlas: [
      "Toda monoartritis aguda se <b>punciona</b>: la séptica destruye la articulación en días.",
      "El ácido úrico puede <b>bajar durante la crisis</b>.",
      "Revisa los <b>fármacos</b>: tiazidas y diuréticos de asa elevan el urato.",
    ],
    tratamiento: "<ul><li>Colchicina temprana, AINE o corticoide; reposo y hielo.</li><li>Cambiar la tiazida por losartán (efecto uricosúrico).</li><li>Reducir alcohol (sobre todo cerveza) y purinas; valorar alopurinol tras la crisis si hay recurrencias.</li></ul>",
  },
  estacion: {
    puerta: "Paciente masculino de 52 años con dolor e inflamación del pie. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique al paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle que revisaré su pie con mucho cuidado por el dolor, pedir permiso y avisarle antes de tocar"),
    signosInterp: [
      { t: "Febrícula que obliga a descartar artritis séptica; HAS no controlada; resto estable", ok: true },
      { t: "Sepsis grave", ok: false, exp: "No hay hipotensión ni taquicardia importante." },
      { t: "Signos normales", ok: false, exp: "Hay febrícula e HAS." },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura está inflamada y por qué ahí?", ops: [
        { t: "La sinovial de la 1ª MTF: es una articulación distal y fría donde el urato precipita con facilidad", ok: true },
        { t: "El tejido celular subcutáneo", ok: false, exp: "Sería celulitis, que duele poco al mover la articulación." },
        { t: "El tendón de Aquiles", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el dolor con la exploración?", ops: [
        { t: "Dolor súbito máximo en horas con signos de inflamación intensa y dolor al movimiento pasivo: artritis aguda por cristales", ok: true },
        { t: "Dolor mecánico por artrosis", ok: false },
        { t: "Dolor neuropático", ok: false },
      ] },
      { item: "B3", q: "¿Qué factores elevan el urato?", ops: [
        { t: "Cerveza, mariscos (purinas), hidroclorotiazida (reduce su excreción), obesidad y sexo masculino", ok: true },
        { t: "Ser vendedor", ok: false },
        { t: "Usar sandalias", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Puncionar la articulación para confirmar cristales y descartar artritis séptica antes de tratar como gota", ok: true },
        { t: "Pedir ácido úrico y tratar según el resultado", ok: false, exp: "Puede ser normal en la crisis y no descarta infección." },
        { t: "Dar antibiótico sin puncionar", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Artritis séptica", ok: true, exp: "Se descarta con Gram y cultivo negativos." },
      { t: "Pseudogota", ok: true, exp: "Cristales romboides con birrefringencia positiva." },
      { t: "Celulitis", ok: true, exp: "El movimiento pasivo sería poco doloroso." },
      { t: "Fractura por estrés", ok: true, exp: "Sin trauma ni dolor óseo puntual." },
      { t: "Artritis reumatoide", ok: false },
      { t: "Lupus", ok: false },
    ],
    interpretacion: [
      { t: "Líquido inflamatorio con cristales de urato en aguja, birrefringencia negativa, y Gram/cultivo negativos: gota; ácido úrico normal no la descarta", ok: true },
      { t: "Artritis séptica por 22 000 leucocitos", ok: false, exp: "Gram y cultivo negativos con cristales." },
      { t: "Pseudogota", ok: false },
      { t: "No es gota porque el ácido úrico es normal", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle que se formaron cristales de ácido úrico dentro de la articulación del dedo y eso causa la inflamación",
      tecnicismo: "Presenta artritis microcristalina por urato monosódico en la primera MTF",
      plan: "Explicar el tratamiento del dolor y la inflamación, y que se cambiará su medicamento de la presión",
      alarma: "Señalar signos de alarma: fiebre alta, escalofríos o que se inflamen otras articulaciones",
      extra: ["Recomendar reducir cerveza, vísceras y mariscos y bajar de peso"],
      falsa: "Decirle que se torció el pie y que se ponga una venda",
    }),
    verbaliza: [
      "“Una sola articulación roja y caliente: monoartritis aguda.”",
      "“Duele con el movimiento pasivo: es intraarticular.”",
      "“Hay febrícula: debo puncionar para descartar infección.”",
    ],
  },
});
