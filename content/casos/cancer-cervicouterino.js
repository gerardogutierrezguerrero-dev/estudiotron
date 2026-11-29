/* Caso de práctica ECOE-MT elaborado para Estudiotron. */
ECOE.register("casos", {
  id: "cancer-cervicouterino",
  sistema: "genitales-femeninos",
  orden: 35,
  titulo: "Sangrado después de las relaciones",
  resumen: "Estación ECOE-MT: mujer de 44 años con sangrado poscoital y flujo fétido de 4 meses; nunca se ha hecho el Papanicolaou.",
  dificultad: "Intermedio",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  paciente: {
    nombre: "R.S.V., 44 años",
    ficha: [["Sexo", "Femenino"], ["Ocupación", "Trabajadora de maquiladora"], ["Escolaridad", "Secundaria"], ["Estado civil", "Casada"]],
    motivo: "“Sangro cada vez que tengo relaciones y me sale un flujo con mal olor.”",
    escenario: "Consulta externa de ginecología.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Desde cuándo sangra y cómo es?", a: "Hace <b>4 meses</b>, <b>después de las relaciones</b>; ahora también manchado entre reglas.", clave: true },
    { cat: "sem", q: "¿Cómo es el flujo?", a: "<b>Café-rojizo, fétido</b>, continuo.", clave: true },
    { cat: "alarma", q: "¿Dolor pélvico, en la espalda o en las piernas? ¿Pérdida de peso?", a: "Dolor pélvico sordo leve; <b>bajó 4 kg</b> en 3 meses. Sin edema de piernas.", clave: true },
    { cat: "alarma", q: "¿Cambios al orinar o al evacuar?", a: "No." },
    { cat: "riesgo", q: "Inicio de vida sexual, parejas, tamizaje y vacuna", a: "Inició a los <b>15 años</b>, <b>4 parejas</b>; <b>nunca se ha hecho Papanicolaou</b> ni prueba de VPH; no vacunada.", clave: true },
    { cat: "riesgo", q: "¿Fuma? ¿Anticonceptivos?", a: "<b>Fuma</b> 10 cigarrillos al día desde hace 20 años. Anticonceptivos orales por 10 años.", clave: true },
    { q: "Embarazos", a: "4 partos vaginales." },
  ],
  signos: [
    { l: "TA", v: "118/76" },
    { l: "FC", v: "88 lpm" },
    { l: "FR", v: "16 rpm" },
    { l: "Temp", v: "36.6 °C" },
    { l: "IMC", v: "23 (bajó de 25)" },
  ],
  signosNota: "Signos estables; la pérdida de peso es un dato de alarma.",
  inspeccionGeneral: "Ligera palidez de tegumentos.",
  exploracion: {
    regiones: [
      {
        id: "ganglios",
        nombre: "Ganglios",
        orden: ["P"],
        maniobras: [
          { n: "Inguinales y supraclaviculares", fase: "P", rel: true, r: "Sin adenopatías palpables." },
        ],
      },
      {
        id: "especulo",
        nombre: "Especuloscopia",
        orden: ["I"],
        maniobras: [
          { n: "Vagina", fase: "I", rel: true, r: "Paredes sin lesiones visibles; secreción sanguinolenta fétida." },
          { n: "Cérvix", fase: "I", rel: true, r: "<b>Lesión exofítica</b> de 3 cm en el labio anterior, <b>friable</b>, que <b>sangra al contacto</b>." },
        ],
      },
      {
        id: "bimanual",
        nombre: "Tacto bimanual y rectovaginal",
        orden: ["P"],
        maniobras: [
          { n: "Cérvix al tacto", fase: "P", rel: true, r: "<b>Duro e irregular</b>." },
          { n: "Útero y anexos", fase: "P", rel: true, r: "Útero móvil, de tamaño normal; anexos sin masas." },
          { n: "Tacto rectovaginal (parametrios)", fase: "P", rel: true, r: "<b>Parametrios libres</b> (no infiltrados)." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome de sangrado uterino anormal (poscoital e intermenstrual)", ok: true, exp: "Sangrado tras el coito y entre reglas." },
    { t: "Síndrome de tumor cervical", ok: true, exp: "Lesión exofítica, friable, dura." },
    { t: "Síndrome consuntivo inicial", ok: true, exp: "Pérdida de 4 kg y palidez." },
    { t: "Síndrome de cervicovaginitis infecciosa", ok: false, exp: "El flujo fétido es por necrosis tumoral; hay una masa." },
    { t: "Síndrome de prolapso", ok: false },
  ],
  diagnostico: [
    { t: "Cáncer cervicouterino (probable carcinoma epidermoide), clínicamente limitado al cérvix", ok: true, exp: "Factores de VPH, sin tamizaje, lesión exofítica friable." },
    { t: "Pólipo cervical", ok: false, exp: "Es liso, pediculado y blando, no duro e irregular." },
    { t: "Ectropión", ok: false, exp: "Es plano, rojo y regular." },
    { t: "Cervicitis por clamidia", ok: false, exp: "No produce masa exofítica dura." },
  ],
  estudios: [
    { t: "Biopsia de la lesión (dirigida por colposcopia)", ok: true, resultado: "<b>Carcinoma epidermoide invasor</b> moderadamente diferenciado." },
    { t: "Prueba de VPH", ok: true, resultado: "<b>VPH 16 positivo</b>." },
    { t: "BH y química", ok: true, resultado: "Hb 10.8 (microcítica); creatinina normal." },
    { t: "RM pélvica (estadificación)", ok: true, resultado: "Tumor de 3.4 cm confinado al cérvix, sin invasión parametrial ni ganglios: FIGO IB2." },
    { t: "Citología como único estudio", ok: false, exp: "Con una lesión visible se biopsia directamente." },
    { t: "Marcadores tumorales (CA-125)", ok: false, exp: "No diagnostican cáncer cervical." },
  ],
  cierre: {
    resumen: "<p>Mujer sin tamizaje, con factores para VPH persistente (inicio sexual temprano, varias parejas, tabaco, multiparidad), con <b>sangrado poscoital</b>, flujo fétido y pérdida de peso. Al espéculo hay una <b>lesión exofítica friable</b>. La biopsia confirma <b>carcinoma epidermoide</b> asociado a <b>VPH 16</b>, FIGO IB2.</p>",
    hallazgos: {
      cols: ["Hallazgo", "Qué significa"],
      filas: [
        ["Sangrado poscoital", "Lesión cervical friable"],
        ["Lesión exofítica que sangra al contacto", "Tumor cervical"],
        ["Cérvix duro e irregular", "Infiltración"],
        ["Parametrios libres en el rectovaginal", "Enfermedad limitada al cérvix"],
      ],
    },
    perlas: [
      "Sangrado poscoital = <b>mira el cérvix con espéculo</b>.",
      "Con una lesión visible no se hace citología: se hace <b>biopsia</b>.",
      "El tacto <b>rectovaginal</b> evalúa los parametrios para estadificar.",
    ],
    tratamiento: "<ul><li>Referencia a oncología ginecológica; tratamiento según estadio (cirugía radical o quimiorradioterapia).</li><li>Suspender el tabaco; corregir la anemia.</li></ul>",
  },
  estacion: {
    puerta: "Paciente femenina de 44 años con sangrado transvaginal anormal. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique a la paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: EST.entrada("Explicarle que haré preguntas sobre su vida sexual de forma confidencial, pedir consentimiento para la exploración ginecológica y ofrecer chaperón"),
    signosInterp: [
      { t: "Signos vitales estables; la pérdida de peso es un dato de alarma", ok: true },
      { t: "Choque hipovolémico por sangrado", ok: false },
      { t: "Fiebre por infección", ok: false },
    ],
    razonamiento: [
      { item: "B1", q: "¿Dónde se origina la lesión?", ops: [
        { t: "En la zona de transformación del cérvix, donde el epitelio escamoso reemplaza al columnar y el VPH infecta las células basales", ok: true },
        { t: "En el endometrio", ok: false, exp: "Daría sangrado posmenopáusico con útero aumentado." },
        { t: "En el ovario", ok: false },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el sangrado con la exploración?", ops: [
        { t: "El coito traumatiza una lesión exofítica friable y vascularizada, que sangra al contacto con el espéculo", ok: true },
        { t: "El sangrado es hormonal", ok: false },
        { t: "Es por una infección vaginal", ok: false },
      ] },
      { item: "B3", q: "¿Qué factores favorecen la infección persistente por VPH?", ops: [
        { t: "Inicio sexual temprano, varias parejas, tabaquismo, multiparidad, anticonceptivos prolongados y falta de tamizaje y vacuna", ok: true },
        { t: "Trabajar en maquiladora", ok: false },
        { t: "Ninguno", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es la prioridad?", ops: [
        { t: "Biopsiar la lesión, estadificar (rectovaginal e imagen) y referir a oncología ginecológica", ok: true },
        { t: "Dar óvulos y revalorar en 3 meses", ok: false },
        { t: "Hacer solo Papanicolaou", ok: false },
      ] },
    ],
    diferenciales: [
      { t: "Pólipo cervical", ok: true, exp: "Liso y pediculado; la biopsia distingue." },
      { t: "Cervicitis", ok: true, exp: "Da sangrado poscoital sin masa." },
      { t: "Cáncer de endometrio", ok: true, exp: "Sangrado anormal con útero aumentado; la lesión es cervical." },
      { t: "Ectropión", ok: true, exp: "Plano y regular." },
      { t: "Miomatosis", ok: false, exp: "No da lesión cervical exofítica." },
      { t: "Embarazo ectópico", ok: false },
    ],
    interpretacion: [
      { t: "Biopsia con carcinoma epidermoide invasor, VPH 16 positivo, RM con tumor limitado al cérvix (FIGO IB2) y anemia ferropénica", ok: true },
      { t: "Lesión intraepitelial de bajo grado", ok: false },
      { t: "Pólipo benigno", ok: false },
      { t: "Estudios normales", ok: false },
    ],
    cierrePaciente: EST.cierre({
      sencillo: "Explicarle con calma que la biopsia mostró un cáncer en el cuello de la matriz y que está localizado",
      tecnicismo: "Presenta carcinoma epidermoide invasor de cérvix FIGO IB2",
      plan: "Explicar que se le referirá a oncología ginecológica para definir el tratamiento, que tiene opciones de curación",
      alarma: "Señalar signos de alarma: sangrado abundante, dolor intenso, fiebre o dejar de orinar",
      extra: ["Recomendar dejar de fumar y que sus hijas se vacunen contra el VPH y hagan su tamizaje"],
      falsa: "Decirle que es una infección y que no se preocupe",
    }),
    verbaliza: [
      "“Al espéculo hay una lesión exofítica friable que sangra al contacto.”",
      "“No hago citología: la lesión visible se biopsia.”",
      "“En el rectovaginal los parametrios están libres.”",
    ],
  },
});
