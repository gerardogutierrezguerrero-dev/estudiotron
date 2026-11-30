/* Caso clínico simulado. Sigue la plantilla de los casos de clase:
   ficha → interrogatorio → signos vitales → exploración guiada → síndromes → estudios → diagnóstico → cierre.
   La exploración se puntúa por maniobras relevantes realizadas; el orden IPPA se vigila por región.

   Modo estación (ECOE de Media Trayectoria): si el caso trae `estacion`, se añaden las etapas
   que pide la rúbrica (entrada, razonamiento, cierre con el paciente) y la calificación se hace con
   los 20 ítems de ECOE.mt.dominios. El tiempo se mide en segundo plano desde que se abre el caso
   y solo se muestra al final (sin cronómetro visible). */
window.Caso = (() => {
  const ORDEN_IPPA = ["I", "P", "Pe", "A"];
  const LIMITE = 10 * 60; // segundos por estación

  // Cierre del caso (resumen, hallazgos, perlas y síndrome). Compartido con el modo juego (juego.js).
  function cierreHTML(caso) {
    const c = caso.cierre;
    return `<h2>Cierre del caso</h2>
      <div class="box">${c.resumen}</div>
      ${c.hallazgos ? `<h3 style="margin-top:16px">Hallazgos que debías encontrar</h3>${C.tabla(c.hallazgos)}` : ""}
      ${c.perlas ? `<div class="callout ok"><b>Perlas ECOE</b>${C.list(c.perlas)}</div>` : ""}
      ${sxDelCaso(caso)}`;
  }

  // Síndromes de «Por síndrome» que manifiesta la enfermedad del caso (enlazados si su página existe).
  function sxDelCaso(caso) {
    if (!caso.sxClave?.length) return "";
    const tit = id => ECOE.sindromes[id]?.titulo || ECOE.sindromesInfo?.[id] || id;
    return `<div class="box sx-caso"><div><b>Síndrome que manifiesta esta enfermedad</b>
      <div class="sx-caso-lista">${caso.sxClave.map(id => ECOE.sindromes[id]
        ? `<a class="chip accent" href="#/ecoe/sindrome/${id}">${tit(id)}</a>` : `<span class="chip accent">${tit(id)}</span>`).join(" ")}</div></div></div>`;
  }

  function mount(el, caso) {
    const est = caso.estacion || null;
    const ETAPAS = est
      ? ["Puerta", "Entrada", "Interrogatorio", "Signos vitales", "Exploración", "Razonamiento", "Síndromes", "Etiología y diferenciales", "Estudios", "Cierre con el paciente", "Resultado"]
      : ["Paciente", "Interrogatorio", "Signos vitales", "Exploración", "Síndromes", "Estudios", "Diagnóstico", "Resultado"];
    const ULTIMA = ETAPAS.length - 1;

    const st = {
      etapa: 0,
      preguntado: new Set(),
      hecho: new Set(),          // "región|índice maniobra"
      log: [],
      region: caso.exploracion.regiones[0].id,
      sx: null, est: null, dx: null,
      // solo modo estación
      entrada: null, signos: null, razon: {}, dif: null, interp: null, cierre: null,
      t0: Date.now(),
    };

    // Tiempo total: se congela al llegar al resultado para que no cambie al re-renderizar.
    const segundos = () => Math.floor(((st.t1 || Date.now()) - st.t0) / 1000);
    const reloj = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    function tiempoTotal() {
      if (!st.t1) st.t1 = Date.now();
      const s = segundos();
      return `<p class="tiempo-total">${Icon.svg("timer")} Tiempo total: <b>${reloj(s)}</b>
        ${est ? (s > LIMITE ? `<span class="chip warn">más de los 10 min de la estación real</span>` : `<span class="chip ok">dentro de los 10 min</span>`) : ""}</p>`;
    }

    const go = n => { st.etapa = n; render(); window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" }); };

    function stages() {
      return `<div class="case-stages">${ETAPAS.map((e, k) =>
        `<span class="${k < st.etapa ? "done" : k === st.etapa ? "now" : ""}">${k + 1}. ${e}</span>`).join("")}
</div>`;
    }

    function nav(next = true, label = "Continuar →") {
      return `<div class="btn-row">${st.etapa > 0 && st.etapa < ULTIMA ? `<button class="btn ghost" data-prev>← Atrás</button>` : ""}
        ${next ? `<button class="btn" data-next>${label}</button>` : ""}</div>`;
    }
    const revisar = (name, label = "Revisar") =>
      `<div class="btn-row"><button class="btn ghost" data-prev>← Atrás</button><button class="btn" data-check="${name}">${label}</button></div>`;

    /* ---------- etapas comunes ---------- */
    function ePaciente() {
      const p = caso.paciente;
      return `<div class="box"><div class="patient"><div class="avatar">${Icon.svg("user")}</div><div>
          <h3>${p.nombre}</h3><dl class="kv">${p.ficha.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div></div>
        <div class="callout" style="margin-top:14px"><b>Motivo de consulta</b>${p.motivo}</div>
        ${p.escenario ? `<p class="muted small">${p.escenario}</p>` : ""}</div>
        ${est && est.puerta ? `<div class="callout warn"><b>Instrucción en la puerta</b>${est.puerta}</div>
          <p class="muted small">Tu tiempo se registra en segundo plano desde ahora; al final verás el total (la estación real dura 10 minutos).</p>` : ""}${nav(true, est ? "Entrar al cubículo →" : "Continuar →")}`;
    }

    function eInterrogatorio() {
      const tag = { sem: "Semiología", alarma: "Alarma", riesgo: "Riesgo" };
      return `<p>Elige qué interrogar. Las preguntas marcadas con ${Icon.svg("star", "star")} al revelarse eran las que más orientaban.
          ${est ? "La rúbrica revisa que hagas la <b>semiología del síntoma</b>, busques <b>datos de alarma</b> y <b>factores de riesgo</b>." : ""}</p>
        <div class="ask-list">${caso.interrogatorio.map((q, k) => {
          const open = st.preguntado.has(k);
          return `<div class="ask ${open ? "open" : ""}"><button data-ask="${k}"><span>${q.q}</span><span>${open ? (q.clave ? Icon.svg("star", "star") : "✓") : "＋"}</span></button>
            ${open ? `<div class="ans">${q.a}${est && q.cat ? ` <span class="chip">${tag[q.cat]}</span>` : ""}</div>` : ""}</div>`;
        }).join("")}</div>${nav()}`;
    }

    function eSignos() {
      const base = `<div class="vitals">${caso.signos.map(s => `<div class="vital ${s.estado || ""}"><div class="v">${s.v}</div><div class="l">${s.l}</div></div>`).join("")}</div>
        ${caso.inspeccionGeneral ? `<div class="box" style="margin-top:12px"><b>Inspección general (al entrar al cubículo):</b> ${caso.inspeccionGeneral}</div>` : ""}`;
      if (!est) return `${base}${caso.signosNota ? `<div class="callout warn"><b>¿Qué te dicen los signos?</b>${caso.signosNota}</div>` : ""}${nav()}`;
      const rev = st.signos != null;
      return `${base}<h3 style="margin-top:16px">Interprétalos en voz alta</h3>
        ${checks(est.signosInterp, rev ? new Set([st.signos]) : new Set(), rev, "signos", false)}
        ${rev ? `${caso.signosNota ? `<div class="callout warn"><b>¿Qué te dicen los signos?</b>${caso.signosNota}</div>` : ""}${nav()}` : revisar("signos")}`;
    }

    function eExploracion() {
      const regs = caso.exploracion.regiones;
      const reg = regs.find(r => r.id === st.region);
      const cuenta = r => r.maniobras.filter((_, k) => st.hecho.has(r.id + "|" + k)).length;
      return `<p>Selecciona la región y realiza las maniobras <b>en orden</b>. Revela el hallazgo de cada una; no todas son útiles en este paciente.</p>
        <div class="exam-layout"><div class="regions">${regs.map(r =>
          `<button class="region-btn ${r.id === st.region ? "active" : ""}" data-reg="${r.id}">${r.nombre}<span class="cnt">${cuenta(r)}/${r.maniobras.length}</span></button>`).join("")}</div>
        <div><div class="maniobras">${reg.maniobras.map((m, k) => {
          const done = st.hecho.has(reg.id + "|" + k);
          return `<div class="man ${done ? "done" : ""} ${m.rel ? "" : "irrelevant"}">
            <button data-man="${k}" ${done ? "disabled" : ""}>${C.faseChip(m.fase)} <span>${m.n}</span></button>
            ${done ? `<div class="res">${m.r}${m.rel ? "" : ` <span class="chip">poco útil aquí</span>`}</div>` : ""}</div>`;
        }).join("")}</div>
        ${st.log.length ? `<div class="callout warn" style="margin-top:12px"><b>Observaciones del evaluador</b>${st.log.slice(-3).join("<br>")}</div>` : ""}
        </div></div>${nav(true, "Terminar exploración →")}`;
    }

    function checks(lista, sel, revisado, name, multi = true) {
      return `<div class="checks">${lista.map((o, k) => {
        let cls = "";
        if (revisado) cls = sel.has(k) ? (o.ok ? "correct" : "wrong") : (o.ok ? "missed" : "");
        return `<label class="check ${cls}"><input type="${multi ? "checkbox" : "radio"}" name="${name}" value="${k}" ${sel.has(k) ? "checked" : ""} ${revisado ? "disabled" : ""}>
          <span>${o.t}${revisado && (sel.has(k) || o.ok) && o.exp ? `<span class="exp">${o.exp}</span>` : ""}</span></label>`;
      }).join("")}</div>`;
    }
    const leyenda = `<div class="small muted" style="margin-top:8px">Verde = correcto · Rojo = no corresponde · Amarillo = te faltó</div>`;

    function eSindromes() {
      const rev = !!st.sx;
      return `<p>Con lo que interrogaste y exploraste, ¿qué <b>síndromes</b> integras? (elige todos los que apliquen)</p>
        ${checks(caso.sindromes, st.sx || new Set(), rev, "sx")}
        ${rev ? `${leyenda}${nav()}` : revisar("sx")}`;
    }

    function eEstudios() {
      const rev = !!st.est;
      const resultados = rev ? `<h3 style="margin-top:18px">Resultados</h3>${caso.estudios.filter((o, k) => o.resultado && (o.ok || st.est.has(k)))
        .map(o => `<div class="box lab"><b>${o.t}</b><div>${o.resultado}</div></div>`).join("")}` : "";
      if (!est || !rev) return `<p>¿Qué <b>estudios iniciales</b> solicitarías?</p>
        ${checks(caso.estudios, st.est || new Set(), rev, "est")}
        ${rev ? `${resultados}${nav()}` : revisar("est", "Pedir estudios")}`;
      const revI = st.interp != null;
      return `<p>¿Qué <b>estudios iniciales</b> solicitarías?</p>${checks(caso.estudios, st.est, true, "est")}${resultados}
        <h3 style="margin-top:18px">¿Cómo interpretas los resultados?</h3>
        ${checks(est.interpretacion, revI ? new Set([st.interp]) : new Set(), revI, "interp", false)}
        ${revI ? nav() : revisar("interp", "Confirmar interpretación")}`;
    }

    function eDiagnostico() {
      const rev = st.dx != null;
      return `<p>¿Cuál es el <b>diagnóstico nosológico</b> más probable?</p>
        ${checks(caso.diagnostico, rev ? new Set([st.dx]) : new Set(), rev, "dx", false)}
        ${rev ? nav(true, "Ver resultado →") : revisar("dx", "Confirmar")}`;
    }

    /* ---------- etapas del modo estación ---------- */
    function eEntrada() {
      const rev = !!st.entrada;
      return `<p>Acabas de entrar al cubículo. ¿Qué haces <b>antes de empezar el interrogatorio</b>? (elige todo lo que harías)</p>
        ${checks(est.entrada, st.entrada || new Set(), rev, "entrada")}
        ${rev ? `${leyenda}${nav()}` : revisar("entrada")}`;
    }

    function eRazonamiento() {
      const listo = est.razonamiento.every((_, i) => st.razon[i] != null);
      return `<p>Verbaliza tu razonamiento. El evaluador califica <b>cómo llegas</b> al diagnóstico sindrómico, no solo a cuál llegas.</p>
        ${est.razonamiento.map((r, i) => {
          const rev = st.razon[i] != null;
          return `<div class="box razon"><div class="small muted">${r.item} · ${itemTexto(r.item)}</div><h3>${r.q}</h3>
            ${checks(r.ops, rev ? new Set([st.razon[i]]) : new Set(), rev, "razon" + i, false)}
            ${rev ? "" : `<div class="btn-row"><button class="btn" data-razon="${i}">Responder</button></div>`}</div>`;
        }).join("")}
        ${listo ? nav() : `<div class="btn-row"><button class="btn ghost" data-prev>← Atrás</button></div>`}`;
    }

    function eEtiologia() {
      const rev = st.dx != null, revD = !!st.dif;
      return `<p>Ya tienes los síndromes. ¿Cuál es la <b>etiología más probable</b>?</p>
        ${checks(caso.diagnostico, rev ? new Set([st.dx]) : new Set(), rev, "dx", false)}
        ${!rev ? revisar("dx", "Confirmar etiología") : `
          <h3 style="margin-top:18px">¿Qué <b>diagnósticos diferenciales</b> debes descartar?</h3>
          ${checks(est.diferenciales, st.dif || new Set(), revD, "dif")}
          ${revD ? `${leyenda}${nav()}` : revisar("dif", "Revisar diferenciales")}`}`;
    }

    function eCierre() {
      const rev = !!st.cierre;
      return `<p>Explícale al paciente. ¿Qué <b>incluyes</b> en tu cierre? (elige todo lo que dirías)</p>
        ${checks(est.cierrePaciente, st.cierre || new Set(), rev, "cierre")}
        ${rev ? `${leyenda}${nav(true, "Ver calificación →")}` : revisar("cierre")}`;
    }

    /* ---------- puntaje ---------- */
    function frac(lista, sel) {
      const buenas = lista.filter(o => o.ok).length;
      let pts = 0;
      lista.forEach((o, k) => { if (sel.has(k)) pts += o.ok ? 1 : -0.5; });
      return buenas ? Math.max(0, pts / buenas) : 1;
    }

    function puntaje() {
      const rel = [];
      caso.exploracion.regiones.forEach(r => r.maniobras.forEach((m, k) => m.rel && rel.push({ r, m, k })));
      const hechas = rel.filter(x => st.hecho.has(x.r.id + "|" + x.k));
      const pExp = rel.length ? hechas.length / rel.length : 1;
      const pSx = frac(caso.sindromes, st.sx || new Set());
      const pEst = frac(caso.estudios, st.est || new Set());
      const pDx = st.dx != null && caso.diagnostico[st.dx].ok ? 1 : 0;
      const total = Math.round((pExp * 0.4 + pSx * 0.25 + pEst * 0.1 + pDx * 0.25) * 100);
      const faltantes = rel.filter(x => !st.hecho.has(x.r.id + "|" + x.k));
      return { pExp, pSx, pEst, pDx, total, faltantes };
    }

    // Un ítem etiquetado en una lista de opciones se cumple si eliges todas sus opciones correctas y ninguna incorrecta.
    function cumpleEtiqueta(lista, sel, item) {
      const suyas = lista.map((o, k) => ({ o, k })).filter(x => (x.o.items || []).includes(item));
      if (!suyas.length || !sel) return false;
      return suyas.every(x => (x.o.ok ? sel.has(x.k) : !sel.has(x.k)));
    }
    // Las preguntas de una categoría se cumplen si las hiciste todas.
    const preguntoTodas = cat => {
      const idx = caso.interrogatorio.map((q, k) => (q.cat === cat ? k : -1)).filter(k => k > -1);
      return idx.length > 0 && idx.every(k => st.preguntado.has(k));
    };
    const radioOk = (lista, i) => i != null && !!lista[i] && lista[i].ok;

    function rubrica() {
      const s = puntaje();
      const ok = {
        A1: cumpleEtiqueta(est.entrada, st.entrada, "A1"),
        A2: radioOk(est.signosInterp, st.signos),
        A3: preguntoTodas("sem"),
        A4: preguntoTodas("alarma"),
        A5: preguntoTodas("riesgo"),
        A6: s.pExp >= 0.8,
        A7: s.pExp > 0 && st.log.length === 0,
        C1: s.pSx >= 0.75,
        C2: s.pDx === 1,
        C3: frac(est.diferenciales, st.dif || new Set()) >= 0.75,
        C4: s.pEst >= 0.75,
        C5: radioOk(est.interpretacion, st.interp),
        D1: cumpleEtiqueta(est.entrada, st.entrada, "D1"),
      };
      est.razonamiento.forEach((r, i) => { ok[r.item] = radioOk(r.ops, st.razon[i]); });
      ["D2", "D3", "D4"].forEach(it => {
        // D2/D3 son transversales: pueden aparecer en la entrada y en el cierre; deben cumplirse donde aparezcan.
        const enE = est.entrada.some(o => (o.items || []).includes(it));
        const enC = est.cierrePaciente.some(o => (o.items || []).includes(it));
        ok[it] = (enE || enC) && (!enE || cumpleEtiqueta(est.entrada, st.entrada, it)) && (!enC || cumpleEtiqueta(est.cierrePaciente, st.cierre, it));
      });
      const todos = ECOE.mt.dominios.flatMap(d => d.items.map(i => i.id));
      const n = todos.filter(id => ok[id]).length;
      return { ok, n, total: Math.round((n / todos.length) * 100), s };
    }

    function itemTexto(id) {
      for (const d of ECOE.mt.dominios) { const i = d.items.find(x => x.id === id); if (i) return i.t; }
      return "";
    }
    // Paso de la secuencia donde se cumple el ítem (el primero que lo menciona).
    function pasoDe(id) {
      const k = ECOE.mt.secuencia.findIndex(p => p.items.includes(id));
      return k > -1 ? `Paso ${k + 1}: ${ECOE.mt.secuencia[k].titulo}` : "Durante toda la estación";
    }

    const cierreCaso = () => cierreHTML(caso);

    function eResultado() {
      const bar = (l, v) => `<div style="margin:6px 0"><div class="small">${l} · ${Math.round(v * 100)}%</div><div class="progress"><div style="width:${v * 100}%"></div></div></div>`;
      const fin = `<div class="btn-row"><button class="btn" data-restart>↻ Repetir caso</button><a class="btn ghost" href="${est ? "#/ecoe/mt" : "#/ecoe/casos"}">${est ? "Volver a ECOE-MT" : "Otros casos"}</a></div>`;

      if (!est) {
        const s = puntaje();
        guardar(s.total);
        const c = caso.cierre;
        return `<div class="box" style="text-align:center"><div class="score-big">${s.total}%</div><p>Puntaje global del caso</p>${tiempoTotal()}</div>
          <div class="box" style="margin-top:12px">${bar("Exploración física (40%)", s.pExp)}${bar("Síndromes (25%)", s.pSx)}${bar("Estudios (10%)", s.pEst)}${bar("Diagnóstico (25%)", s.pDx)}</div>
          ${faltan(s)}${cierreCaso()}
          ${c.tratamiento ? `<h3>Manejo inicial</h3><div class="box">${c.tratamiento}</div>` : ""}${fin}`;
      }

      const r = rubrica();
      guardar(r.total);
      return `<div class="box" style="text-align:center"><div class="score-big">${r.total}%</div>
          <p><b>${r.n} de 20</b> ítems de la rúbrica del ECOE-MT</p>${tiempoTotal()}</div>
        ${ECOE.mt.dominios.map(d => `<div class="box rub-dom"><h3>Dominio ${d.id}: ${d.titulo}</h3>
          <ul class="rub-list">${d.items.map(i => `<li class="${r.ok[i.id] ? "ok" : "no"}"><span class="rub-mark">${r.ok[i.id] ? "✓" : "✗"}</span>
            <span><b>${i.id}</b> ${i.t}${r.ok[i.id] ? "" : `<span class="exp">Dónde se gana: ${pasoDe(i.id)}</span>`}</span></li>`).join("")}</ul></div>`).join("")}
        ${faltan(r.s)}
        ${est.verbaliza ? `<div class="callout"><b>Lo que debiste decir en voz alta</b>${C.list(est.verbaliza)}</div>` : ""}
        ${cierreCaso()}
        ${caso.cierre.tratamiento ? `<details class="nota-tx"><summary>Anotación: manejo (no se evalúa en el ECOE-MT)</summary><div>${caso.cierre.tratamiento}</div></details>` : ""}
        ${fin}`;
    }

    const faltan = s => (s.faltantes.length
      ? `<div class="callout warn"><b>Maniobras clave que no realizaste</b>${s.faltantes.map(x => `${x.r.nombre}: ${x.m.n}`).join("<br>")}</div>`
      : `<div class="callout ok"><b>¡Exploración completa!</b>Realizaste todas las maniobras relevantes.</div>`);

    function guardar(pct) {
      const best = U.load("caso." + caso.id, null);
      if (!best || pct > best.pct) U.save("caso." + caso.id, { pct, fecha: Date.now() });
    }

    /* ---------- render + eventos ---------- */
    function render() {
      const vistas = est
        ? [ePaciente, eEntrada, eInterrogatorio, eSignos, eExploracion, eRazonamiento, eSindromes, eEtiologia, eEstudios, eCierre, eResultado]
        : [ePaciente, eInterrogatorio, eSignos, eExploracion, eSindromes, eEstudios, eDiagnostico, eResultado];
      el.innerHTML = stages() + `<h2 style="margin-top:4px">${ETAPAS[st.etapa]}</h2>` + vistas[st.etapa]();
      wire();
    }

    function wire() {
      const $ = s => el.querySelector(s);
      const next = $("[data-next]"); if (next) next.onclick = () => go(st.etapa + 1);
      const prev = $("[data-prev]"); if (prev) prev.onclick = () => go(st.etapa - 1);
      const rs = $("[data-restart]"); if (rs) rs.onclick = () => mount(el, caso);
      el.querySelectorAll("[data-ask]").forEach(b => b.onclick = () => { st.preguntado.add(+b.dataset.ask); render(); });
      el.querySelectorAll("[data-reg]").forEach(b => b.onclick = () => { st.region = b.dataset.reg; render(); });
      el.querySelectorAll("[data-man]").forEach(b => b.onclick = () => {
        const reg = caso.exploracion.regiones.find(r => r.id === st.region);
        const k = +b.dataset.man, m = reg.maniobras[k];
        const orden = reg.orden || ORDEN_IPPA;
        const pos = orden.indexOf(m.fase);
        // ¿Se saltó una fase anterior que aún no se hace en esta región?
        const saltada = reg.maniobras.some((o, j) => !st.hecho.has(reg.id + "|" + j) && o.rel && orden.indexOf(o.fase) > -1 && orden.indexOf(o.fase) < pos);
        if (pos > -1 && saltada) st.log.push(`En <b>${reg.nombre}</b> pasaste a ${C.FASES[m.fase].toLowerCase()} sin completar fases previas. Orden: ${orden.map(f => C.FASES[f]).join(" → ")}.`);
        st.hecho.add(reg.id + "|" + k);
        render();
      });
      const marcadas = name => new Set([...el.querySelectorAll(`input[name=${name}]:checked`)].map(i => +i.value));
      el.querySelectorAll("[data-check]").forEach(b => b.onclick = () => {
        const name = b.dataset.check, sel = marcadas(name);
        if (["dx", "signos", "interp"].includes(name)) { if (!sel.size) return; st[name] = [...sel][0]; }
        else st[name] = sel;
        render();
      });
      el.querySelectorAll("[data-razon]").forEach(b => b.onclick = () => {
        const i = +b.dataset.razon, sel = marcadas("razon" + i);
        if (!sel.size) return;
        st.razon[i] = [...sel][0];
        render();
      });
    }

    render();
  }

  return { mount, cierreHTML, ORDEN_IPPA };
})();
