/* ECOE de Media Trayectoria (5º semestre): logística, rúbrica oficial y la rúbrica
   reordenada como secuencia cronológica de una estación de 10 minutos.
   Fuente: presentación informativa del ECOE-MT 2026-2 y criterios generales del
   Cuadernillo de actividades del Taller de Propedéutica Médica. */
ECOE.mt = {
  /* Rúbrica tal como se presentó (agrupada por dominio, no por orden de ejecución). */
  dominios: [
    { id: "A", titulo: "Valoración clínica (anamnesis + exploración física dirigida)", items: [
      { id: "A1", t: "Realiza higiene de manos." },
      { id: "A2", t: "Evalúa e interpreta los signos vitales." },
      { id: "A3", t: "Realiza semiología del síntoma cardinal." },
      { id: "A4", t: "Investiga síntomas asociados y datos de alarma pertinentes al caso." },
      { id: "A5", t: "Interroga intencionadamente factores de riesgo." },
      { id: "A6", t: "Realiza exploración física dirigida." },
      { id: "A7", t: "Realiza exploración física de forma ordenada." },
    ] },
    { id: "B", titulo: "Razonamiento clínico e integración", items: [
      { id: "B1", t: "Identifica la región anatómica y reconoce las principales estructuras anatómicas relacionadas con la fisiopatología del caso." },
      { id: "B2", t: "Correlaciona las características del síntoma cardinal con los hallazgos de la exploración física." },
      { id: "B3", t: "Identifica factores de riesgo asociados a la fisiopatología." },
      { id: "B4", t: "Prioriza el problema clínico y reconoce la necesidad de descartar diagnóstico(s) diferencial(es)." },
    ] },
    { id: "C", titulo: "Diagnóstico sindrómico", items: [
      { id: "C1", t: "Establece el diagnóstico sindromático." },
      { id: "C2", t: "Relaciona el síndrome con una probable etiología." },
      { id: "C3", t: "Realiza diagnósticos diferenciales pertinentes para el caso." },
      { id: "C4", t: "Solicita auxiliares de diagnóstico." },
      { id: "C5", t: "Interpreta correctamente los resultados del auxiliar de diagnóstico." },
    ] },
    { id: "D", titulo: "Comunicación clínica, profesionalismo y documentación", items: [
      { id: "D1", t: "Se presenta e identifica con el paciente." },
      { id: "D2", t: "Mantiene comunicación clara y comprensible para el paciente." },
      { id: "D3", t: "Demuestra una comunicación empática y respetuosa mediante la escucha activa del paciente, manteniendo una conducta profesional durante la atención clínica." },
      { id: "D4", t: "Explica su impresión diagnóstica, recomendaciones iniciales, signos de alarma y necesidad de valoración por segundo nivel si así lo requiere." },
    ] },
  ],

  /* La misma rúbrica, en el orden en que se ejecuta dentro del cubículo.
     min = minuto aproximado de una estación de 10 min. */
  secuencia: [
    { fase: "Antes de entrar", min: "0:00", titulo: "Lee la instrucción de la puerta", items: [],
      haz: ["Identifica el <b>síntoma cardinal</b> y el escenario (consulta, urgencias).", "Piensa en 2–3 síndromes y en el aparato que vas a explorar.", "Revisa tu material: estetoscopio, lámpara, abatelenguas, martillo, otoscopio si lo tienes."],
      cuaderno: "Revisar previamente la secuencia de exploración (A). Preparar el material y verificar que funcione (A)." },
    { fase: "Entrada", min: "0:00–0:30", titulo: "Higiene de manos", items: ["A1"],
      haz: ["Lávate o usa gel <b>a la vista del evaluador</b>, antes de tocar al paciente (1.er momento de la OMS).", "Con gel: 20–30 s; con agua y jabón: 40–60 s. Ve la <a href=\"#/ecoe/mt#lavado\">técnica paso a paso</a>."],
      di: "“Antes de empezar me voy a lavar las manos.”" },
    { fase: "Entrada", min: "0:30", titulo: "Preséntate e identifica al paciente", items: ["D1", "D3"],
      haz: ["Saluda, di tu nombre y que eres estudiante de medicina.", "Confirma el <b>nombre completo y la edad</b> del paciente.", "Explica en una frase qué vas a hacer y pide su permiso."],
      di: "“Buenos días, soy [tu nombre], estudiante de medicina. ¿Me dice su nombre completo y su edad? Le voy a hacer unas preguntas y después lo voy a revisar, ¿está de acuerdo?”" },
    { fase: "Anamnesis", min: "0:30–2:30", titulo: "Semiología del síntoma cardinal", items: ["A3", "D2", "D3"],
      haz: ["Empieza con una pregunta abierta y <b>deja hablar</b> (escucha activa).", "Desglosa el síntoma: inicio, localización, irradiación, carácter, intensidad, atenuantes/agravantes, evolución (ALICIA para el dolor).", "Usa palabras que el paciente entienda; resume lo que te dijo."],
      di: "“Cuénteme qué le pasa… ¿Desde cuándo? ¿Dónde exactamente? ¿Se le corre a otro lado? ¿Del 1 al 10, cuánto?”" },
    { fase: "Anamnesis", min: "2:30–3:15", titulo: "Síntomas asociados y datos de alarma", items: ["A4"],
      haz: ["Pregunta lo que acompaña al síntoma según el aparato (fiebre, vómito, disnea, sangrado…).", "Busca intencionadamente los <b>datos de alarma</b> del caso (alteración del estado de alerta, sangrado activo, dolor que despierta, pérdida de peso…)."],
      di: "“¿Ha tenido fiebre? ¿Vómito? ¿Algo le ha preocupado especialmente?”" },
    { fase: "Anamnesis", min: "3:15–4:00", titulo: "Factores de riesgo", items: ["A5", "B3"],
      haz: ["Interroga lo <b>relevante al síndrome</b>: crónico-degenerativos, fármacos, toxicomanías, contactos, antecedentes familiares, ginecoobstétricos.", "Verbaliza cómo se relaciona con la fisiopatología."],
      di: "“Pregunto por el tabaquismo porque es el principal factor de riesgo para…”" },
    { fase: "Signos vitales", min: "4:00–4:30", titulo: "Evalúa e interpreta los signos vitales", items: ["A2"],
      haz: ["Mide o pide TA, FC, FR, temperatura, SpO₂ (y glucosa o peso si aplica).", "<b>Interprétalos en voz alta</b>: no basta con leerlos."],
      di: "“Tiene taquicardia y fiebre; con la TA normal, por ahora sin datos de choque.”" },
    { fase: "Exploración física", min: "4:30", titulo: "Prepara la exploración", items: ["D2", "D3"],
      haz: ["Explica qué vas a explorar y pide consentimiento.", "Cuida la privacidad: descubre <b>solo la región</b> que explorarás.", "Coloca al paciente en la posición correcta y pregúntale si tiene dolor o molestias durante la maniobra."],
      cuaderno: "Explicar el procedimiento (A), solicitar consentimiento (A), proteger privacidad (D), posición adecuada (A/D), preguntar por dolor (D)." },
    { fase: "Exploración física", min: "4:30–7:00", titulo: "Exploración física dirigida y ordenada", items: ["A6", "A7", "B1"],
      haz: ["Explora <b>solo los aparatos que el caso pide</b>, pero completos.", "Respeta el orden: inspección → palpación → percusión → auscultación (abdomen: I → A → Pe → P; neuro: mental → pares → motor → sensibilidad → reflejos).", "Compara ambos lados.", "<b>Nombra la región y las estructuras</b> que exploras."],
      di: "“Estoy explorando la fosa iliaca derecha, donde está el apéndice; voy a buscar el punto de McBurney.”" },
    { fase: "Razonamiento", min: "7:00–7:30", titulo: "Correlaciona y prioriza en voz alta", items: ["B2", "B3", "B4"],
      haz: ["Une el síntoma con el hallazgo: “el dolor migratorio explica el rebote en FID”.", "Liga los factores de riesgo a la fisiopatología.", "Di cuál es el <b>problema prioritario</b> y qué no te puedes perder."],
      di: "“Lo prioritario es descartar una urgencia quirúrgica; también debo descartar…”" },
    { fase: "Diagnóstico", min: "7:30–8:15", titulo: "Síndrome → etiología → diferenciales", items: ["C1", "C2", "C3"],
      haz: ["Enuncia el <b>diagnóstico sindromático</b> (p. ej. síndrome meníngeo).", "Propón la <b>etiología probable</b> (meningitis bacteriana).", "Menciona 2–3 <b>diferenciales pertinentes</b> y con qué los descartas."] },
    { fase: "Diagnóstico", min: "8:15–8:45", titulo: "Auxiliares de diagnóstico e interpretación", items: ["C4", "C5"],
      haz: ["Pide los estudios <b>que cambian la conducta</b>, empezando por los básicos.", "Si te entregan resultados, <b>interprétalos</b> y di si confirman o descartan tu hipótesis."],
      di: "“Pediría biometría hemática y PCR; la leucocitosis con neutrofilia apoya un proceso bacteriano.”" },
    { fase: "Cierre", min: "8:45–9:45", titulo: "Explica al paciente", items: ["D4", "D2", "D3"],
      haz: ["Tu <b>impresión diagnóstica</b> en lenguaje sencillo.", "<b>Recomendaciones iniciales</b> (no es el momento del tratamiento detallado).", "<b>Signos de alarma</b> por los que debe regresar o acudir a urgencias.", "Si lo requiere, la <b>referencia a segundo nivel</b> y por qué.", "Pregunta si tiene dudas."],
      di: "“Lo que tiene parece una inflamación del apéndice. Necesita valoración por cirugía hoy mismo en el hospital. Si el dolor aumenta, tiene fiebre o vómito, acuda de inmediato. ¿Tiene alguna duda?”" },
    { fase: "Cierre", min: "9:45–10:00", titulo: "Termina la estación", items: ["A1", "D3"],
      haz: ["Ayuda al paciente a reacomodarse y cúbrelo.", "<b>Higiene de manos</b> al terminar (4.º y 5.º momentos).", "Avisa que la exploración terminó y agradece.", "Si te piden nota, redacta con terminología médica."],
      cuaderno: "Reacomodar y cubrir (P), higiene de manos (V), desinfectar equipo (P), comunicar que concluyó (P), redactar hallazgos (P)." },
  ],

  transversales: ["D2", "D3"],

  /* Técnica de higiene de manos de la OMS. La OMS fija la duración total (40–60 s con agua y jabón,
     20–30 s con solución alcohólica); el tiempo por movimiento es un reparto orientativo para practicar. */
  lavado: {
    agua: {
      titulo: "Agua y jabón",
      total: "40–60 s",
      cuando: "Manos visiblemente sucias, tras contacto con sangre o líquidos corporales, después de ir al baño o ante <i>C. difficile</i> (el alcohol no elimina esporas).",
      pasos: [
        { n: 0, t: "Moja las manos con agua", s: 5 },
        { n: 1, t: "Aplica suficiente jabón para cubrir toda la superficie de las manos", s: 3 },
        { n: 2, t: "Frota las palmas entre sí", s: 5 },
        { n: 3, t: "Palma derecha sobre el dorso izquierdo con los dedos entrelazados, y al revés", s: 6 },
        { n: 4, t: "Palma con palma, con los dedos entrelazados", s: 5 },
        { n: 5, t: "Dorso de los dedos contra la palma opuesta, con los dedos unidos (“en gancho”)", s: 5 },
        { n: 6, t: "Rotación del pulgar izquierdo atrapado en la palma derecha, y al revés", s: 6 },
        { n: 7, t: "Puntas de los dedos de una mano contra la palma de la otra, en rotación hacia atrás y adelante, y al revés", s: 6 },
        { n: 8, t: "Enjuaga con agua", s: 7 },
        { n: 9, t: "Seca con una toalla desechable", s: 6 },
        { n: 10, t: "Usa la toalla para cerrar la llave", s: 2 },
        { n: 11, t: "Tus manos son seguras", s: 0 },
      ],
    },
    alcohol: {
      titulo: "Solución alcohólica (gel)",
      total: "20–30 s",
      cuando: "Si las manos no están visiblemente sucias: es el método de elección en la atención del paciente y el más rápido en el ECOE.",
      pasos: [
        { n: 1, t: "Deposita en la palma una dosis suficiente para cubrir todas las superficies", s: 2 },
        { n: 2, t: "Frota las palmas entre sí", s: 3 },
        { n: 3, t: "Palma derecha sobre el dorso izquierdo con los dedos entrelazados, y al revés", s: 4 },
        { n: 4, t: "Palma con palma, con los dedos entrelazados", s: 3 },
        { n: 5, t: "Dorso de los dedos contra la palma opuesta, con los dedos unidos", s: 3 },
        { n: 6, t: "Rotación del pulgar izquierdo atrapado en la palma derecha, y al revés", s: 4 },
        { n: 7, t: "Puntas de los dedos contra la palma opuesta, en rotación, y al revés", s: 4 },
        { n: 8, t: "Una vez secas, tus manos son seguras (no te seques con toalla)", s: 2 },
      ],
    },
    notas: [
      "Retira anillos, reloj y pulseras; uñas cortas y sin esmalte.",
      "Si un movimiento dice “y al revés”, divide el tiempo entre las dos manos.",
      "No sustituyas la higiene con guantes: lávate antes de ponértelos y al quitártelos.",
      "En la estación, hazla <b>a la vista del evaluador</b> y dilo en voz alta.",
    ],
    fuente: "OMS, <i>Directrices sobre higiene de manos en la atención sanitaria</i> (2009): técnica y duración total. El tiempo por movimiento es un reparto orientativo para practicar.",
  },

  logistica: {
    queEs: "Evaluación formativa e integradora de las habilidades clínicas de la etapa básica. Se convierte en el <b>examen ordinario de integración clínico básica</b>: si se aprueba, se integra a la calificación semestral según lo pondere tu docente; si es reprobatorio, se recursa la materia. Acredita el requisito para la carga completa de 6.º semestre.",
    formato: ["Estaciones clínicas simuladas de <b>10 minutos</b>; entre una y otra pasas a la puerta contigua.", "En cada una: un <b>paciente estandarizado</b>, un <b>evaluador que observa en silencio</b> (no intervendrá si te bloqueas) y el material necesario.", "Cada sustentante pasa por las <b>estaciones 1 a 4</b> de su circuito (Rojo, Azul, Amarillo o Verde)."],
    materiales: ["Estetoscopio", "Abatelenguas", "Linterna o lámpara de exploración", "Martillo de reflejos", "Oftalmoscopio / otoscopio (si lo tienes)"],
    dia: ["<b>30 de noviembre, 8:00 am, en el CLAMPS.</b> Llega 30 minutos antes.", "Se retiran todos los dispositivos electrónicos durante toda la jornada.", "El turno se asigna ese día. Puedes llevar snacks para compartir y juegos de mesa.", "Al terminar: entrega el material usado, no comentes los casos y espera instrucciones."],
    esperan: ["<b>Verbaliza tu pensamiento clínico</b>: el evaluador califica cómo llegas al diagnóstico sindrómico.", "Describe lo que haces y por qué.", "Mantén la calma y respeta los tiempos.", "Si olvidas algo, continúa con lo siguiente; si te bloqueas, di lo que estás pensando: “Estoy considerando causas infecciosas, pero quiero confirmar con la exploración”."],
  },
};
