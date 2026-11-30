/* Modo juego de una estación ECOE-MT: conversación de texto libre.
   El estudiante escribe lo que hace o pregunta; el paciente responde con el guion del caso (caso.juego)
   y la exploración devuelve los hallazgos de caso.exploracion. No se muestran pistas durante el juego:
   solo «Paso N · Fase» de ECOE.mt.secuencia. Al terminar se califica con los 20 ítems de la rúbrica.

   Comprensión del texto por palabras clave (sin IA): cada alternativa es una frase de raíces que deben
   aparecer todas en la frase del estudiante. Raíces de 1–3 letras deben coincidir con la palabra completa;
   las más largas, con el inicio de una palabra. Gana la alternativa más específica. */
window.Juego = (() => {
  const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Puntaje de una alternativa en una frase normalizada (0 si falta alguna raíz).
  function puntos(alt, tokens) {
    let total = 0;
    for (const raiz of norm(alt).split(" ")) {
      const ok = raiz.length <= 3 ? tokens.includes(raiz) : tokens.some(t => t.startsWith(raiz));
      if (!ok) return 0;
      total += raiz.length;
    }
    return total;
  }
  const mejor = (ks, tokens) => Math.max(0, ...(ks || []).map(a => puntos(a, tokens)));
  const contiene = (ks, texto) => mejor(ks, norm(texto).split(" ")) > 0;

  const PREGUNTA = /^(tiene|ha |han |le |se |usted|siente|sintio|cuando|como|donde|que |cual|cuant|desde|hace |alguna|algun|esta |es |ya |por que|toma|fuma|vive|con quien)/;

  /* Acciones generales, iguales en todos los casos. */
  const GENERALES = [
    { id: "lavado", k: ["lava", "lavo", "higiene de mano", "higiene mano", "gel", "desinfect mano", "sanitiz", "me limpio las manos"] },
    { id: "saludo", k: ["hola", "buenos dias", "buenas tardes", "buenas noches", "buen dia"] },
    { id: "presentar", k: ["me presento", "soy", "me llamo", "mi nombre", "estudiante de medicina", "estudiante"] },
    { id: "identificar", k: ["como se llama", "su nombre", "nombre completo", "cual es su nombre", "que edad", "cuantos anos", "su edad", "fecha de nacimiento", "confirmo su nombre", "me confirma"] },
    { id: "permiso", k: ["permiso", "consentimiento", "esta de acuerdo", "de acuerdo", "me permite", "puedo revisar", "puedo explor", "le voy a hacer unas preguntas", "voy a hacer unas preguntas", "le voy a revisar", "lo voy a revisar", "voy a explorar", "lo voy a explorar", "le explico lo que", "le parece bien"] },
    { id: "preparar", k: ["privacidad", "cubr", "sabana", "bata", "descubr", "acuest", "recuest", "posicion", "si le duele", "avise si", "si siente dolor", "si le molesta", "me dice si"] },
    { id: "abierta", k: ["que le pasa", "que lo trae", "que le trae", "en que le puedo ayudar", "en que puedo ayudar", "cuenteme", "platiqueme", "motivo de consulta", "por que viene", "como se siente", "que siente"] },
    { id: "signos", k: ["signos vitales", "los signos", "tomo signos", "mido signos", "tomo la presion", "mido la presion", "presion arterial", "tension arterial", "frecuencia cardiaca", "frecuencia respiratoria", "saturacion", "oximetr", "tomo la temperatura", "mido la temperatura", "glucosa capilar"] },
    { id: "inspeccionGeneral", k: ["inspeccion general", "como se ve", "habitus", "aspecto general", "observo al paciente", "estado general", "facies", "como luce"] },
    { id: "explorar", k: ["exploro", "lo reviso", "reviso al paciente", "exploracion fisica", "voy a explorar", "procedo a explorar"] },
    { id: "estudios", k: ["estudios", "laboratorio", "laboratorios", "solicito", "pido", "pediria", "solicitaria", "auxiliares"] },
    { id: "dudas", k: ["duda", "alguna pregunta", "tiene preguntas", "quiere preguntar", "algo que quiera"] },
    { id: "gracias", k: ["gracias"] },
    { id: "fin", k: ["termino la estacion", "termino la consulta", "termine", "ya termine", "he terminado", "terminado", "doy por terminada", "fin de la estacion", "eso es todo", "es todo", "seria todo", "he concluido", "concluyo la estacion", "finalizo", "me retiro", "terminar la estacion"] },
  ];

  // Paso (1–14 de ECOE.mt.secuencia) que corresponde a cada acción.
  const PASO = { saludo: 3, presentar: 3, identificar: 3, abierta: 4, sem: 4, alarma: 5, riesgo: 6, signos: 7,
    preparar: 8, inspeccionGeneral: 9, explorar: 9, maniobra: 9, B: 10, C: 11, estudios: 12, est: 12, D: 13, dudas: 13 };

  function mount(el, caso) {
    const J = caso.juego, mt = ECOE.mt;
    const regiones = caso.exploracion.regiones;
    const nombrePac = J.paciente || "Paciente";
    const st = {
      paso: 1, log: [], yo: [],           // yo: [{texto, i}] mensajes del estudiante con su índice en el log
      hechos: [],                          // acciones generales con índice: {id, i}
      preguntado: new Set(), hecho: new Set(), ordenLog: [],
      estudios: new Set(), resultadosDesde: null, signosDesde: null,
      primeraManiobra: null, ultimaManiobra: null, t0: Date.now(), fin: false,
    };
    const i = () => st.log.length;

    // Banco de intenciones: generales + preguntas del caso + maniobras + estudios.
    const banco = [
      ...GENERALES.map(g => ({ tipo: "general", id: g.id, k: g.k })),
      ...J.preguntas.map((p, n) => ({ tipo: "pregunta", n, k: p.k, p })),
      ...regiones.flatMap(r => r.maniobras.map((m, j) => ({ tipo: "maniobra", r, j, m, k: m.k || [] }))),
      ...(J.estudios || []).map((k, n) => ({ tipo: "estudio", n, k })),
    ];

    function entender(frase) {
      const tokens = norm(frase).split(" ").filter(Boolean);
      if (!tokens.length) return [];
      const pregunta = /\?/.test(frase) || PREGUNTA.test(norm(frase) + " ");
      const cand = banco.map(b => {
        let s = mejor(b.k, tokens);
        if (s && b.tipo === "pregunta" && pregunta) s *= 1.5;
        if (s && b.tipo === "maniobra") s *= pregunta ? 0.6 : 1.5;
        return { b, s };
      }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
      if (!cand.length) return [];
      const top = cand[0].b;
      // Una frase puede tocar varias preguntas, estudios o maniobras («pido BH, PCR y hemocultivos»).
      const varios = (tipo, min, max) => [top, ...cand.slice(1).filter(x => x.b.tipo === tipo && x.s >= min).map(x => x.b)].slice(0, max);
      const est = cand.filter(x => x.b.tipo === "estudio").map(x => x.b);
      if (top.tipo === "estudio" || (top.id === "estudios" && est.length)) return est.slice(0, 6);
      const man = cand.filter(x => x.b.tipo === "maniobra");
      if (top.id === "explorar" && man.length) return [man[0].b];
      if (top.tipo === "pregunta") return varios("pregunta", 6, 3);
      if (top.tipo === "maniobra") return varios("maniobra", 6, 3);
      return [top];
    }

    /* ---------- conversación ---------- */
    const quien = { eval: "Evaluador", pac: nombrePac, acomp: J.acompanante || "Acompañante", yo: "Tú" };
    function decir(rol, html) { st.log.push({ rol, html }); }
    function avanzar(p) { if (p) st.paso = p; }

    function responder(b, frase) {
      if (b.tipo === "pregunta") {
        st.preguntado.add(b.n); avanzar(PASO[b.p.cat] || 4);
        decir(b.p.quien === "acomp" ? "acomp" : "pac", b.p.a);
        return;
      }
      if (b.tipo === "maniobra") {
        const { r, j, m } = b, key = r.id + "|" + j;
        if (st.primeraManiobra === null) st.primeraManiobra = i();
        st.ultimaManiobra = i(); avanzar(9);
        const orden = r.orden || Caso.ORDEN_IPPA, pos = orden.indexOf(m.fase);
        const saltada = r.maniobras.some((o, x) => !st.hecho.has(r.id + "|" + x) && o.rel && orden.indexOf(o.fase) > -1 && orden.indexOf(o.fase) < pos);
        if (!st.hecho.has(key) && pos > -1 && saltada)
          st.ordenLog.push(`En <b>${r.nombre}</b> hiciste «${m.n}» (${C.FASES[m.fase].toLowerCase()}) antes de completar las fases previas. Orden: ${orden.map(f => C.FASES[f]).join(" → ")}.`);
        st.hecho.add(key);
        decir("eval", `<span class="jg-tag">${m.n}</span> ${m.r}`);
        return;
      }
      if (b.tipo === "estudio") {
        const e = caso.estudios[b.n]; st.estudios.add(b.n); avanzar(12);
        if (e.ok && e.resultado) { if (st.resultadosDesde === null) st.resultadosDesde = i(); decir("eval", `<span class="jg-tag">${e.t}</span> ${e.resultado}`); }
        else decir("eval", `Anotado: ${e.t}. No se entrega resultado en esta estación.`);
        return;
      }
      // Acciones generales
      st.hechos.push({ id: b.id, i: i() });
      switch (b.id) {
        case "lavado": avanzar(st.primeraManiobra === null ? 2 : 14); decir("eval", "Realizas la higiene de manos."); break;
        case "saludo": avanzar(3); decir("pac", J.saludo || "Hola…"); break;
        case "presentar": avanzar(3); decir("pac", "Mucho gusto."); break;
        case "identificar": avanzar(3); decir("pac", J.identidad); break;
        case "permiso": avanzar(st.primeraManiobra === null && st.preguntado.size ? 8 : st.paso < 3 ? 3 : st.paso); decir("pac", "Sí, está bien."); break;
        case "preparar": avanzar(8); decir("eval", J.preparar || "El paciente se acomoda."); break;
        case "abierta": avanzar(4); decir("pac", J.abierta || caso.paciente.motivo); break;
        case "signos":
          avanzar(7); if (st.signosDesde === null) st.signosDesde = i();
          decir("eval", `<div class="jg-signos">${caso.signos.map(s => `<span class="chip">${s.l}: <b>${s.v}</b></span>`).join(" ")}</div>`); break;
        case "inspeccionGeneral": avanzar(9); decir("eval", caso.inspeccionGeneral); break;
        case "explorar": avanzar(9); decir("eval", "¿Qué exploras y cómo?"); break;
        case "estudios": avanzar(12); decir("eval", "¿Qué estudios solicitas?"); break;
        case "dudas": avanzar(13); decir("pac", J.dudas || "No, doctor… gracias."); break;
        case "gracias": decir("pac", "Gracias a usted."); break;
        case "fin":
          // «Terminé de explorar» no termina la estación.
          if (/explor|interrog|pregunt|revis/.test(norm(frase))) decir("eval", "<i>El evaluador toma nota.</i>");
          else terminar();
          break;
      }
    }

    const ACCION = /^(me lavo|solicito|pido|pediria|solicitaria|busco|exploro|reviso|hago|tomo|mido|evaluo|inspecciono|observo|ausculto|palpo|percuto|apago|le pido|le explico que lo voy|procedo)\b/;
    const AFIRMA = ["mi diagnostico", "diagnostico", "considero", "pienso", "sospecho", "probable", "se explica", "correlacion", "interpret", "diferencial", "lo que tiene", "usted tiene", "concluyo"];
    function esDeclaracion(texto) {
      const n = norm(texto);
      if (/\?/.test(texto) || ACCION.test(n)) return false;
      const grupos = Object.values(J.criterios).flatMap(c => c.grupos).filter(g => contiene(g.k, texto)).length;
      return grupos >= 2 || (grupos >= 1 && contiene(AFIRMA, texto));
    }

    // Frases que no son preguntas ni acciones: razonamiento, diagnóstico o explicación al paciente.
    function declaracion(frase) {
      const cr = J.criterios;
      const toca = it => cr[it] && cr[it].grupos.some(g => contiene(g.k, frase));
      if (toca("D4")) avanzar(13);
      else if (toca("C5") || toca("C4")) avanzar(12);
      else if (["C1", "C2", "C3"].some(toca)) avanzar(11);
      else if (["B1", "B2", "B3", "B4"].some(toca)) avanzar(10);
      if (toca("D4")) decir("pac", J.cierreResp || "Está bien, doctor.");
      else decir("eval", "<i>El evaluador toma nota.</i>");
    }

    function enviar(texto) {
      texto = (texto || "").trim();
      if (!texto || st.fin) return;
      st.yo.push({ texto, i: i() });
      decir("yo", esc(texto));
      // Razonamiento, diagnóstico o explicación al paciente: el mensaje completo es una declaración
      // (no dispara preguntas ni maniobras aunque mencione «rigidez» o «antibiótico»).
      if (esDeclaracion(texto)) { declaracion(texto); render(); return; }
      const frases = texto.split(/[?¿.,;!¡]+|\by ademas\b/i).map(s => s.trim()).filter(Boolean);
      let algo = false;
      const vistos = new Set();
      for (const f of frases) {
        const bs = entender(f);
        for (const b of bs) {
          const clave = b.tipo + (b.n ?? b.id ?? "") + (b.r ? b.r.id + b.j : "");
          if (vistos.has(clave)) continue;
          vistos.add(clave); algo = true; responder(b, f);
          if (st.fin) return;
        }
        if (!bs.length) {
          const esPregunta = /\?/.test(texto) || PREGUNTA.test(norm(f) + " ");
          if (esPregunta) decir("pac", "¿Cómo, doctor? No le entendí.");
          else declaracion(f);
          algo = true;
        }
      }
      if (!algo) decir("pac", "¿Cómo, doctor?");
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
        const ok = msgs.some(m => c.grupos.filter(g => contiene(g.k, m.texto)).length >= c.min);
        return { ok, faltan: ok ? [] : c.grupos.map(g => g.t) };
      }
      const hechos = c.grupos.filter(g => msgs.some(m => contiene(g.k, m.texto)));
      return { ok: hechos.length >= c.min, faltan: c.grupos.filter(g => !hechos.includes(g)).map(g => g.t) };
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
      const claves = J.estudiosClave || [];
      ok.C4 = pedidos.length >= (J.estudiosMin || 2) && claves.every(n => st.estudios.has(n));
      det.C4 = okEst.filter(o => !st.estudios.has(o.n)).map(o => o.e.t);
      // D1–D3
      const d1p = hizo("presentar"), d1i = hizo("identificar");
      ok.D1 = d1p && d1i; det.D1 = [!d1p && "Presentarte con tu nombre y como estudiante", !d1i && "Confirmar nombre completo y edad"].filter(Boolean);
      const cierre = st.yo.filter(m => J.criterios.D4.grupos.some(g => contiene(g.k, m.texto)));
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

    const logHTML = () => st.log.map(m => `<div class="jg-msg jg-${m.rol}"><span class="jg-quien">${quien[m.rol]}</span><div>${m.html}</div></div>`).join("");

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
      // Confirmación dentro de la página (sin confirm(): algunos navegadores lo bloquean en silencio).
      const bfin = el.querySelector("[data-fin]");
      bfin.onclick = () => {
        if (bfin.dataset.listo) return terminar();
        bfin.dataset.listo = "1"; bfin.textContent = "¿Seguro? Toca otra vez"; bfin.classList.add("jg-fin-listo");
        setTimeout(() => { if (bfin.isConnected) { delete bfin.dataset.listo; bfin.textContent = "Terminar estación"; bfin.classList.remove("jg-fin-listo"); } }, 4000);
      };
      input.focus({ preventScroll: true });
    }

    decir("eval", `<b>Instrucción en la puerta:</b> ${caso.estacion.puerta}`);
    decir("eval", "Entras al consultorio. ¿Qué haces?");
    render();
    return { enviar, terminar, st, entender };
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

  return { mount, vista, norm, puntos };
})();
