/* Caso de práctica ECOE-MT elaborado para Estudiotron. Modo estación: se califica con la rúbrica de 20 ítems. */
ECOE.register("casos", {
  id: "meningitis",
  sistema: "nervioso",
  orden: 16,
  titulo: "Fiebre, cefalea y cuello rígido",
  resumen: "Estación ECOE-MT: estudiante de 19 años con cefalea intensa, fiebre y vómito desde ayer; hoy está somnoliento.",
  dificultad: "Intermedio",
  fuente: "Caso de práctica ECOE-MT (elaborado)",
  sxClave: ["meningeo"],
  paciente: {
    avatar: "🧑",
    nombre: "D.R.M., 19 años",
    ficha: [["Sexo", "Masculino"], ["Ocupación", "Estudiante universitario"], ["Vive en", "Residencia estudiantil (comparte cuarto)"], ["Escolaridad", "Preparatoria terminada"]],
    motivo: "“Me duele muchísimo la cabeza desde ayer, tengo calentura y no aguanto la luz.”",
    escenario: "Urgencias. Lo acompaña su compañero de cuarto.",
  },
  interrogatorio: [
    { cat: "sem", q: "¿Desde cuándo y cómo empezó el dolor?", a: "Hace <b>18 horas</b>, de forma <b>progresiva</b> (no súbita), junto con la fiebre.", clave: true },
    { cat: "sem", q: "¿Dónde le duele, cómo es y qué tan fuerte?", a: "<b>Toda la cabeza</b>, más en la nuca; “como si me fuera a explotar”, <b>9/10</b>. Empeora al mover el cuello y con la luz.", clave: true },
    { cat: "alarma", q: "¿Vómito, molestia con la luz o confusión?", a: "<b>Vómito</b> 3 veces “en proyectil”. <b>Fotofobia</b>. El compañero dice que hoy <b>está más dormido</b> y tarda en contestar.", clave: true },
    { cat: "alarma", q: "¿Ha tenido convulsiones o debilidad de algún lado?", a: "No." },
    { cat: "alarma", q: "¿Le han salido manchas en la piel?", a: "Su compañero notó “<b>puntitos rojos</b>” en las piernas esta mañana.", clave: true },
    { cat: "riesgo", q: "¿Con quién vive? ¿Alguien cercano ha estado enfermo?", a: "Vive en una <b>residencia</b> con 3 compañeros por cuarto; uno tuvo “gripa fuerte” la semana pasada.", clave: true },
    { cat: "riesgo", q: "Vacunas, enfermedades previas, infecciones de oído o senos", a: "Esquema de vacunación incompleto (no sabe si tiene la de meningococo). Sin enfermedades, sin otitis ni sinusitis recientes." },
    { q: "¿Tomó algún medicamento?", a: "Paracetamol, sin mejoría." },
  ],
  signos: [
    { l: "TA", v: "102/64", estado: "bajo" },
    { l: "FC", v: "118 lpm", estado: "alto" },
    { l: "FR", v: "22 rpm", estado: "alto" },
    { l: "Temp", v: "39.4 °C", estado: "alto" },
    { l: "SpO₂", v: "96 %" },
    { l: "Glasgow", v: "14", estado: "bajo" },
  ],
  signosNota: "Fiebre, taquicardia y taquipnea: respuesta inflamatoria sistémica; con la infección probable = <b>sepsis</b>. TA en límite bajo (índice de choque 1.16): vigila el choque. Glasgow 14 (O4 V4 M6).",
  inspeccionGeneral: "Somnoliento pero despierta al hablarle; facies álgica; en decúbito lateral con el cuello extendido y las piernas flexionadas, evita la luz.",
  exploracion: {
    regiones: [
      {
        id: "piel",
        nombre: "Piel y mucosas",
        orden: ["I", "P"],
        maniobras: [
          { n: "Inspección de piel de tronco y extremidades", jg: ["piel.I", "extremidades.I"], fase: "I", rel: true, r: "<b>Petequias</b> en ambas piernas y en el tronco, algunas confluentes en púrpura." },
          { n: "Vitropresión de las lesiones", jg: ["e:vitropresion"], fase: "P", rel: true, r: "<b>No desaparecen</b> a la presión: púrpura (sangre fuera del vaso)." },
        ],
      },
      {
        id: "neuro",
        nombre: "Neurológica",
        orden: ["M", "NC", "Mo", "S", "R"],
        maniobras: [
          { n: "Nivel de conciencia y orientación (Glasgow)", jg: ["neuro.M"], fase: "M", rel: true, r: "Abre los ojos espontáneamente (4), <b>confuso</b> en tiempo (4), obedece (6): <b>Glasgow 14</b>." },
          { n: "Pupilas y fondo de ojo", jg: ["e:fondo"], fase: "NC", rel: true, r: "Pupilas isocóricas y reactivas. <b>Sin papiledema</b>." },
          { n: "Pares craneales III, IV, VI, VII", jg: ["neuro.NC"], fase: "NC", rel: true, r: "Movimientos oculares completos; cara simétrica. Sin afección de pares." },
          { n: "Rigidez de nuca", jg: ["e:rigidez"], fase: "Mo", rel: true, r: "<b>Resistencia y dolor a la flexión pasiva</b> del cuello; la rotación está conservada." },
          { n: "Fuerza en las 4 extremidades", jg: ["neuro.Mo"], fase: "Mo", rel: true, r: "5/5 simétrica: <b>sin déficit focal</b>." },
          { n: "Sensibilidad", jg: ["neuro.S"], fase: "S", rel: false, r: "Sin alteraciones." },
          { n: "Signo de Kernig", jg: ["e:kernig"], fase: "R", rel: true, r: "<b>Positivo</b>: dolor y resistencia al extender la rodilla con la cadera flexionada." },
          { n: "Signo de Brudzinski", jg: ["e:brudzinski"], fase: "R", rel: true, r: "<b>Positivo</b>: flexiona caderas y rodillas al flexionarle el cuello." },
          { n: "Reflejos y Babinski", jg: ["neuro.R", "e:babinski"], fase: "R", rel: true, r: "Reflejos ++ simétricos; plantar flexor bilateral." },
        ],
      },
      {
        id: "orl",
        nombre: "Oídos y garganta (foco)",
        orden: ["I", "P"],
        maniobras: [
          { n: "Otoscopia", jg: ["oidos.I"], fase: "I", rel: true, r: "Membranas timpánicas íntegras, nacaradas: sin otitis." },
          { n: "Faringe", jg: ["boca.I"], fase: "I", rel: false, r: "Ligeramente hiperémica." },
        ],
      },
      {
        id: "torax",
        nombre: "Tórax y corazón",
        maniobras: [
          { n: "Auscultación pulmonar", jg: ["torax.A"], fase: "A", rel: false, r: "Murmullo vesicular normal." },
          { n: "Auscultación cardiaca", jg: ["corazon.A"], fase: "A", rel: false, r: "Taquicardia rítmica, sin soplos." },
        ],
      },
    ],
  },
  sindromes: [
    { t: "Síndrome meníngeo", ok: true, exp: "Cefalea, fotofobia, vómito, rigidez de nuca, Kernig y Brudzinski." },
    { t: "Síndrome febril / respuesta inflamatoria sistémica", ok: true, exp: "39.4 °C, FC 118, FR 22." },
    { t: "Síndrome purpúrico", ok: true, exp: "Petequias y púrpura que no desaparecen a la vitropresión." },
    { t: "Síndrome encefálico", ok: false, exp: "No hay déficit focal ni convulsiones; la somnolencia leve acompaña al meníngeo. Vigila si progresa (meningoencefalitis)." },
    { t: "Síndrome de hipertensión intracraneal", ok: false, exp: "Sin papiledema ni tríada de Cushing (tiene taquicardia, no bradicardia)." },
  ],
  diagnostico: [
    { t: "Meningitis bacteriana aguda, probablemente meningocócica (con púrpura y sepsis)", ok: true, exp: "Síndrome meníngeo + fiebre + petequias en adulto joven que vive en comunidad cerrada." },
    { t: "Hemorragia subaracnoidea", ok: false, exp: "Inicio progresivo con fiebre y petequias, no cefalea súbita “en trueno”." },
    { t: "Encefalitis herpética", ok: false, exp: "Habría alteración de conducta, convulsiones o focalización temporal." },
    { t: "Meningitis viral", ok: false, exp: "Suele ser más benigna y sin púrpura; el LCR lo aclara." },
  ],
  estudios: [
    { t: "Hemocultivos (antes del antibiótico)", ok: true, resultado: "Pendientes; a las 24 h: <b>diplococos gramnegativos</b>." },
    { t: "Biometría hemática y PCR", ok: true, resultado: "Leucocitos <b>21 500</b> con 88 % neutrófilos; plaquetas 118 000. PCR 210 mg/L." },
    { t: "TC de cráneo simple antes de la punción", ok: true, resultado: "Sin lesiones ni edema. Indicada por la alteración del estado de conciencia." },
    { t: "Punción lumbar (citoquímico, Gram, cultivo)", ok: true, resultado: "LCR <b>turbio</b>, presión de apertura 32 cmH₂O; <b>1 800 células, 92 % neutrófilos</b>; <b>glucosa 22 mg/dL</b> (sérica 110); <b>proteínas 210 mg/dL</b>; Gram: <b>diplococos gramnegativos</b>." },
    { t: "Electroencefalograma", ok: false, exp: "No hay convulsiones; no cambia la conducta inicial." },
    { t: "Resonancia magnética de cráneo", ok: false, exp: "Retrasa el manejo; la TC basta antes de la punción." },
  ],
  cierre: {
    resumen: "<p>Adulto joven que vive en una <b>comunidad cerrada</b>, con cefalea progresiva, fiebre, vómito y fotofobia. La exploración demuestra <b>síndrome meníngeo</b> (rigidez de nuca, Kernig y Brudzinski) sin déficit focal, con <b>púrpura petequial</b> y datos de sepsis. El LCR con pleocitosis neutrofílica, hipoglucorraquia y diplococos gramnegativos confirma <b>meningitis bacteriana por meningococo</b>. Es una urgencia: el antibiótico no se retrasa por los estudios.</p>",
    hallazgos: {
      cols: ["Exploración", "Hallazgo", "Qué significa"],
      filas: [
        ["Signos vitales", "Fiebre, taquicardia, taquipnea", "Sepsis"],
        ["Piel", "Petequias que no desaparecen a la presión", "Meningococcemia"],
        ["Cuello", "Rigidez a la flexión, no a la rotación", "Irritación meníngea"],
        ["Kernig / Brudzinski", "Positivos", "Irritación meníngea"],
        ["Neurológica", "Glasgow 14, sin focalización ni papiledema", "No es síndrome encefálico; sin HIC"],
      ],
    },
    perlas: [
      "La rigidez de nuca es a la <b>flexión</b>; si duele también la rotación, piensa en un problema cervical.",
      "Kernig y Brudzinski son específicos pero <b>poco sensibles</b>: su ausencia no descarta meningitis.",
      "Fiebre + petequias = meningococo hasta demostrar lo contrario.",
      "Indicaciones de TC antes de la punción: alteración de conciencia, déficit focal, papiledema, crisis convulsivas, inmunosupresión.",
    ],
    tratamiento: "<ul><li>Hemocultivos y <b>antibiótico empírico inmediato</b>: ceftriaxona + vancomicina (± ampicilina si &gt; 50 años o inmunosupresión).</li><li>Dexametasona antes o junto con la primera dosis.</li><li>Reanimación con líquidos; vigilancia de choque.</li><li><b>Profilaxis a contactos cercanos</b> (rifampicina, ciprofloxacino o ceftriaxona); aislamiento por gotas las primeras 24 h; notificación epidemiológica.</li></ul>",
  },
  juego: {
    "paciente": "Paciente (Daniel)",
    "acompanante": "Compañero de cuarto",
    "saludo": "Hola… (habla despacio, con los ojos entrecerrados).",
    "identidad": "Daniel Ramírez Mora… tengo 19 años.",
    "abierta": "Me duele muchísimo la cabeza desde ayer, tengo calentura y no aguanto la luz.",
    "preparar": "El paciente asiente y se acomoda; le cuesta mover el cuello.",
    "dudas": "¿Me voy a poner bien? ¿Mis compañeros se pueden contagiar?",
    "cierreResp": "Está bien, doctor… me da miedo, pero sí, quiero que me atiendan.",
    "hallazgos": {
      "cara.I": "Facies álgica; entrecierra los ojos por la luz.",
      "ojos.I": "Párpados sin edema ni ptosis; conjuntivas rosadas; pupilas isocóricas y reactivas; <b>fotofobia</b>: entrecierra los ojos ante la luz.",
      "e:pupilas": "Isocóricas y reactivas; cierra los ojos ante la luz (<b>fotofobia</b>).",
      "e:fondo": "Papila de bordes nítidos, <b>sin papiledema</b>.",
      "oidos.I": "Pabellones sin lesiones; a la otoscopia, membranas timpánicas íntegras y nacaradas: <b>sin otitis</b>.",
      "boca.I": "Mucosa oral algo seca; faringe ligeramente hiperémica, sin exudado; sin petequias en el paladar.",
      "cuello.I": "Sin masas ni ingurgitación yugular; el paciente mantiene el cuello extendido y evita moverlo.",
      "cuello.P": "Se queja de dolor al intentar movilizarle el cuello.",
      "torax.A": "Murmullo vesicular presente y simétrico, sin estertores.",
      "corazon.A": "Ruidos cardiacos rítmicos, <b>taquicárdicos</b>, sin soplos.",
      "piel.I": "<b>Petequias</b> en ambas piernas y en el tronco, algunas confluentes en <b>púrpura</b>; piel pálida.",
      "piel.P": "Piel <b>caliente</b>; las lesiones son planas, no se palpan elevadas.",
      "e:vitropresion": "Las lesiones <b>no desaparecen</b> a la presión: púrpura (sangre fuera del vaso).",
      "extremidades.I": "Íntegras y simétricas; <b>petequias y púrpura</b> en ambas piernas.",
      "s:pRadial": "presentes, simétricos y <b>rápidos</b>",
      "neuro.M": "Abre los ojos espontáneamente (4), <b>confuso</b> en tiempo (4), obedece órdenes (6): <b>Glasgow 14</b>. Somnoliento, despierta al hablarle.",
      "neuro.NC": "Movimientos oculares completos; cara simétrica. Sin afección de pares craneales.",
      "neuro.Mo": "Fuerza 5/5 simétrica en las cuatro extremidades: <b>sin déficit focal</b>.",
      "neuro.S": "Sin alteraciones.",
      "neuro.R": "Reflejos osteotendinosos ++ simétricos; respuesta plantar flexora bilateral.",
      "neuro.Cb": "Dedo-nariz sin dismetría, lento por la somnolencia.",
      "neuro.Mar": "No se valora: está somnoliento y con mucho dolor.",
      "e:rigidez": "<b>Resistencia y dolor a la flexión pasiva</b> del cuello; la rotación está conservada.",
      "e:kernig": "<b>Positivo</b>: dolor y resistencia al extender la rodilla con la cadera flexionada.",
      "e:brudzinski": "<b>Positivo</b>: flexiona caderas y rodillas al flexionarle el cuello.",
      "e:babinski": "Respuesta plantar flexora bilateral (Babinski negativo)."
    },
    "espontaneo": [
      {
        "q": "Vómito",
        "a": "También he vomitado como 3 veces, de golpe."
      },
      {
        "q": "Cuello rígido",
        "a": "Y siento el cuello muy duro; me duele si agacho la cabeza."
      }
    ],
    "nadaMas": "No, creo que es todo, doctor… me duele mucho la cabeza.",
    "preguntas": [
      {
        "k": [
          "desde cuando",
          "hace cuanto",
          "cuando empez",
          "cuando inici",
          "cuando comenz",
          "como empez",
          "como inici",
          "como comenz",
          "de repente",
          "de golpe",
          "subit",
          "poco a poco",
          "tiempo de evolucion",
          "cuanto tiempo",
          "tiempo lleva",
          "lleva asi",
          "desde que dia",
          "que dia empez",
          "cuando le empez",
          "a que hora",
          "cuando se inicio",
          "cuando fue que"
        ],
        "q": "Inicio y tiempo de evolución",
        "a": "Empezó ayer como a las 6 de la tarde, hace como 18 horas. Fue aumentando <b>poco a poco</b>, no de golpe.",
        "cat": "sem",
        "clave": true
      },
      {
        "k": [
          "donde le duele",
          "donde duele",
          "en que parte",
          "que parte",
          "localiz",
          "senale",
          "duele la cabeza",
          "de que lado",
          "toda la cabeza",
          "donde se localiza",
          "donde siente el dolor",
          "en que zona",
          "zona",
          "frente",
          "parte de atras"
        ],
        "q": "Localización",
        "a": "Me duele <b>toda la cabeza</b>, pero más atrás, en la nuca.",
        "cat": "sem",
        "clave": true
      },
      {
        "k": [
          "como es el dolor",
          "que tipo de dolor",
          "como siente el dolor",
          "como describe",
          "describa",
          "punzante",
          "opresivo",
          "pulsatil",
          "le late",
          "caracter",
          "como lo describe",
          "como se siente el dolor",
          "a que se parece",
          "tipo de dolor"
        ],
        "q": "Carácter",
        "a": "Como si me fuera a <b>explotar</b>… me late.",
        "cat": "sem",
        "clave": true
      },
      {
        "k": [
          "del 1 al 10",
          "del uno al diez",
          "que tan fuerte",
          "intensidad",
          "escala",
          "cuanto le duele",
          "que tanto le duele",
          "que tanto duele",
          "del 0 al 10",
          "del cero al diez",
          "que tan intenso",
          "califica",
          "que tanto"
        ],
        "q": "Intensidad",
        "a": "Un <b>9</b>… es el peor dolor que he tenido.",
        "cat": "sem",
        "clave": true
      },
      {
        "k": [
          "se corre",
          "se va a",
          "irradi",
          "se extiende",
          "se mueve a otro",
          "se pasa a"
        ],
        "q": "Irradiación",
        "a": "Se me baja a la nuca y al cuello.",
        "cat": "sem"
      },
      {
        "k": [
          "que lo empeora",
          "empeora",
          "mejora",
          "empeora con",
          "lo aumenta",
          "aumenta con",
          "agrav",
          "que lo mejora",
          "mejora con",
          "lo alivia",
          "alivia",
          "atenu",
          "con que se quita",
          "algo lo quita"
        ],
        "q": "Agravantes y atenuantes",
        "a": "Me duele más cuando <b>muevo el cuello</b> y con la <b>luz</b>. Nada me lo quita; tomé paracetamol y no sirvió.",
        "cat": "sem",
        "clave": true
      },
      {
        "k": [
          "ha cambiado",
          "ha empeorado",
          "evolucion",
          "va igual",
          "sigue igual",
          "es constante",
          "todo el tiempo",
          "va y viene"
        ],
        "q": "Evolución",
        "a": "Cada vez está <b>peor</b>; no se me quita en ningún momento.",
        "cat": "sem"
      },
      {
        "k": [
          "le habia pasado",
          "le ha pasado antes",
          "antes le",
          "dolores de cabeza antes",
          "migrana",
          "suele tener dolor",
          "dolor de cabeza frecuente"
        ],
        "q": "Episodios previos",
        "a": "No, casi nunca me duele la cabeza.",
        "cat": "sem"
      },
      {
        "k": [
          "fiebre",
          "calentura",
          "temperatura alta",
          "ha tenido temperatura",
          "tenido temperatura",
          "escalofri",
          "se ha sentido caliente",
          "temperatura",
          "se ha sentido con fiebre",
          "sudor",
          "calientito"
        ],
        "q": "Fiebre",
        "a": "Sí, <b>calentura</b> desde ayer, junto con el dolor; anoche temblaba de frío.",
        "cat": "alarma",
        "clave": true
      },
      {
        "k": [
          "vomit",
          "nausea",
          "asco",
          "devuel",
          "ganas de vomitar"
        ],
        "q": "Vómito",
        "a": "Sí, he <b>vomitado 3 veces</b>; salió con fuerza, de golpe.",
        "cat": "alarma",
        "clave": true
      },
      {
        "k": [
          "luz",
          "foto",
          "le molesta la luz",
          "claridad",
          "molestia con la luz",
          "molesta la claridad",
          "molesta la luz",
          "le lastima la luz"
        ],
        "q": "Fotofobia",
        "a": "Sí, la <b>luz me molesta muchísimo</b>.",
        "cat": "alarma",
        "clave": true
      },
      {
        "k": [
          "confus",
          "somnol",
          "dormido",
          "sueno",
          "despierto",
          "desorient",
          "comportamiento",
          "comportado",
          "raro",
          "alerta",
          "conciencia",
          "como lo ha visto",
          "lo ha notado",
          "ha notado algo",
          "mas dormido",
          "lo nota diferente",
          "lo ve diferente",
          "esta raro",
          "esta despierto",
          "lo nota confundido",
          "orientado"
        ],
        "q": "Somnolencia o confusión",
        "a": "Desde la mañana lo veo <b>más dormido</b>; tarda en contestar y se le olvida dónde deja las cosas.",
        "cat": "alarma",
        "clave": true,
        "quien": "acomp"
      },
      {
        "k": [
          "mancha",
          "puntos",
          "puntitos",
          "ronch",
          "erupcion",
          "sarpullido",
          "algo en la piel",
          "piel",
          "moreton",
          "petequ",
          "granitos"
        ],
        "q": "Lesiones en la piel",
        "a": "En la mañana le vi unos <b>puntitos rojos en las piernas</b>; ahora tiene más.",
        "cat": "alarma",
        "clave": true,
        "quien": "acomp"
      },
      {
        "k": [
          "convuls",
          "ataque",
          "crisis",
          "se ha desmay",
          "desmay",
          "perdio el conocimiento",
          "se ha caido"
        ],
        "q": "Convulsiones o desmayo",
        "a": "No, eso no.",
        "cat": "alarma"
      },
      {
        "k": [
          "debilidad",
          "fuerza",
          "no puede mover",
          "hormigue",
          "adormec",
          "entumi",
          "paraliz"
        ],
        "q": "Debilidad o adormecimiento",
        "a": "No, puedo mover todo bien.",
        "cat": "alarma"
      },
      {
        "k": [
          "vision",
          "ve doble",
          "borros",
          "ve bien",
          "dificultad para hablar",
          "habla",
          "lengua trab"
        ],
        "q": "Visión y habla",
        "a": "Veo bien; solo me molesta la luz.",
        "cat": "alarma"
      },
      {
        "k": [
          "cuello",
          "nuca",
          "rigidez",
          "rigido",
          "tieso",
          "mover el cuello"
        ],
        "q": "Cuello rígido",
        "a": "Sí, tengo el <b>cuello muy duro</b>; me duele si agacho la cabeza.",
        "cat": "alarma"
      },
      {
        "k": [
          "golpe",
          "traumat",
          "se pego",
          "se cayo",
          "caida",
          "accidente"
        ],
        "q": "Traumatismo",
        "a": "No me he golpeado.",
        "cat": "alarma"
      },
      {
        "k": [
          "oido",
          "sinusitis",
          "senos paranasales",
          "garganta",
          "dientes",
          "muela",
          "secrecion",
          "catarro",
          "tos",
          "moco"
        ],
        "q": "Infecciones de oído, senos o garganta",
        "a": "Nada de oídos ni de dientes. Tuve la garganta un poco irritada hace 3 días.",
        "cat": "riesgo"
      },
      {
        "k": [
          "donde vive",
          "con quien vive",
          "vive solo",
          "vive con",
          "casa",
          "residencia",
          "comparte cuarto",
          "cuantas personas",
          "hacinamiento",
          "dormitorio",
          "vivienda",
          "donde duerme",
          "con cuantas personas",
          "comparte habitacion"
        ],
        "q": "Vivienda y convivencia",
        "a": "Vivimos en la <b>residencia de la universidad</b>; somos <b>3 por cuarto</b>.",
        "cat": "riesgo",
        "clave": true,
        "quien": "acomp"
      },
      {
        "k": [
          "alguien enfermo",
          "alguien mas",
          "alguien cerca",
          "enfermo cerca",
          "contacto",
          "otra persona",
          "companero enfermo",
          "gripa",
          "alguien con",
          "alguien ha estado enfermo",
          "alguien de su",
          "alguien de la casa",
          "alguien en su cuarto",
          "mismos sintomas",
          "sus companeros",
          "algun companero",
          "alguien mas enfermo"
        ],
        "q": "Contactos enfermos",
        "a": "Otro compañero del cuarto tuvo una <b>gripa fuerte</b> la semana pasada.",
        "cat": "riesgo",
        "clave": true,
        "quien": "acomp"
      },
      {
        "k": [
          "vacun",
          "esquema",
          "cartilla",
          "inmuniz"
        ],
        "q": "Vacunas",
        "a": "No sé bien… creo que me faltan algunas; no sé si me pusieron la del <b>meningococo</b>.",
        "cat": "riesgo",
        "clave": true
      },
      {
        "k": [
          "enfermedad",
          "enfermedades",
          "cronic",
          "diabet",
          "hipertens",
          "padece",
          "antecedentes personales",
          "antecedentes patologicos",
          "vih",
          "inmuno",
          "defensas bajas",
          "cirug",
          "operado",
          "hospitaliz"
        ],
        "q": "Enfermedades y cirugías",
        "a": "No tengo ninguna enfermedad ni me han operado.",
        "cat": "riesgo"
      },
      {
        "k": [
          "medicamento",
          "medicina",
          "pastilla",
          "ha tomado",
          "toma algo",
          "tomo algo",
          "tratamiento",
          "paracetamol",
          "antibiotic",
          "automedic",
          "que ha tomado",
          "tomo algo para el dolor",
          "se automedico",
          "se ha tomado algo"
        ],
        "q": "Medicamentos",
        "a": "Solo paracetamol ayer y hoy, y no me hizo nada. Ningún antibiótico.",
        "cat": "riesgo"
      },
      {
        "k": [
          "alerg"
        ],
        "q": "Alergias",
        "a": "No que yo sepa.",
        "cat": "riesgo"
      },
      {
        "k": [
          "fuma",
          "tabaco",
          "cigarr",
          "alcohol",
          "bebidas",
          "toma bebidas",
          "drogas",
          "marihuana",
          "sustancias",
          "cerveza",
          "toxicoman"
        ],
        "q": "Tabaco, alcohol y drogas",
        "a": "Fumo poco, solo en fiestas; alcohol los fines de semana. Drogas no.",
        "cat": "riesgo"
      },
      {
        "k": [
          "viaj",
          "salio de la ciudad"
        ],
        "q": "Viajes",
        "a": "No he viajado.",
        "cat": "riesgo"
      },
      {
        "k": [
          "sexual",
          "relaciones",
          "pareja",
          "condon"
        ],
        "q": "Vida sexual",
        "a": "Tengo novia; usamos condón.",
        "cat": "riesgo"
      },
      {
        "k": [
          "familia",
          "papas",
          "padres",
          "heredit",
          "antecedentes familiares",
          "familiares",
          "familiares con",
          "en su familia",
          "alguien de su familia",
          "familia enfermedad",
          "familiares enfermedad",
          "papa",
          "mama",
          "hermanos",
          "abuelos"
        ],
        "q": "Antecedentes familiares",
        "fam": true,
        "a": "Mis papás están sanos.",
        "cat": "riesgo"
      },
      {
        "k": [
          "diarrea",
          "dolor de estomago",
          "dolor abdominal",
          "panza",
          "estomago",
          "abdomen",
          "orinar",
          "orina"
        ],
        "q": "Síntomas digestivos y urinarios",
        "a": "No tengo diarrea ni molestias para orinar.",
        "cat": "alarma"
      },
      {
        "k": [
          "apago la luz",
          "apagar la luz",
          "bajo la luz",
          "bajar la luz",
          "luz tenue",
          "cerrar la cortina",
          "cierro la cortina"
        ],
        "q": "Bajar la luz por la fotofobia",
        "a": "Gracias… así está mejor."
      }
    ],
    "estudios": [
      [
        "hemocult",
        "cultivo de sangre",
        "cultivos de sangre"
      ],
      [
        "biometr",
        "bh",
        "hemograma",
        "pcr",
        "proteina c reactiva",
        "leucocitos"
      ],
      [
        "tomograf",
        "tac",
        "tc"
      ],
      [
        "puncion lumbar",
        "puncion",
        "lcr",
        "liquido cefalorraquideo",
        "citoquimico"
      ],
      [
        "electroencefal",
        "eeg"
      ],
      [
        "resonancia",
        "rm",
        "irm",
        "rmn"
      ]
    ],
    "extra": [
      {
        "n": "Química sanguínea y electrolitos",
        "k": [
          "quimica sanguinea",
          "quimica",
          "qs",
          "electrolitos",
          "sodio",
          "potasio",
          "creatinina",
          "urea"
        ],
        "resultado": "Glucosa 110 mg/dL, urea 32 mg/dL, creatinina 0.9 mg/dL; Na 136, K 3.9, Cl 101 mEq/L."
      },
      {
        "n": "Glucosa capilar",
        "k": [
          "glucosa capilar",
          "glucometria",
          "dextrostix",
          "destrostix",
          "glucemia capilar"
        ],
        "resultado": "108 mg/dL."
      }
    ],
    "estudiosMin": 3,
    "estudiosClave": [
      3
    ],
    "tecnicismos": [
      "meningitis bacter",
      "sindrome meninge",
      "pleocitosis",
      "lcr",
      "neisseria",
      "meningococ",
      "diplococ",
      "sepsis",
      "kernig",
      "brudz",
      "glasgow",
      "hipoglucorraq",
      "subaracnoid"
    ],
    "criterios": {
      "A2": {
        "min": 3,
        "grupos": [
          {
            "t": "Fiebre",
            "k": [
              "fiebre",
              "febril",
              "hipertermia",
              "39"
            ]
          },
          {
            "t": "Taquicardia",
            "k": [
              "taquicard"
            ]
          },
          {
            "t": "Taquipnea",
            "k": [
              "taquipn",
              "polipn"
            ]
          },
          {
            "t": "Respuesta inflamatoria / sepsis; TA en límite bajo",
            "k": [
              "sepsis",
              "septic",
              "respuesta inflamatoria",
              "sirs",
              "choque",
              "hipotens",
              "presion baja",
              "limite bajo",
              "indice de choque"
            ]
          }
        ]
      },
      "B1": {
        "min": 1,
        "grupos": [
          {
            "t": "Las meninges / el espacio subaracnoideo están inflamados",
            "k": [
              "meninge",
              "meninges",
              "aracnoid",
              "piamadre",
              "pia madre",
              "duramadre",
              "espacio subaracnoid"
            ]
          }
        ]
      },
      "B2": {
        "min": 2,
        "mismoMensaje": true,
        "grupos": [
          {
            "t": "El síntoma cardinal (cefalea con fotofobia y vómito)",
            "k": [
              "cefalea",
              "dolor de cabeza",
              "fotofob",
              "vomit"
            ]
          },
          {
            "t": "se explica por los signos meníngeos (rigidez, Kernig, Brudzinski)",
            "k": [
              "rigidez",
              "kernig",
              "brud",
              "signos meninge",
              "irritacion meninge"
            ]
          }
        ]
      },
      "B3": {
        "min": 2,
        "mismoMensaje": true,
        "grupos": [
          {
            "t": "Vivir en una residencia con contactos enfermos (hacinamiento)",
            "k": [
              "residencia",
              "hacinamiento",
              "vive con",
              "comunidad cerrada",
              "companeros de cuarto",
              "convivencia",
              "contacto"
            ]
          },
          {
            "t": "facilita la transmisión por gotas del meningococo / falta de vacuna",
            "k": [
              "transmi",
              "contagi",
              "gotas",
              "meningococ",
              "neisseria",
              "coloniza",
              "vacuna"
            ]
          }
        ]
      },
      "B4": {
        "min": 2,
        "grupos": [
          {
            "t": "Plantearlo como urgencia",
            "k": [
              "urgen",
              "prioridad",
              "prioritario",
              "emergen",
              "grave",
              "inmediat"
            ]
          },
          {
            "t": "Hemocultivos y antibiótico sin retrasarlo",
            "k": [
              "antibiot",
              "hemocult"
            ]
          },
          {
            "t": "Descartar diferenciales graves (HSA, encefalitis)",
            "k": [
              "descart",
              "diferencial",
              "hemorragia subaracnoid",
              "encefalitis"
            ]
          }
        ]
      },
      "C1": {
        "min": 1,
        "grupos": [
          {
            "t": "Síndrome meníngeo",
            "k": [
              "sindrome meninge",
              "meningeo",
              "irritacion meninge"
            ]
          }
        ]
      },
      "C2": {
        "min": 1,
        "grupos": [
          {
            "t": "Meningitis bacteriana",
            "k": [
              "meningitis bacter",
              "bacteriana"
            ]
          },
          {
            "t": "Probable meningococo (Neisseria meningitidis)",
            "k": [
              "meningococ",
              "neisseria"
            ]
          }
        ]
      },
      "C3": {
        "min": 2,
        "grupos": [
          {
            "t": "Hemorragia subaracnoidea",
            "k": [
              "hemorragia subaracnoid",
              "hsa",
              "aneurism"
            ]
          },
          {
            "t": "Encefalitis (herpética)",
            "k": [
              "encefalitis"
            ]
          },
          {
            "t": "Meningitis viral",
            "k": [
              "meningitis viral",
              "viral",
              "aseptica"
            ]
          },
          {
            "t": "Absceso cerebral",
            "k": [
              "absceso"
            ]
          }
        ]
      },
      "C5": {
        "min": 2,
        "grupos": [
          {
            "t": "LCR bacteriano: turbio, neutrófilos, glucosa baja y proteínas altas",
            "k": [
              "neutrofil",
              "polimorfonucle",
              "glucosa baja",
              "hipoglucorraq",
              "proteinas altas",
              "hiperproteinorraq",
              "pleocitosis",
              "turbio"
            ]
          },
          {
            "t": "Gram con diplococos gramnegativos: meningococo",
            "k": [
              "diplococ",
              "gram negativ",
              "gramnegativ",
              "meningococ",
              "neisseria"
            ]
          },
          {
            "t": "Leucocitosis con neutrofilia y PCR alta",
            "k": [
              "leucocitosis",
              "neutrofilia",
              "pcr alta",
              "pcr elevada"
            ]
          }
        ]
      },
      "D4": {
        "min": 3,
        "grupos": [
          {
            "t": "Impresión en palabras sencillas: una infección de las membranas que cubren el cerebro",
            "k": [
              "infeccion de las membranas",
              "infeccion membranas",
              "infeccion del cerebro",
              "infeccion en el cerebro",
              "infeccion de las capas",
              "infeccion meninges",
              "membranas que cubren",
              "capas que cubren"
            ]
          },
          {
            "t": "Hospitalización y valoración urgente en segundo nivel",
            "k": [
              "hospital",
              "internar",
              "internarlo",
              "quedarse",
              "segundo nivel",
              "especialista",
              "referir",
              "referirlo",
              "trasladar",
              "ingres"
            ]
          },
          {
            "t": "Signos de alarma (más somnolencia, convulsiones, manchas que crecen)",
            "k": [
              "alarma",
              "mas dormido",
              "convuls",
              "manchas crecen",
              "si empeora",
              "avise"
            ]
          },
          {
            "t": "Recomendación: sus compañeros de cuarto deben recibir profilaxis",
            "k": [
              "companeros",
              "contactos",
              "profilaxis",
              "amigos",
              "quienes viven"
            ]
          }
        ]
      }
    }
  },
  estacion: {
    puerta: "Paciente masculino de 19 años que acude a urgencias por cefalea y fiebre. <b>Realice la anamnesis y la exploración física dirigida, establezca su diagnóstico sindromático y comunique al paciente su impresión diagnóstica.</b> Tiempo: 10 minutos.",
    entrada: [
      { t: "Higiene de manos antes de tocar al paciente", ok: true, items: ["A1"] },
      { t: "Presentarme con mi nombre y como estudiante de medicina", ok: true, items: ["D1"] },
      { t: "Confirmar el nombre completo y la edad del paciente", ok: true, items: ["D1"] },
      { t: "Explicar lo que voy a hacer, pedir permiso y ofrecer bajar la luz por su fotofobia", ok: true, items: ["D3"] },
      { t: "Ponerme guantes en lugar de lavarme las manos", ok: false, items: ["A1"], exp: "Los guantes no sustituyen la higiene de manos." },
      { t: "Ir directo a flexionarle el cuello para ganar tiempo", ok: false, items: ["D3"], exp: "Sin explicar ni pedir consentimiento; además, la exploración va después del interrogatorio." },
      { t: "No presentarme: el evaluador ya sabe quién soy", ok: false, items: ["D1"], exp: "Te presentas con el paciente, no con el evaluador." },
    ],
    signosInterp: [
      { t: "Fiebre con taquicardia y taquipnea: respuesta inflamatoria sistémica (sepsis por la infección probable); TA en límite bajo, vigilar choque; Glasgow 14", ok: true },
      { t: "Signos vitales normales para un adulto joven", ok: false, exp: "Hay fiebre, FC 118 y FR 22." },
      { t: "Tríada de Cushing: hipertensión intracraneal", ok: false, exp: "Cushing es hipertensión + bradicardia + respiración irregular; aquí hay taquicardia y TA baja." },
    ],
    razonamiento: [
      { item: "B1", q: "¿Qué estructura está afectada y por qué duele al flexionar el cuello?", ops: [
        { t: "Las meninges (aracnoides y piamadre, espacio subaracnoideo): la flexión estira las meninges y raíces inflamadas", ok: true },
        { t: "Los músculos paravertebrales cervicales contracturados", ok: false, exp: "La contractura no explica la fiebre, la fotofobia ni el Kernig." },
        { t: "El parénquima del lóbulo temporal", ok: false, exp: "Eso sería encefalitis (síndrome encefálico)." },
      ] },
      { item: "B2", q: "¿Cómo correlacionas el síntoma cardinal con la exploración?", ops: [
        { t: "La cefalea intensa y difusa con fotofobia y vómito se explica por irritación meníngea, que confirmo con rigidez de nuca, Kernig y Brudzinski", ok: true },
        { t: "La cefalea es tensional y la rigidez se debe a la mala postura", ok: false },
        { t: "La cefalea es por la fiebre; la exploración neurológica es normal", ok: false, exp: "Hay signos meníngeos francos." },
      ] },
      { item: "B3", q: "¿Por qué importa que viva en una residencia con compañeros enfermos?", ops: [
        { t: "El hacinamiento facilita la transmisión por gotas de <i>N. meningitidis</i>, que coloniza la nasofaringe e invade el torrente sanguíneo y las meninges", ok: true },
        { t: "Porque el estrés de los exámenes causa cefalea", ok: false },
        { t: "No es relevante para la fisiopatología", ok: false },
      ] },
      { item: "B4", q: "¿Cuál es el problema prioritario?", ops: [
        { t: "Probable meningitis bacteriana con sepsis: urgencia; hemocultivos y antibiótico sin retrasarlo por la TC o la punción, y descartar HSA y encefalitis", ok: true },
        { t: "Controlar la cefalea con analgésico y revalorar mañana", ok: false },
        { t: "Esperar el resultado de la punción para decidir si es grave", ok: false, exp: "El antibiótico no debe esperar a los estudios." },
      ] },
    ],
    diferenciales: [
      { t: "Hemorragia subaracnoidea", ok: true, exp: "Da rigidez de nuca; se descarta por el inicio no súbito y la fiebre (TC/LCR)." },
      { t: "Encefalitis viral (herpes)", ok: true, exp: "Fiebre y cefalea; se descarta por ausencia de conducta anormal, crisis o focalización." },
      { t: "Meningitis viral", ok: true, exp: "El LCR la distingue (linfocitos, glucosa normal)." },
      { t: "Absceso cerebral", ok: true, exp: "Pensarlo si hay focalización; la TC lo descarta." },
      { t: "Migraña", ok: false, exp: "No explica fiebre, petequias ni signos meníngeos." },
      { t: "Sinusitis aguda", ok: false, exp: "No da rigidez de nuca ni Kernig." },
    ],
    interpretacion: [
      { t: "LCR turbio con pleocitosis neutrofílica, glucosa baja, proteínas altas y diplococos gramnegativos: meningitis bacteriana por <i>N. meningitidis</i>; la TC normal descartó lesión", ok: true },
      { t: "LCR compatible con meningitis viral", ok: false, exp: "La viral tiene linfocitos y glucosa normal." },
      { t: "Xantocromía: hemorragia subaracnoidea", ok: false },
      { t: "Leucocitosis inespecífica; los estudios no orientan", ok: false },
    ],
    cierrePaciente: [
      { t: "Explicarle con palabras sencillas que probablemente tiene una infección de las membranas que cubren el cerebro", ok: true, items: ["D2", "D4"] },
      { t: "Decirle solo: “presenta un síndrome meníngeo con pleocitosis neutrofílica”", ok: false, items: ["D2"], exp: "Tecnicismos sin explicación: no es comunicación clara." },
      { t: "Explicar que necesita hospitalizarse ahora y valoración urgente en segundo nivel", ok: true, items: ["D4"] },
      { t: "Señalar los signos de alarma: más somnolencia, convulsiones, manchas que crecen", ok: true, items: ["D4"] },
      { t: "Recomendación inicial: sus compañeros de cuarto deben acudir para recibir profilaxis", ok: true, items: ["D4"] },
      { t: "Preguntar si tiene dudas y reconocer su preocupación", ok: true, items: ["D3"] },
      { t: "Decirle que es una gripa fuerte y que descanse en casa", ok: false, items: ["D4"], exp: "Falsa tranquilidad: omite la gravedad y la referencia." },
    ],
    verbaliza: [
      "“Estoy pensando en una causa infecciosa de las meninges; voy a buscar signos meníngeos.”",
      "“Tiene fiebre, taquicardia y taquipnea: cumple criterios de respuesta inflamatoria.”",
      "“La rigidez es a la flexión y no a la rotación: es irritación meníngea.”",
      "“No hay déficit focal ni papiledema: no es síndrome encefálico ni hipertensión intracraneal.”",
      "“Las petequias que no desaparecen me hacen pensar en meningococo.”",
    ],
  },
});
