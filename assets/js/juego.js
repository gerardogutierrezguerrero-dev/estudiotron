/* Modo juego de una estación ECOE-MT: conversación de texto libre.
   El estudiante escribe lo que hace o pregunta; el paciente responde con el guion del caso (caso.juego).
   El evaluador no habla: los hallazgos de la exploración, los signos vitales y los resultados aparecen
   como tarjetas de datos. Arriba solo se muestra «Paso N · Fase» de ECOE.mt.secuencia.

   Exploración por región y técnica («cabeza inspección», «palpo el cuello», «ausculto tórax»):
   cada región tiene hallazgos normales por defecto (ZONAS, ESTRUCTURAS, ESPECIALES) y el caso solo
   escribe lo anormal en caso.juego.hallazgos con claves "zona.T", "s:estructura" o "e:especial".
   Las maniobras calificadas del caso (exploracion.regiones[].maniobras[]) se ligan con `jg: [claves]`.

   Comprensión del texto por palabras clave (sin IA): cada alternativa es una frase de raíces que deben
   aparecer todas. Raíces de 1–3 letras deben coincidir con la palabra completa; las más largas, con el
   inicio de una palabra, tolerando un error de dedo si tienen 6 letras o más. */
window.Juego = (() => {
  const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ¿a y b difieren en a lo más una letra (cambio, falta o sobra)?
  function lev1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  // Palabras que difieren en una letra y significan otra cosa: sin tolerancia a errores.
  const EXACTAS = new Set(["cuando", "cuanto", "cuanta", "cuantos", "donde", "desde", "siente", "sienta", "tiene", "tiempo", "duele", "dolor", "puede", "pueda", "termine", "termino", "terminar", "terminado"]);
  // Error de dedo: palabras de 6+ letras, misma inicial y largo parecido («fievre» = «fiebre»;
  // «capilar» ≠ «papila», «enfermedades» ≠ «enfermo», «punzante» ≠ «panza»).
  const coincide = (raiz, tok, estricto) => raiz.length <= 3 ? tok === raiz
    : tok.startsWith(raiz) || (!estricto && raiz.length >= 6 && tok[0] === raiz[0] && Math.abs(tok.length - raiz.length) <= 2
      && !EXACTAS.has(raiz) && !EXACTAS.has(tok) && [0, 1, -1].some(x => lev1(raiz, tok.slice(0, raiz.length + x))));

  // Artículos y posesivos: no cuentan («¿cómo es su dolor?» = «cómo es el dolor»).
  const VACIAS = new Set(["el", "la", "los", "las", "su", "sus", "un", "una", "unos", "unas", "mi", "mis", "este", "esta", "ese", "esa"]);

  // Puntaje de una alternativa en una frase (0 si falta alguna raíz) y palabras de la frase que usó.
  function cubre(alt, tokens, estricto) {
    let s = 0; const usados = new Set();
    for (const raiz of norm(alt).split(" ")) {
      if (VACIAS.has(raiz)) continue;
      const k = tokens.findIndex(t => coincide(raiz, t, estricto));
      if (k < 0) return { s: 0, usados };
      s += raiz.length; usados.add(k);
    }
    return { s, usados };
  }
  const puntos = (alt, tokens, estricto) => cubre(alt, tokens, estricto).s;
  const toks = s => norm(s).split(" ").filter(Boolean);
  const mejor = (ks, tokens, estricto) => Math.max(0, ...(ks || []).map(a => puntos(a, tokens, estricto)));
  // Mejor puntaje y todas las palabras que reconoce la intención («BH con PCR» = un solo estudio).
  const mejorCubre = (ks, tokens) => {
    const cs = (ks || []).map(a => cubre(a, tokens)).filter(c => c.s > 0);
    return { s: Math.max(0, ...cs.map(c => c.s)), usados: new Set(cs.flatMap(c => [...c.usados])) };
  };
  const contiene = (ks, texto) => mejor(ks, toks(texto)) > 0;

  const PREGUNTA = /^(tiene|tienes|ha |han |has |le |te |se |usted|siente|sintio|cuando|como|donde|que |cual|cuant|desde|hace |alguna|algun|esta |es |ya |por que|toma|fuma|vive|con quien|presenta|padece|sufre|nota|noto)/;
  const SI_NO = /^(tiene|tienes|ha |has |le |te |se le|siente|sintio|presenta|padece|sufre|nota|noto|alguna vez|algun|alguna|es |esta )/;

  /* ---------- Exploración física: hallazgos normales por defecto ---------- */
  const TEC = {
    I: { n: "Inspección", k: ["inspeccion", "inspecciono", "inspeccionar", "inspecc", "observo", "observacion", "miro", "veo", "visualizo"] },
    P: { n: "Palpación", k: ["palpacion", "palpo", "palpar", "palpa", "toco"] },
    Pe: { n: "Percusión", k: ["percusion", "percuto", "percutir", "percu"] },
    A: { n: "Auscultación", k: ["auscultacion", "ausculto", "auscultar", "auscul", "escucho", "estetoscopio"] },
    // Fases de la exploración neurológica (implican la zona «neuro»)
    M: { n: "Estado mental", k: ["estado mental", "mental", "estado de conciencia", "nivel de conciencia", "conciencia", "glasgow", "orientacion", "orientado", "estado de alerta", "memoria", "lenguaje"] },
    NC: { n: "Pares craneales", k: ["pares craneales", "nervios craneales", "pares", "craneales"] },
    Mo: { n: "Motor", k: ["fuerza", "motor", "motora", "tono muscular", "tono", "trofismo", "daniels"] },
    S: { n: "Sensibilidad", k: ["sensibilidad", "sensitiv", "dermatoma"] },
    R: { n: "Reflejos", k: ["reflejos", "reflejo", "osteotendin", "rotuliano", "aquileo", "bicipital", "tricipital", "martillo"] },
    Cb: { n: "Cerebelo", k: ["cerebelo", "cerebelosa", "coordinacion", "dismetria", "dedo nariz", "talon rodilla", "diadococinesia"] },
    Mar: { n: "Marcha", k: ["marcha", "caminar", "camine"] },
    Men: { n: "Signos meníngeos", k: ["signos meningeos", "meningeos", "irritacion meningea"] },
  };
  const NEURO = ["M", "NC", "Mo", "S", "R", "Cb", "Mar", "Men"];

  const g = (corto, k) => ({ grp: "Ganglios", corto, k, normal: "no palpables" });
  const p = (corto, k) => ({ grp: "Pulsos", corto, k, normal: "presentes, simétricos y de amplitud normal" });
  const ESTRUCTURAS = {
    gPreaur: g("preauriculares", ["preauricular"]),
    gRetro: g("retroauriculares", ["retroauricular", "postauricular", "mastoide"]),
    gOccip: g("occipitales", ["occipital"]),
    gAmig: g("amigdalinos (yugulodigástricos)", ["amigdalin", "yugulodigastric", "tonsilar"]),
    gSubmand: g("submandibulares", ["submandibular", "submaxilar"]),
    gSubment: g("submentonianos", ["submentonian", "submental"]),
    gCervAnt: g("cervicales anteriores (superficiales y profundos)", ["cervicales anteriores", "cervical anterior", "cervicales superficiales", "cervicales profundos", "cadena cervical", "cervicales"]),
    gCervPost: g("cervicales posteriores", ["cervicales posteriores", "cervical posterior"]),
    gSupra: g("supraclaviculares", ["supraclavicular"]),
    gAxil: g("axilares", ["axilar", "axila"]),
    gEpitr: g("epitrocleares", ["epitroclear"]),
    gIngu: g("inguinales", ["inguinal", "ingle"]),
    tiroides: { n: "Tiroides", k: ["tiroides", "tiroidea"], normal: "no visible; a la palpación de tamaño y consistencia normales, sin nódulos, asciende con la deglución" },
    traquea: { n: "Tráquea", k: ["traquea"], normal: "central y móvil" },
    carotida: { n: "Pulsos carotídeos", k: ["carotid"], normal: "simétricos, de amplitud normal" },
    pRadial: p("radiales", ["radial"]), pBraquial: p("braquiales", ["braquial"]), pFemoral: p("femorales", ["femoral"]),
    pPopliteo: p("poplíteos", ["popliteo"]), pPedio: p("pedios", ["pedio", "dorsal del pie"]), pTibial: p("tibiales posteriores", ["tibial posterior", "tibiales"]),
    llenado: { n: "Llenado capilar", k: ["llenado capilar", "llenado"], normal: "menor de 2 segundos" },
    edema: { n: "Edema", k: ["edema", "fovea", "godet"], normal: "sin edema; fóvea negativa" },
    higado: { n: "Hígado", k: ["higado", "hepatico", "hepatomegalia", "borde hepatico"], normal: "no palpable bajo el reborde costal" },
    bazo: { n: "Bazo", k: ["bazo", "esplen"], normal: "no palpable" },
  };
  const GANGLIOS = ["gPreaur", "gRetro", "gOccip", "gAmig", "gSubmand", "gSubment", "gCervAnt", "gCervPost", "gSupra"];
  const PULSOS = ["pRadial", "pBraquial", "pFemoral", "pPopliteo", "pPedio", "pTibial", "llenado", "edema"];

  // Zonas: técnicas con texto normal o con lista de estructuras (palpación detallada).
  const ZONAS = {
    general: { n: "Inspección general", k: ["inspeccion general", "habitus", "aspecto general", "estado general", "como se ve", "como luce", "observo al paciente", "actitud", "facies"] },
    craneo: { n: "Cráneo", k: ["craneo", "cuero cabelludo", "cabello"], I: "Normocéfalo, cabello de implantación normal, sin lesiones en el cuero cabelludo.", P: "Sin hundimientos, masas ni zonas dolorosas." },
    cara: { n: "Cara", k: ["cara", "rostro"], I: "Simétrica, sin facies característica ni lesiones.", P: "Senos paranasales no dolorosos a la presión." },
    ojos: { n: "Ojos", k: ["ojo", "ojos", "conjuntiva", "esclera", "parpado"], I: "Párpados sin edema ni ptosis; conjuntivas rosadas; escleras blancas; pupilas isocóricas y reactivas a la luz." },
    oidos: { n: "Oídos", k: ["oido", "oidos", "oreja", "pabellon", "timpano", "otoscop", "conducto auditivo"], I: "Pabellones sin lesiones; a la otoscopia, conductos limpios y membranas timpánicas nacaradas e íntegras.", P: "Sin dolor a la tracción del pabellón ni a la presión del trago." },
    nariz: { n: "Nariz", k: ["nariz", "fosas nasales", "rinoscop", "tabique"], I: "Central, mucosa rosada, sin secreción; tabique central." },
    boca: { n: "Boca y orofaringe", k: ["boca", "orofaringe", "faringe", "garganta", "amigdala", "lengua", "dientes", "labios", "paladar", "mucosa oral", "abatelengua"], I: "Mucosa oral hidratada, lengua central, dentadura en buen estado; faringe sin hiperemia; amígdalas sin exudado; úvula central." },
    cuello: { n: "Cuello", k: ["cuello"], I: "Cilíndrico y simétrico, sin masas visibles ni ingurgitación yugular; tráquea central.", P: [...GANGLIOS, "tiroides", "traquea", "carotida"], A: "Carótidas y tiroides sin soplos." },
    torax: { n: "Tórax y pulmones", k: ["torax", "pulmon", "pulmones", "campos pulmonares", "hemitorax", "respiratorio", "pecho", "espalda"], I: "Simétrico, movimientos respiratorios simétricos, sin tiraje ni uso de músculos accesorios.", P: "Amplexión y amplexación simétricas; vibraciones vocales normales y simétricas.", Pe: "Claro pulmonar en ambos hemitórax.", A: "Murmullo vesicular presente y simétrico, sin ruidos agregados; transmisión de la voz normal." },
    corazon: { n: "Corazón", k: ["corazon", "precordio", "precordial", "cardiaco", "cardiaca", "focos", "ruidos cardiacos"], I: "Precordio sin abombamientos ni latidos visibles.", P: "Choque de punta en el 5.º espacio intercostal izquierdo, línea medioclavicular; sin frémitos.", A: "Ruidos cardiacos rítmicos, de buena intensidad, sin soplos ni ruidos agregados." },
    mamas: { n: "Mamas y axilas", k: ["mama", "mamas", "senos", "pezon"], I: "Simétricas, sin retracciones ni cambios de la piel; pezones sin secreción.", P: ["gAxil", "gSupra"], Ptxt: "Sin masas en los cuatro cuadrantes ni en la cola axilar." },
    abdomen: { n: "Abdomen", k: ["abdomen", "abdominal", "panza", "barriga", "vientre"], orden: ["I", "A", "Pe", "P"], I: "Plano, simétrico, sin cicatrices, red venosa ni hernias.", A: "Ruidos peristálticos presentes, normales en frecuencia y tono.", Pe: "Timpanismo generalizado; matidez hepática conservada; espacio de Traube libre.", P: ["higado", "bazo"], Ptxt: "Blando, depresible, no doloroso, sin masas." },
    genitales: { n: "Genitales", k: ["genital", "genitales", "pene", "testicul", "escroto", "vulva", "vagina"], I: "Sin lesiones ni secreciones.", P: "Sin masas ni dolor." },
    extremidades: { n: "Extremidades", k: ["extremidad", "extremidades", "brazo", "brazos", "pierna", "piernas", "mano", "manos", "pie", "pies", "miembros"], I: "Íntegras y simétricas, sin deformidades, edema ni lesiones.", P: PULSOS },
    piel: { n: "Piel y mucosas", k: ["piel", "tegumento", "tegumentos", "mucosas", "lesiones de la piel", "lesiones", "mancha", "manchas", "petequia", "petequias"], I: "Coloración normal, hidratada, sin lesiones.", P: "Temperatura y turgencia normales." },
    columna: { n: "Columna", k: ["columna", "vertebra", "lumbar"], I: "Sin deformidades ni escoliosis.", P: "Sin dolor a la palpación de apófisis espinosas ni de paravertebrales.", Pe: "Sin dolor a la percusión de apófisis espinosas." },
    ganglios: { n: "Ganglios linfáticos", k: ["ganglio", "ganglios", "linfatic", "adenopatia", "adenomegalia"], P: [...GANGLIOS, "gAxil", "gEpitr", "gIngu"] },
    neuro: { n: "Exploración neurológica", k: ["neurolog", "neuro", "sistema nervioso"], orden: NEURO,
      M: "Alerta, orientado en persona, lugar y tiempo; Glasgow 15; lenguaje y memoria conservados.",
      NC: "Pares craneales I a XII sin alteraciones.",
      Mo: "Tono y trofismo normales; fuerza 5/5 en las cuatro extremidades.",
      S: "Sensibilidad superficial y profunda conservada.",
      R: "Reflejos osteotendinosos ++ simétricos; respuesta plantar flexora bilateral.",
      Cb: "Dedo-nariz y talón-rodilla sin dismetría; diadococinesia normal.",
      Mar: "Marcha normal; Romberg negativo.",
      Men: ["rigidez", "kernig", "brudzinski"] },
  };
  // «Cabeza» = cabeza y cuello completos, por secciones.
  const COMPUESTAS = { cabeza: { n: "Cabeza y cuello", k: ["cabeza", "cabeza y cuello"], zonas: ["craneo", "cara", "ojos", "oidos", "nariz", "boca", "cuello"] } };

  // Maniobras especiales: normal por defecto, el caso escribe las positivas ("e:id").
  const ESPECIALES = {
    rigidez: { n: "Rigidez de nuca", z: "neuro", f: "Men", k: ["rigidez de nuca", "rigidez nucal", "nuca", "flexion del cuello", "flexiono el cuello", "flexion pasiva"], normal: "Sin rigidez: la flexión pasiva del cuello es libre." },
    kernig: { n: "Signo de Kernig", z: "neuro", f: "Men", k: ["kernig", "kerning", "kernick"], normal: "Negativo." },
    brudzinski: { n: "Signo de Brudzinski", z: "neuro", f: "Men", k: ["brud"], normal: "Negativo." },
    babinski: { n: "Babinski", z: "neuro", f: "R", k: ["babinski", "plantar"], normal: "Respuesta plantar flexora bilateral." },
    pupilas: { n: "Pupilas", z: "ojos", f: "I", sec: "neuro", k: ["pupila", "pupilas", "fotomotor", "consensual"], normal: "Isocóricas, redondas, reactivas a la luz y a la acomodación." },
    fondo: { n: "Fondo de ojo", z: "ojos", f: "I", sec: "neuro", k: ["fondo de ojo", "oftalmoscop", "papiledema", "papila"], normal: "Papila de bordes nítidos, sin papiledema ni hemorragias." },
    vitropresion: { n: "Vitropresión", z: "piel", f: "P", k: ["vitropres", "diascop", "presiono las manchas", "presiono las lesiones", "presiono las petequias", "aprieto las manchas", "vidrio", "si desaparecen", "blanquean", "palidecen"], normal: "No hay lesiones que valorar." },
    romberg: { n: "Romberg", z: "neuro", f: "Mar", k: ["romberg"], normal: "Negativo." },
    murphy: { n: "Signo de Murphy", z: "abdomen", f: "P", k: ["murphy"], normal: "Negativo." },
    mcburney: { n: "Punto de McBurney", z: "abdomen", f: "P", k: ["mcburney", "mc burney"], normal: "No doloroso." },
    blumberg: { n: "Rebote (Blumberg)", z: "abdomen", f: "P", k: ["blumberg", "rebote", "descompresion"], normal: "Negativo." },
    rovsing: { n: "Signo de Rovsing", z: "abdomen", f: "P", k: ["rovsing"], normal: "Negativo." },
    psoas: { n: "Signo del psoas", z: "abdomen", f: "P", k: ["psoas"], normal: "Negativo." },
    obturador: { n: "Signo del obturador", z: "abdomen", f: "P", k: ["obturador"], normal: "Negativo." },
    ascitis: { n: "Matidez cambiante y onda líquida", z: "abdomen", f: "Pe", k: ["matidez cambiante", "onda liquida", "ascitis", "signo de la ola"], normal: "Negativas: sin ascitis." },
    giordano: { n: "Puñopercusión lumbar (Giordano)", z: "columna", f: "Pe", k: ["giordano", "punopercusion", "puno percusion"], normal: "Negativa bilateral." },
    lasegue: { n: "Lasègue", z: "columna", f: "P", k: ["lasegue", "lasege", "elevacion de la pierna"], normal: "Negativo bilateral." },
    phalen: { n: "Phalen", z: "extremidades", f: "P", k: ["phalen"], normal: "Negativo." },
    tinel: { n: "Tinel", z: "extremidades", f: "P", k: ["tinel"], normal: "Negativo." },
    asterixis: { n: "Asterixis", z: "neuro", f: "Mo", k: ["asterixis", "flapping"], normal: "Ausente." },
    reflujoHY: { n: "Reflujo hepatoyugular", z: "cuello", f: "I", k: ["reflujo hepatoyugular", "hepatoyugular"], normal: "Negativo." },
    homans: { n: "Signo de Homans", z: "extremidades", f: "P", k: ["homans"], normal: "Negativo." },
  };

  // Secciones de la exploración: al cambiar de una a otra, el juego pregunta si terminaste la anterior.
  const SECCION = { craneo: "cabeza", cara: "cabeza", ojos: "cabeza", oidos: "cabeza", nariz: "cabeza", boca: "cabeza", cuello: "cabeza",
    torax: "torax", corazon: "torax", mamas: "mamas", abdomen: "abdomen", genitales: "genitales", extremidades: "extremidades",
    piel: "piel", columna: "columna", ganglios: "ganglios", neuro: "neuro" };
  const SEC_N = { cabeza: "cabeza y cuello", torax: "tórax", mamas: "mamas y axilas", abdomen: "abdomen", genitales: "genitales",
    extremidades: "extremidades", piel: "piel", columna: "columna", ganglios: "ganglios linfáticos", neuro: "la exploración neurológica" };
  const SI = /^(si|claro|ya|correcto|asi es|afirmativo|ok|va|listo|termine|adelante)\b/;

  const VERBO_EXP = ["exploro", "explorar", "exploracion", "reviso", "revisar", "examino", "valoro", "busco", "evaluo", "hago", "realizo", "checo", "verifico", "procedo", "vamos con"];
  const FUTURO = ["voy a", "vamos a", "puedo", "me permite", "permiso", "de acuerdo", "le parece"];

  // Estudios frecuentes: si el caso no trae su resultado, se registra la solicitud.
  const ESTUDIOS_COMUNES = [
    { n: "Biometría hemática", k: ["biometria", "bh", "hemograma"] },
    { n: "Química sanguínea y electrolitos", k: ["quimica sanguinea", "quimica", "qs", "electrolitos", "sodio", "potasio", "creatinina", "urea"] },
    { n: "Glucosa", k: ["glucosa", "glucemia", "dextrostix", "destrostix", "glucometria"] },
    { n: "Examen general de orina", k: ["examen general de orina", "ego", "urianalisis"] },
    { n: "Gasometría", k: ["gasometria"] },
    { n: "Tiempos de coagulación", k: ["tiempos de coagulacion", "tp", "ttp", "ttpa", "inr"] },
    { n: "Pruebas de función hepática", k: ["funcion hepatica", "pfh", "transaminasas", "bilirrubinas"] },
    { n: "Reactantes de fase aguda", k: ["pcr", "proteina c reactiva", "procalcitonina", "vsg"] },
    { n: "Radiografía", k: ["radiografia", "rx", "placa"] },
    { n: "Ultrasonido", k: ["ultrasonido", "usg", "ecografia"] },
    { n: "Electrocardiograma", k: ["electrocardiograma", "ecg"] },
    { n: "Tomografía", k: ["tomografia", "tac", "tc"] },
    { n: "Resonancia magnética", k: ["resonancia", "rm", "irm"] },
    { n: "Cultivos", k: ["cultivo", "cultivos", "hemocultivo", "urocultivo"] },
    { n: "Lactato", k: ["lactato"] },
    { n: "Prueba de embarazo", k: ["prueba de embarazo", "hcg"] },
  ];
  const PIDE = ["necesito", "solicito", "solicitaria", "pido", "pediria", "requiero", "mando", "mandaria", "ordeno"];

  /* ---------- Acciones generales, iguales en todos los casos ---------- */
  const GENERALES = [
    { id: "lavado", k: ["lava", "lavo", "higiene de mano", "higiene mano", "gel", "desinfect mano", "sanitiz", "me limpio las manos"] },
    { id: "saludo", k: ["hola", "buenos dias", "buenas tardes", "buenas noches", "buen dia"] },
    { id: "presentar", k: ["me presento", "soy", "me llamo", "mi nombre", "estudiante de medicina", "estudiante"] },
    { id: "identificar", k: ["como se llama", "su nombre", "nombre completo", "cual es su nombre", "que edad", "cuantos anos", "su edad", "fecha de nacimiento", "confirmo su nombre", "me confirma", "me dice su nombre"] },
    { id: "permiso", k: ["permiso", "consentimiento", "esta de acuerdo", "de acuerdo", "me permite", "puedo revisar", "puedo explor", "le voy a hacer unas preguntas", "voy a hacer unas preguntas", "le voy a revisar", "lo voy a revisar", "la voy a revisar", "voy a explorar", "le voy a explorar", "lo voy a explorar", "le explico lo que", "le parece bien"] },
    { id: "preparar", k: ["privacidad", "cubr", "sabana", "bata", "descubr", "acuest", "recuest", "posicion", "si le duele", "avise si", "si siente dolor", "si le molesta", "me dice si"] },
    { id: "abierta", k: ["que le pasa", "que lo trae", "que la trae", "que le trae", "en que le puedo ayudar", "en que puedo ayudar", "cuenteme", "platiqueme", "motivo de consulta", "por que viene", "como se siente", "que siente", "que le sucede", "que le paso", "que le ocurre", "que le ocurrio", "que se le ofrece", "a que viene"] },
    { id: "algoMas", k: ["algo que acompane", "lo acompana", "acompana", "aparte de", "ademas de", "algo mas", "alguna otra cosa", "otra cosa", "otro sintoma", "otros sintomas", "otra molestia", "otras molestias", "que mas", "algo adicional", "quiere agregar", "algo que quiera agregar", "le pasa algo mas", "siente algo mas"] },
    { id: "signos", k: ["signos vitales", "los signos", "tomo signos", "mido signos", "tomo la presion", "mido la presion", "presion arterial", "tension arterial", "frecuencia cardiaca", "frecuencia respiratoria", "saturacion", "oximetr", "tomo la temperatura", "mido la temperatura", "somatometria"] },
    { id: "estudios", k: ["estudios", "laboratorio", "laboratorios", "solicito", "pido", "pediria", "solicitaria", "auxiliares", "paraclinicos"] },
    { id: "dudas", k: ["duda", "dudas", "alguna pregunta", "tiene preguntas", "quiere preguntar", "algo que quiera preguntar", "le quedo claro"] },
    { id: "gracias", k: ["gracias"] },
    { id: "fin", k: ["termino la estacion", "termino la consulta", "termine", "ya termine", "he terminado", "terminado", "doy por terminada", "fin de la estacion", "eso es todo", "es todo", "seria todo", "he concluido", "concluyo la estacion", "finalizo", "me retiro", "terminar la estacion"] },
  ];

  // Paso (1–14 de ECOE.mt.secuencia) que corresponde a cada acción.
  const PASO = { saludo: 3, presentar: 3, identificar: 3, abierta: 4, algoMas: 4, sem: 4, alarma: 5, riesgo: 6, signos: 7,
    preparar: 8, exploracion: 9, estudios: 12, dudas: 13 };
  const ETIQUETA = { lavado: "higiene de manos", presentar: "presentación", identificar: "identificación", permiso: "consentimiento", preparar: "preparación" };

  function mount(el, caso) {
    const J = caso.juego, mt = ECOE.mt, H = J.hallazgos || {};
    const regiones = caso.exploracion.regiones;
    const st = {
      paso: 1, log: [], yo: [],           // yo: [{texto, i}] mensajes del estudiante con su índice en el log
      hechos: [],                          // acciones generales con índice: {id, i}
      preguntado: new Set(), hecho: new Set(), ordenLog: [], explorado: new Set(),
      estudios: new Set(), resultadosDesde: null, signosDesde: null,
      primeraManiobra: null, ultimaManiobra: null, t0: Date.now(), fin: false,
      seccion: null, pendiente: null,      // sección de exploración actual y cambio por confirmar
    };
    const i = () => st.log.length;

    // Banco de intenciones para hablar con el paciente: generales + preguntas del caso + estudios.
    const banco = [
      ...GENERALES.map(x => ({ tipo: "general", id: x.id, k: x.k })),
      ...J.preguntas.map((p, n) => ({ tipo: "pregunta", n, k: p.k, p })),
      ...(J.estudios || []).map((k, n) => ({ tipo: "estudio", n, k })),
      ...(J.extra || []).map((e, n) => ({ tipo: "extra", n, k: e.k, e })),
      ...ESTUDIOS_COMUNES.map((e, n) => ({ tipo: "comun", n, k: e.k, e })),
    ];
    const ES_ESTUDIO = b => ["estudio", "extra", "comun"].includes(b.tipo);

    function entender(frase) {
      const tokens = toks(frase);
      if (!tokens.length) return [];
      const pregunta = /\?/.test(frase) || PREGUNTA.test(norm(frase) + " ");
      const cand = banco.map(b => {
        const c = mejorCubre(b.k, tokens);
        let s = c.s;
        if (s && b.tipo === "pregunta" && pregunta) s *= 1.5;
        if (s && b.tipo === "comun") s *= 0.9; // el estudio del caso gana al genérico
        return { b, s, usados: c.usados };
      }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
      if (!cand.length) return [];
      // Agrega respuestas que usen palabras que las anteriores no usaron («¿desde cuándo y dónde le duele?»).
      const elegir = (lista, max) => {
        const out = [], usadas = new Set();
        for (const x of lista) {
          if (out.length >= max) break;
          if (out.length && ![...x.usados].some(k => !usadas.has(k))) continue;
          out.push(x.b); x.usados.forEach(k => usadas.add(k));
        }
        return out;
      };
      // «¿Algo que lo acompañe aparte de la fiebre?» pide lo demás, no la fiebre.
      const mas = cand.find(x => x.b.id === "algoMas");
      if (mas && /\b(aparte|ademas|acompan|algo mas|otra cosa|otro sintoma|otros sintomas)/.test(norm(frase))) return [mas.b];
      // Familia («¿su mamá tiene alguna enfermedad?»): contesta los antecedentes familiares, no los personales.
      const fam = cand.find(x => x.b.tipo === "pregunta" && x.b.p.fam);
      if (fam && /\b(familia|familiar|familiares|papa|papas|mama|padre|padres|madre|hermano|hermanos|hermana|abuel|tio|tia)\b/.test(norm(frase))) return [fam.b];
      const top = cand[0].b;
      // Varias acciones generales en una misma frase («me lavo las manos, soy Gerardo, estudiante…»),
      // en orden fijo; la higiene de manos manda («me lavo las manos al terminar» no termina la estación).
      const MULTI = ["lavado", "saludo", "presentar", "identificar", "permiso", "preparar", "signos", "dudas", "fin"];
      const gens = GENERALES.filter(x => MULTI.includes(x.id)).map(x => cand.find(c => c.b.id === x.id)).filter(Boolean).map(c => c.b);
      if (gens.length && (top.tipo === "general" || gens[0].id === "lavado"))
        return gens.some(x => x.id === "lavado") ? gens.filter(x => x.id !== "fin" || !/al termin|antes de termin/.test(norm(frase))) : gens;
      // Estudios: todos los que se pidan en la frase, sin repetir palabras («punción lumbar, TC de cráneo y BH»).
      // Los estudios del caso (con resultado) van antes que los genéricos.
      const est = cand.filter(x => ES_ESTUDIO(x.b)).sort((a, b) => (a.b.tipo === "comun") - (b.b.tipo === "comun") || b.s - a.s);
      if (est.length && (ES_ESTUDIO(top) || top.id === "estudios" || contiene(PIDE, frase))) return elegir(est, 8);
      if (top.tipo === "pregunta") return elegir(cand.filter(x => x.b.tipo === "pregunta" && (x.b === top || x.s >= 6)), 3);
      return [top];
    }

    /* ---------- conversación ---------- */
    const quien = { sistema: "", escena: "Escenario", pac: J.paciente || "Paciente", acomp: J.acompanante || "Acompañante", yo: "Tú", dato: "", ayuda: "" };
    function decir(rol, html, etiqueta) { st.log.push({ rol, html, etiqueta }); }
    function avanzar(p) { if (p) st.paso = p; }
    function etiquetar(t) { const m = [...st.log].reverse().find(x => x.rol === "yo"); if (m) (m.tags = m.tags || []).push(t); }

    /* ---------- exploración ---------- */
    const lineas = ids => {
      // Une estructuras consecutivas del mismo grupo con el mismo hallazgo: «Ganglios a, b y c: no palpables».
      const out = [];
      ids.forEach(id => {
        const e = ESTRUCTURAS[id], txt = H["s:" + id] || e.normal, prev = out[out.length - 1];
        if (e.grp && prev && prev.grp === e.grp && prev.txt === txt) prev.cortos.push(e.corto);
        else out.push({ grp: e.grp, cortos: e.grp ? [e.corto] : [], n: e.n, txt });
      });
      const y = a => a.length > 1 ? a.slice(0, -1).join(", ") + " y " + a[a.length - 1] : a[0];
      return out.map(o => `<li><b>${o.grp ? `${o.grp} ${y(o.cortos)}` : o.n}:</b> ${o.txt}</li>`).join("");
    };
    function textoZona(z, t) {
      const Z = ZONAS[z], v = Z[t];
      if (t === "Men") return null; // se resuelve con especiales
      if (Array.isArray(v)) {
        const extra = H[z + "." + t] || Z.Ptxt;
        return `${extra ? `<p>${extra}</p>` : ""}<ul>${lineas(v)}</ul>`;
      }
      return H[z + "." + t] || v || null;
    }

    // Registra claves exploradas y marca las maniobras calificadas del caso (vigila el orden por región).
    function registrar(claves) {
      if (st.primeraManiobra === null) st.primeraManiobra = i();
      st.ultimaManiobra = i(); avanzar(9);
      claves.forEach(cl => {
        st.explorado.add(cl);
        regiones.forEach(r => r.maniobras.forEach((m, j) => {
          const key = r.id + "|" + j;
          if (st.hecho.has(key) || !(m.jg || []).includes(cl)) return;
          const orden = r.orden || Caso.ORDEN_IPPA, pos = orden.indexOf(m.fase);
          const saltada = r.maniobras.some((o, x) => !st.hecho.has(r.id + "|" + x) && o.rel && orden.indexOf(o.fase) > -1 && orden.indexOf(o.fase) < pos);
          if (pos > -1 && saltada)
            st.ordenLog.push(`En <b>${r.nombre}</b> hiciste «${m.n}» (${C.FASES[m.fase].toLowerCase()}) antes de completar las fases previas. Orden: ${orden.map(f => C.FASES[f]).join(" → ")}.`);
          st.hecho.add(key);
        }));
      });
    }

    function tarjeta(titulo, cuerpo) { decir("dato", cuerpo, titulo); }

    function hacerEspecial(id) {
      const e = ESPECIALES[id];
      registrar(["e:" + id, e.z + "." + e.f]);
      tarjeta(e.n, H["e:" + id] || e.normal);
    }
    function hacerZona(z, tecs) {
      const Z = ZONAS[z];
      if (z === "general") { registrar(["general"]); return tarjeta("Inspección general", caso.inspeccionGeneral); }
      const orden = Z.orden || ["I", "P", "Pe", "A"];
      const lista = (tecs.length ? tecs : orden.filter(t => t !== "Men" && Z[t])).filter(t => Z[t]);
      if (!lista.length) return decir("ayuda", `En ${Z.n.toLowerCase()} esa técnica no aplica. Prueba con: ${orden.filter(t => Z[t]).map(t => TEC[t].n.toLowerCase()).join(", ")}.`);
      lista.forEach(t => {
        if (t === "Men") return Z.Men.forEach(hacerEspecial);
        registrar([z + "." + t]);
        tarjeta(`${Z.n} · ${TEC[t].n}`, textoZona(z, t));
      });
    }
    function hacerEstructuras(ids) {
      const zona = Object.keys(ZONAS).find(z => Array.isArray(ZONAS[z].P) && ids.every(x => ZONAS[z].P.includes(x))) || "ganglios";
      registrar([zona + ".P", ...ids.map(x => "s:" + x)]);
      tarjeta("Palpación", `<ul>${lineas(ids)}</ul>`);
    }

    // ¿La frase es una maniobra de exploración? Si sí, responde y devuelve true.
    function explorar(frase, msgPregunta = false, confirmado = false) {
      const t = toks(frase), n = norm(frase);
      if (!t.length) return false;
      const pregunta = msgPregunta || /\?/.test(frase) || PREGUNTA.test(n + " ");
      // «Necesito punción lumbar, TC de cráneo…» pide estudios, no explora el cráneo.
      if (contiene(PIDE, frase) || banco.some(b => ES_ESTUDIO(b) && b.tipo !== "comun" && mejor(b.k, t, true) >= 4)) return false;
      const futuro = contiene(FUTURO, frase);
      const tecs = Object.keys(TEC).filter(x => mejor(TEC[x].k, t) > 0);
      const esps = Object.keys(ESPECIALES).map(x => ({ x, s: mejor(ESPECIALES[x].k, t, true) })).filter(o => o.s > 0);
      const zonas = Object.keys(ZONAS).map(z => ({ z, s: mejor(ZONAS[z].k, t, true) })).filter(o => o.s > 0);
      const comp = Object.keys(COMPUESTAS).filter(c => mejor(COMPUESTAS[c].k, t, true) > 0);
      const ests = Object.keys(ESTRUCTURAS).filter(x => mejor(ESTRUCTURAS[x].k, t, true) > 0);
      const verbo = contiene(VERBO_EXP, frase);
      const corto = t.length <= 4;
      const hay = tecs.length || esps.length || zonas.length || comp.length || ests.length;
      const tIPPA = tecs.filter(x => !NEURO.includes(x)), tNeuro = tecs.filter(x => NEURO.includes(x));
      if (!hay) return false;
      // «Me lavo las manos» es higiene, no exploración de las manos.
      if (contiene(GENERALES[0].k, frase)) return false;
      // «Le voy a revisar el abdomen» pide permiso; «voy a palpar el abdomen» sí es la maniobra.
      if (futuro && !tIPPA.length) return false;
      // Las preguntas al paciente («¿le duele la nuca?», «¿ha perdido la conciencia?») no son maniobras,
      // salvo que nombren una técnica (inspección, palpación, percusión, auscultación).
      if (pregunta && !tIPPA.length) return false;
      // «Dolor de cabeza» o «le duele el pecho» describen síntomas, no maniobras.
      if (!tecs.length && !verbo && contiene(["dolor", "duele", "molest", "siente", "tiene"], frase)) return false;
      if (!(tecs.length || verbo || corto || esps.length)) return false;

      // 1) Maniobras especiales (Kernig, Murphy, fondo de ojo…)
      const espFuertes = esps.filter(o => o.s >= 4).map(o => o.x);
      // 2) Fases neurológicas sueltas («fuerza», «reflejos») implican la zona neuro.
      // 3) Estructuras específicas («ganglios submentonianos», «tiroides», «pulso radial»)
      const estSolo = ests.filter(x => !(x === "gCervAnt" && ests.includes("gCervPost") && !n.includes("anterior")));
      const zEst = Object.keys(ZONAS).find(z => Array.isArray(ZONAS[z].P) && estSolo.length && estSolo.every(x => ZONAS[z].P.includes(x))) || "ganglios";
      const zTop = zonas.length ? zonas.slice().sort((a, b) => b.s - a.s)[0].z : null;
      const e0 = espFuertes.length && !tNeuro.includes("Men") ? ESPECIALES[espFuertes[0]] : null;
      const hacia = e0 ? (e0.sec || SECCION[e0.z]) : tNeuro.length ? "neuro" : estSolo.length ? SECCION[zEst]
        : comp.length ? "cabeza" : zTop ? SECCION[zTop] || null : null;

      // Antes de cambiar de apartado, confirma (el evaluador no habla: es una pregunta del juego).
      if (!confirmado && hacia) {
        let msg = null;
        if (st.primeraManiobra === null && st.paso !== 7 && st.paso !== 8)
          msg = `¿Terminaste el interrogatorio? Vas a pasar a la exploración física (${SEC_N[hacia]}).`;
        else if (st.seccion && hacia !== st.seccion && st.paso <= 9)
          msg = `¿Terminaste ${st.seccion === "neuro" ? "" : "la exploración de "}${SEC_N[st.seccion]}? Vas a pasar a ${hacia === "neuro" ? "" : "la exploración de "}${SEC_N[hacia]}.`;
        if (msg) { pedirConfirmacion(msg, frase, msgPregunta); return true; }
      }
      avanzar(9);
      if (hacia) st.seccion = hacia;
      let algo = false;
      if (espFuertes.length && !(tNeuro.includes("Men"))) { espFuertes.forEach(hacerEspecial); algo = true; }
      if (tNeuro.length) { hacerZona("neuro", tNeuro); algo = true; }
      if (estSolo.length && !algo) { hacerEstructuras(estSolo); return true; }
      if (algo) return true;
      // 4) Región (+ técnica). «Cabeza» = cabeza y cuello por secciones.
      if (comp.length) {
        const C2 = COMPUESTAS[comp[0]];
        const lista = tIPPA.length ? tIPPA : ["I", "P"];
        lista.forEach(tc => {
          const partes = C2.zonas.filter(z => ZONAS[z][tc]);
          if (!partes.length) return;
          registrar(partes.map(z => z + "." + tc));
          tarjeta(`${C2.n} · ${TEC[tc].n}`, `<ul>${partes.map(z => `<li><b>${ZONAS[z].n}:</b> ${Array.isArray(ZONAS[z][tc]) ? `${H[z + "." + tc] || ZONAS[z].Ptxt || ""}<ul>${lineas(ZONAS[z][tc])}</ul>` : textoZona(z, tc)}</li>`).join("")}</ul>`);
        });
        return true;
      }
      if (zTop) { hacerZona(zTop, tIPPA); return true; }
      // 5) Solo técnica, sin región
      if (tIPPA.length === 1 && tIPPA[0] === "I") { hacerZona("general", []); return true; }
      decir("ayuda", "Indica la región: por ejemplo «cuello palpación», «inspección de tórax» o «ausculto corazón».");
      return true;
    }

    function pedirConfirmacion(msg, frase, msgPregunta) {
      if (st.pendiente) st.log[st.pendiente.i].resuelto = "—";
      st.pendiente = { frase, msgPregunta, i: i() };
      decir("sistema", msg);
    }
    function resolver(si) {
      const pend = st.pendiente; if (!pend) return;
      st.pendiente = null;
      st.log[pend.i].resuelto = si ? "Sí" : "No";
      if (si) explorar(pend.frase, pend.msgPregunta, true);
    }

    /* ---------- respuestas ---------- */
    function responder(b, frase) {
      if (b.tipo === "pregunta") {
        st.preguntado.add(b.n); avanzar(PASO[b.p.cat] || 4);
        decir(b.p.quien === "acomp" ? "acomp" : "pac", b.p.a);
        return;
      }
      if (b.tipo === "extra" || b.tipo === "comun") {
        avanzar(12);
        if (b.tipo === "extra") { if (st.resultadosDesde === null) st.resultadosDesde = i(); tarjeta(b.e.n, b.e.resultado); }
        else tarjeta(b.e.n, "Solicitado. En esta estación no hay resultado para este estudio.");
        return;
      }
      if (b.tipo === "estudio") {
        const e = caso.estudios[b.n]; st.estudios.add(b.n); avanzar(12);
        if (e.ok && e.resultado) { if (st.resultadosDesde === null) st.resultadosDesde = i(); tarjeta(e.t, e.resultado); }
        else tarjeta(e.t, "Sin resultado disponible en esta estación.");
        return;
      }
      // Acciones generales
      st.hechos.push({ id: b.id, i: i() });
      if (ETIQUETA[b.id]) etiquetar(ETIQUETA[b.id]);
      switch (b.id) {
        case "lavado": avanzar(st.primeraManiobra === null ? 2 : 14); break;
        case "saludo": avanzar(3); decir("pac", J.saludo || "Hola…"); break;
        case "presentar": avanzar(3); decir("pac", "Mucho gusto."); break;
        case "identificar": avanzar(3); decir("pac", J.identidad); break;
        case "permiso": avanzar(st.primeraManiobra === null && st.preguntado.size ? 8 : st.paso < 3 ? 3 : st.paso); decir("pac", "Sí, está bien."); break;
        case "preparar": avanzar(8); decir("pac", J.preparar || "Sí, doctor."); break;
        case "abierta": avanzar(4); decir("pac", J.abierta || caso.paciente.motivo); break;
        case "algoMas": {
          avanzar(st.paso < 4 ? 4 : st.paso);
          // Lo que el paciente contaría por su cuenta (caso.juego.espontaneo: [{ q, a }]); lo demás hay que preguntarlo.
          const sig = (J.espontaneo || []).map(e => ({ e, n: J.preguntas.findIndex(p => p.q === e.q) })).find(o => o.n > -1 && !st.preguntado.has(o.n));
          if (sig) { st.preguntado.add(sig.n); decir("pac", sig.e.a); }
          else decir("pac", J.nadaMas || "No, creo que es todo, doctor.");
          break;
        }
        case "signos":
          avanzar(7); if (st.signosDesde === null) st.signosDesde = i();
          tarjeta("Signos vitales", `<div class="jg-signos">${caso.signos.map(s => `<span class="chip">${s.l}: <b>${s.v}</b></span>`).join(" ")}</div>`); break;
        case "estudios": avanzar(12); decir("ayuda", "Indica qué estudios solicitas: por ejemplo «solicito biometría hemática y química sanguínea»."); break;
        case "dudas": avanzar(13); decir("pac", J.dudas || "No, doctor… gracias."); break;
        case "gracias": decir("pac", "Gracias a usted."); break;
        case "fin":
          // «Terminé de explorar» no termina la estación.
          if (!/explor|interrog|pregunt|revis/.test(norm(frase))) terminar();
          break;
      }
    }

    const ACCION = /^(me lavo|solicito|pido|pediria|solicitaria|busco|exploro|reviso|hago|tomo|mido|evaluo|inspecciono|observo|ausculto|palpo|percuto|apago|le pido|le explico que lo voy|procedo)\b/;
    const AFIRMA = ["mi diagnostico", "diagnostico", "considero", "pienso", "sospecho", "probable", "se explica", "correlacion", "interpret", "diferencial", "lo que tiene", "usted tiene", "concluyo"];
    function esDeclaracion(texto) {
      if (/\?/.test(texto) || ACCION.test(norm(texto))) return false;
      const grupos = Object.values(J.criterios).flatMap(c => c.grupos).filter(x => contiene(x.k, texto)).length;
      return grupos >= 2 || (grupos >= 1 && contiene(AFIRMA, texto));
    }

    // Razonamiento, diagnóstico o explicación al paciente: el evaluador no contesta.
    function declaracion(frase) {
      const cr = J.criterios;
      const toca = it => cr[it] && cr[it].grupos.some(x => contiene(x.k, frase));
      if (toca("D4")) { avanzar(13); decir("pac", J.cierreResp || "Está bien, doctor."); }
      else if (toca("C5") || toca("C4")) avanzar(12);
      else if (["C1", "C2", "C3"].some(toca)) avanzar(11);
      else if (["B1", "B2", "B3", "B4"].some(toca)) avanzar(10);
    }

    function enviar(texto) {
      texto = (texto || "").trim();
      if (!texto || st.fin) return;
      st.yo.push({ texto, i: i() });
      decir("yo", esc(texto));
      // Respuesta a «¿Terminaste…?»: «sí» cambia de apartado, «no» se queda; cualquier otra cosa lo cancela.
      if (st.pendiente) {
        const nt = norm(texto);
        if (SI.test(nt)) { resolver(true); render(); return; }
        if (/^no\b/.test(nt)) { resolver(false); render(); return; }
        resolver(false);
      }
      // El mensaje completo es una declaración aunque mencione «rigidez» o «antibiótico».
      if (esDeclaracion(texto)) { declaracion(texto); render(); return; }
      // Se parte en oraciones (no en comas: «¿qué tipo de dolor es: punzante, opresivo…?» es una sola pregunta).
      const frases = texto.split(/[?¿.;!¡]+|\by ademas\b/i).map(s => s.trim()).filter(Boolean);
      const msgPregunta = /\?/.test(texto);
      const vistos = new Set();
      for (const f of frases) {
        if (explorar(f, msgPregunta)) continue;
        const bs = entender(f);
        for (const b of bs) {
          const clave = b.tipo === "comun" ? "comun" + b.e.n : b.tipo + (b.n ?? b.id ?? "");
          if (vistos.has(clave)) continue;
          vistos.add(clave); responder(b, f);
          if (st.fin) return;
        }
        if (!bs.length) {
          const nf = norm(f) + " ";
          const esPregunta = /\?/.test(texto) || PREGUNTA.test(nf);
          // Un paciente real contesta «no» a lo que no tiene; solo pide aclarar si no es una pregunta de sí/no.
          if (esPregunta) decir("pac", SI_NO.test(nf) ? (J.no || "No, eso no.") : "No sé, doctor… ¿me lo puede preguntar de otra forma?");
          else declaracion(f);
        }
      }
      render();
    }

    /* ---------- calificación ---------- */
    function cumple(it) {
      const c = J.criterios[it];
      if (!c) return { ok: false, faltan: [] };
      let msgs = st.yo;
      if (it === "A2") msgs = st.signosDesde === null ? [] : msgs.filter(m => m.i > st.signosDesde);
      if (it === "C5") msgs = st.resultadosDesde === null ? [] : msgs.filter(m => m.i > st.resultadosDesde);
      if (c.mismoMensaje) {
        const ok = msgs.some(m => c.grupos.filter(x => contiene(x.k, m.texto)).length >= c.min);
        return { ok, faltan: ok ? [] : c.grupos.map(x => x.t) };
      }
      const hechos = c.grupos.filter(x => msgs.some(m => contiene(x.k, m.texto)));
      return { ok: hechos.length >= c.min, faltan: c.grupos.filter(x => !hechos.includes(x)).map(x => x.t) };
    }

    function calificar() {
      const ok = {}, det = {};
      const hizo = (id, antes = Infinity, despues = -1) => st.hechos.some(h => h.id === id && h.i < antes && h.i > despues);
      const pm = st.primeraManiobra ?? Infinity;
      // A1: al entrar (antes de explorar) y al salir (después de la última maniobra)
      const a1e = hizo("lavado", pm), a1s = st.ultimaManiobra !== null && hizo("lavado", Infinity, st.ultimaManiobra);
      ok.A1 = a1e && a1s; det.A1 = [!a1e && "Higiene de manos al entrar, antes de tocar al paciente", !a1s && "Higiene de manos al terminar"].filter(Boolean);
      // A2–A5
      const a2 = cumple("A2"); ok.A2 = st.signosDesde !== null && a2.ok; det.A2 = st.signosDesde === null ? ["Pedir los signos vitales"] : a2.faltan.map(t => "Interpretar: " + t);
      ["sem", "alarma", "riesgo"].forEach((cat, n) => {
        const it = ["A3", "A4", "A5"][n];
        const clave = J.preguntas.map((p, x) => ({ p, x })).filter(o => o.p.cat === cat && o.p.clave);
        const hechas = clave.filter(o => st.preguntado.has(o.x));
        ok[it] = clave.length ? hechas.length / clave.length >= 0.6 : true;
        det[it] = clave.filter(o => !st.preguntado.has(o.x)).map(o => `${o.p.q}: ${o.p.a}`);
      });
      // A6–A7
      const rel = regiones.flatMap(r => r.maniobras.map((m, j) => ({ r, m, key: r.id + "|" + j }))).filter(o => o.m.rel);
      const hechas = rel.filter(o => st.hecho.has(o.key));
      ok.A6 = rel.length ? hechas.length / rel.length >= 0.8 : true;
      det.A6 = rel.filter(o => !st.hecho.has(o.key)).map(o => `${o.r.nombre}: ${o.m.n} → ${o.m.r}`);
      ok.A7 = st.hecho.size > 0 && !st.ordenLog.length; det.A7 = st.hecho.size ? st.ordenLog : ["No exploraste"];
      // B, C (palabras clave), C4 (estudios)
      ["B1", "B2", "B3", "B4", "C1", "C2", "C3", "C5", "D4"].forEach(it => { const r = cumple(it); ok[it] = r.ok; det[it] = r.faltan; });
      const okEst = caso.estudios.map((e, n) => ({ e, n })).filter(o => o.e.ok);
      const pedidos = okEst.filter(o => st.estudios.has(o.n));
      ok.C4 = pedidos.length >= (J.estudiosMin || 2) && (J.estudiosClave || []).every(n => st.estudios.has(n));
      det.C4 = okEst.filter(o => !st.estudios.has(o.n)).map(o => o.e.t);
      // D1–D3
      const d1p = hizo("presentar"), d1i = hizo("identificar");
      ok.D1 = d1p && d1i; det.D1 = [!d1p && "Presentarte con tu nombre y como estudiante", !d1i && "Confirmar nombre completo y edad"].filter(Boolean);
      const cierre = st.yo.filter(m => J.criterios.D4.grupos.some(x => contiene(x.k, m.texto)));
      const aclara = ["es decir", "o sea", "osea", "quiere decir", "significa", "que es"];
      const tecn = cierre.filter(m => contiene(J.tecnicismos || [], m.texto) && !contiene(aclara, m.texto));
      ok.D2 = cierre.length > 0 && !tecn.length;
      det.D2 = !cierre.length ? ["Explicarle al paciente en palabras sencillas"] : tecn.map(m => `Usaste tecnicismos sin explicar: «${esc(m.texto)}»`);
      const perm = hizo("permiso", pm) || hizo("preparar", pm), dud = hizo("dudas");
      ok.D3 = perm && dud; det.D3 = [!perm && "Explicar y pedir permiso antes de explorar", !dud && "Preguntar si tiene dudas"].filter(Boolean);
      const n = Object.values(ok).filter(Boolean).length;
      return { ok, det, n, total: Math.round(n / 20 * 100) };
    }

    function terminar() {
      st.fin = true; st.t1 = Date.now();
      const r = calificar();
      const best = U.load("caso." + caso.id, null);
      if (!best || r.total > best.pct) U.save("caso." + caso.id, { pct: r.total, fecha: Date.now() });
      st.res = r; render();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    /* ---------- vista ---------- */
    const pasoDe = id => { const k = mt.secuencia.findIndex(p => p.items.includes(id)); return k > -1 ? `Paso ${k + 1}: ${mt.secuencia[k].titulo}` : ""; };
    const reloj = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

    function vistaResultado() {
      const r = st.res, s = Math.floor((st.t1 - st.t0) / 1000);
      return `<div class="box" style="text-align:center"><div class="score-big">${r.total}%</div>
          <p><b>${r.n} de 20</b> ítems de la rúbrica del ECOE-MT</p>
          <p class="tiempo-total">${Icon.svg("timer")} Tiempo total: <b>${reloj(s)}</b>
          ${s > 600 ? `<span class="chip warn">más de los 10 min de la estación real</span>` : `<span class="chip ok">dentro de los 10 min</span>`}</p></div>
        ${resumenRubrica(r)}
        <h2 style="margin-top:18px">Rúbrica completa</h2>
        ${mt.dominios.map(d => `<div class="box rub-dom"><h3>Dominio ${d.id}: ${d.titulo}</h3>
          <ul class="rub-list">${d.items.map(it => `<li class="${r.ok[it.id] ? "ok" : "no"}"><span class="rub-mark">${r.ok[it.id] ? "✓" : "✗"}</span>
            <span><b>${it.id}</b> ${it.t}${r.ok[it.id] ? "" : `<span class="exp">${(r.det[it.id] || []).length ? `Te faltó: ${r.det[it.id].join("; ")}` : ""}<br>Dónde se gana: ${pasoDe(it.id)}</span>`}</span></li>`).join("")}</ul></div>`).join("")}
        <details class="box jg-transcripcion"><summary><b>Tu consulta completa</b></summary>${logHTML()}</details>
        ${Caso.cierreHTML(caso)}
        ${caso.cierre.tratamiento ? `<details class="nota-tx"><summary>Anotación: manejo (no se evalúa en el ECOE-MT)</summary><div>${caso.cierre.tratamiento}</div></details>` : ""}
        <div class="btn-row"><button class="btn" data-restart>↻ Repetir caso</button><a class="btn ghost" href="#/ecoe/mt">Volver a ECOE-MT</a></div>`;
    }

    // Lo que cumpliste y tus áreas de oportunidad (ítems no cumplidos con lo que faltó y dónde se gana).
    function resumenRubrica(r) {
      const items = mt.dominios.flatMap(d => d.items);
      const si = items.filter(it => r.ok[it.id]), no = items.filter(it => !r.ok[it.id]);
      return `<div class="cols2 jg-resumen">
        <div class="box"><h3>✓ Cumpliste (${si.length})</h3>${si.length ? `<ul>${si.map(it => `<li><b>${it.id}</b> ${it.t}</li>`).join("")}</ul>` : `<p class="muted">Ningún ítem todavía.</p>`}</div>
        <div class="box jg-oportunidad"><h3>Áreas de oportunidad (${no.length})</h3>${no.length ? `<ul>${no.map(it => `<li><b>${it.id}</b> ${it.t}
          ${(r.det[it.id] || []).length ? `<div class="small">Te faltó: ${r.det[it.id].join("; ")}</div>` : ""}<div class="small muted">Dónde se gana: ${pasoDe(it.id)}</div></li>`).join("")}</ul>` : `<p>¡Cumpliste los 20 ítems!</p>`}</div></div>`;
    }

    const logHTML = () => st.log.map(m => {
      const nombre = m.rol === "dato" ? m.etiqueta : quien[m.rol];
      const tags = m.tags ? `<span class="jg-acc">${m.tags.map(t => `✓ ${t}`).join(" · ")}</span>` : "";
      const conf = m.rol === "sistema" ? (m.resuelto ? `<span class="jg-acc">${m.resuelto}</span>`
        : `<div class="btn-row jg-conf"><button class="btn small" data-conf="si">Sí, cambiar</button><button class="btn ghost small" data-conf="no">No, sigo aquí</button></div>`) : "";
      return `<div class="jg-msg jg-${m.rol}">${nombre ? `<span class="jg-quien">${nombre}</span>` : ""}<div>${m.html}</div>${tags}${conf}</div>`;
    }).join("");

    function render() {
      if (st.fin) { el.innerHTML = vistaResultado(); el.querySelector("[data-restart]").onclick = () => mount(el, caso); return; }
      const p = mt.secuencia[st.paso - 1];
      el.innerHTML = `<div class="juego">
          <div class="jg-head"><span class="jg-paso">Paso ${st.paso} · ${p.fase}</span><button class="btn ghost small" data-fin>Terminar estación</button></div>
          <div class="jg-log">${logHTML()}</div>
          <form class="jg-input" autocomplete="off"><input type="text" placeholder="Escribe lo que haces o lo que preguntas…" aria-label="Tu respuesta">
            <button class="btn" type="submit">Enviar</button></form></div>`;
      const log = el.querySelector(".jg-log"); log.scrollTop = log.scrollHeight;
      const input = el.querySelector("input");
      el.querySelector("form").onsubmit = e => { e.preventDefault(); enviar(input.value); };
      el.querySelectorAll("[data-conf]").forEach(b => b.onclick = () => { resolver(b.dataset.conf === "si"); render(); });
      // Confirmación dentro de la página (sin confirm(): algunos navegadores lo bloquean en silencio).
      const bfin = el.querySelector("[data-fin]");
      bfin.onclick = () => {
        if (bfin.dataset.listo) return terminar();
        bfin.dataset.listo = "1"; bfin.textContent = "¿Seguro? Toca otra vez"; bfin.classList.add("jg-fin-listo");
        setTimeout(() => { if (bfin.isConnected) { delete bfin.dataset.listo; bfin.textContent = "Terminar estación"; bfin.classList.remove("jg-fin-listo"); } }, 4000);
      };
      input.focus({ preventScroll: true });
    }

    decir("escena", `<b>Instrucción en la puerta:</b> ${caso.estacion.puerta}<br><br>Entras al consultorio. ¿Qué haces?`);
    render();
    return { enviar, terminar, st, entender, explorar };
  }

  // Vista del caso con selector de modo. Sin guion de juego, monta directamente el cuestionario.
  function vista(el, caso) {
    if (!caso.juego) return Caso.mount(el, caso);
    let modo = U.load("modoCaso", "juego");
    const pintar = () => {
      el.innerHTML = `<div class="tabs modo-tabs">${[["juego", "Juego (escribes tú)"], ["cuestionario", "Cuestionario"]]
        .map(([k, t]) => `<a href="#" class="${k === modo ? "active" : ""}" data-modo="${k}">${t}</a>`).join("")}</div><div class="modo-cuerpo"></div>`;
      el.querySelectorAll("[data-modo]").forEach(a => a.onclick = e => { e.preventDefault(); modo = a.dataset.modo; U.save("modoCaso", modo); pintar(); });
      const cuerpo = el.querySelector(".modo-cuerpo");
      if (modo === "juego") el.juego = mount(cuerpo, caso); else { el.juego = null; Caso.mount(cuerpo, caso); }
    };
    pintar();
  }

  return { mount, vista, norm, puntos, ZONAS, ESPECIALES, ESTRUCTURAS };
})();
