/* Router por hash y vistas. */
(() => {
  const app = document.getElementById("app");

  document.querySelector(".brand-ico").innerHTML = Icon.svg("stethoscope");

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  const tema = U.load("tema", null);
  if (tema) root.dataset.theme = tema;
  document.getElementById("themeBtn").onclick = () => {
    const oscuro = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = oscuro ? "light" : "dark";
    U.save("tema", root.dataset.theme);
  };

  /* ---------- Lightbox y saltos internos ---------- */
  const lb = document.getElementById("lightbox");
  document.addEventListener("click", e => {
    const z = e.target.closest("[data-zoom]");
    if (z) {
      lb.querySelector("img").src = z.dataset.zoom;
      lb.querySelector(".lightbox-cap").textContent = z.dataset.cap || "";
      lb.hidden = false;
      return;
    }
    if (e.target.closest(".lightbox")) lb.hidden = true;
    const j = e.target.closest("[data-jump]");
    if (j) document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: "smooth" });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

  /* ---------- Utilidades de vista ---------- */
  const crumbs = items => `<div class="crumbs">${items.map(([t, h]) => (h ? `<a href="${h}">${t}</a>` : t)).join(" › ")}</div>`;
  const bestChip = key => {
    const b = U.load(key, null);
    return b ? `<span class="chip ${b.pct >= 80 ? "ok" : ""}">Mejor: ${b.pct}%</span>` : "";
  };

  const cardSistema = s => `<a class="card" href="#/ecoe/sistema/${s.id}">
      ${Icon.tile(Icon.sistema(s.id))}<h3>${s.titulo}</h3><p class="muted small">${s.resumen}</p>
      <span class="chip accent">${s.capitulo}</span>${bestChip("quiz.sis-" + s.id)}</a>`;
  const cardSindrome = s => `<a class="card${s.esSindrome ? " card-sx" : ""}" href="#/ecoe/sindrome/${s.id}">
      ${s.esSindrome ? `<span class="sx-tag">Síndrome</span>` : ""}${Icon.tile(Icon.sistema(s.sistema))}<h3>${s.titulo}</h3><p class="muted small">${s.resumen}</p>
      <span class="chip">${ECOE.sistemas[s.sistema]?.titulo || ""}</span>${bestChip("quiz.sx-" + s.id)}</a>`;
  const cardCaso = c => `<a class="card" href="#/ecoe/caso/${c.id}">
      ${Icon.tile("patient")}<h3>${c.titulo}</h3><p class="muted small">${c.resumen}</p>
      ${c.estacion ? `<span class="chip accent">ECOE-MT</span>` : ""}${c.juego ? `<span class="chip ok">Juego</span>` : ""}<span class="chip">${ECOE.sistemas[c.sistema]?.titulo || ""}</span><span class="chip">${c.dificultad}</span>${bestChip("caso." + c.id)}</a>`;

  const cardDiferencial = d => `<a class="card card-dif" href="#/ecoe/diferencial/${d.id}">
      ${Icon.tile("target")}<h3>${d.titulo}</h3><p class="muted small">${d.resumen}</p>
      <span class="chip accent">Examen diferencial</span>${bestChip("quiz.dif-" + d.id)}</a>`;
  const difDe = sisId => Object.values(ECOE.diferenciales).find(d => d.sistema === sisId);

  /* ---------- Vistas ---------- */
  function home() {
    const secs = [
      ["book", "Materias", "Materias de I a VI semestre.", "#/materias", true],
      ["calendar", "Semestre", "Organización por semestre.", "#/semestre", false],
      ["stethoscope", "ECOE", "Exploración física orientada al diagnóstico: por sistema, por síndrome y casos simulados.", "#/ecoe", true],
      ["globe", "STEPS", "Preparación USMLE.", "#/steps", false],
    ];
    app.innerHTML = `<div class="hero"><h1>Estudiotron</h1><p class="muted">Tu plataforma de estudio. Empieza por ECOE.</p></div>
      <div class="grid">${secs.map(([e, t, d, h, on]) => `<a class="card ${on ? "" : "disabled"}" href="${h}">
        ${Icon.tile(e)}<h3>${t}</h3><p class="muted small">${d}</p>${on ? `<span class="chip accent">Disponible</span>` : `<span class="chip">Próximamente</span>`}</a>`).join("")}</div>`;
  }

  function pronto(nombre) {
    app.innerHTML = `<div class="empty">${Icon.tile("alert", "big")}<h1>${nombre}</h1><p class="muted">Esta sección está en construcción.</p>
      <a class="btn" href="#/ecoe">Ir a ECOE</a></div>`;
  }

  /* ---------- Progreso ---------- */
  const DOMINADO = 80;
  // Cada examen o caso es un "pendiente" con su clave de localStorage.
  function pendientes() {
    return ECOE.list("sistemas").map(sis => {
      const dif = difDe(sis.id);
      const items = [{ tipo: "Examen del sistema", titulo: sis.titulo, ico: "edit", href: `#/ecoe/sistema/${sis.id}#examen-rapido`, key: "quiz.sis-" + sis.id }]
        .concat(dif ? [{ tipo: "Examen diferencial", titulo: dif.titulo, ico: "target", href: `#/ecoe/diferencial/${dif.id}#examen`, key: "quiz.dif-" + dif.id }] : [])
        .concat(ECOE.list("sindromes").filter(s => s.sistema === sis.id)
          .map(s => ({ tipo: "Síndrome", titulo: s.titulo, ico: Icon.sistema(s.sistema), href: `#/ecoe/sindrome/${s.id}`, key: "quiz.sx-" + s.id })))
        .concat(ECOE.list("casos").filter(c => c.sistema === sis.id)
          .map(c => ({ tipo: "Caso simulado", titulo: c.titulo, ico: "patient", href: `#/ecoe/caso/${c.id}`, key: "caso." + c.id })));
      items.forEach(it => { it.best = U.load(it.key, null); });
      return { sis, items };
    });
  }
  const estado = it => (!it.best ? "nuevo" : it.best.pct >= DOMINADO ? "ok" : "repasar");
  const pctChip = it => {
    const e = estado(it);
    if (e === "nuevo") return `<span class="chip">Sin intentar</span>`;
    return `<span class="chip ${e === "ok" ? "ok" : "warn"}">${it.best.pct}%</span>`;
  };
  const fecha = ms => new Date(ms).toLocaleDateString("es-MX", { day: "numeric", month: "short" });
  const fila = it => `<a class="prog-row" href="${it.href}"><span class="prog-ico">${Icon.svg(it.ico)}</span>
      <span class="prog-txt"><b>${it.titulo}</b><span class="muted small">${it.tipo}${it.best ? " · " + fecha(it.best.fecha) : ""}</span></span>${pctChip(it)}</a>`;
  const barra = (v, cls = "") => `<div class="progress ${cls}"><div style="width:${v}%"></div></div>`;

  function progreso() {
    const grupos = pendientes();
    const todos = grupos.flatMap(g => g.items);
    const hechos = todos.filter(it => it.best), ok = todos.filter(it => estado(it) === "ok");
    const repasar = todos.filter(it => estado(it) === "repasar").sort((a, b) => a.best.pct - b.best.pct);
    // Sugerencia: el primer pendiente sin intentar de cada sistema, en orden del temario.
    const siguientes = grupos.map(g => g.items.find(it => !it.best)).filter(Boolean).slice(0, 6);
    const ultimo = hechos.slice().sort((a, b) => b.best.fecha - a.best.fecha)[0];
    const pct = n => (todos.length ? Math.round((n / todos.length) * 100) : 0);
    const porTipo = tipo => {
      const t = todos.filter(it => it.tipo === tipo);
      return { n: t.length, hechos: t.filter(it => it.best).length, ok: t.filter(it => estado(it) === "ok").length };
    };
    const tile = (emoji, titulo, d) => `<div class="box stat"><div class="stat-top"><span class="ico-inline">${Icon.svg(emoji)} ${titulo}</span><b>${d.hechos}/${d.n}</b></div>
        ${barra(d.n ? (d.hechos / d.n) * 100 : 0)}<div class="muted small">${d.ok} dominados</div></div>`;

    return `
      <div class="box prog-hero">
        <div class="prog-big"><b>${pct(ok.length)}%</b><span class="muted small">dominado</span></div>
        <div class="prog-hero-txt">
          <p><b>${ok.length}</b> de ${todos.length} exámenes y casos con ${DOMINADO}% o más · <b>${hechos.length}</b> intentados.</p>
          <div class="progress stack"><div class="ok" style="width:${pct(ok.length)}%"></div><div class="warn" style="width:${pct(repasar.length)}%"></div></div>
          <p class="muted small"><span class="dot ok"></span>Dominado <span class="dot warn"></span>Por repasar <span class="dot"></span>Sin intentar
          ${ultimo ? ` · Última actividad: ${fecha(ultimo.best.fecha)}, ${ultimo.titulo}` : ""}</p>
        </div>
      </div>
      <div class="grid stats">${tile("edit", "Exámenes de sistema", porTipo("Examen del sistema"))}${tile("search", "Síndromes", porTipo("Síndrome"))}${tile("patient", "Casos simulados", porTipo("Caso simulado"))}</div>
      <div class="cols2">
        <section class="section"><h2 class="h-ico">${Icon.svg("repeat")} Repasa primero</h2>
          ${repasar.length ? `<div class="prog-list">${repasar.slice(0, 8).map(fila).join("")}</div>`
            : `<p class="muted">${hechos.length ? "Todo lo que has intentado está dominado." : "Aquí aparecerá lo que saques con menos de " + DOMINADO + "%."}</p>`}
        </section>
        <section class="section"><h2 class="h-ico">${Icon.svg("arrow")} Te falta empezar</h2>
          ${siguientes.length ? `<div class="prog-list">${siguientes.map(fila).join("")}</div>` : `<p class="muted">Ya intentaste todo.</p>`}
        </section>
      </div>
      <section class="section"><h2>Por sistema</h2>
        ${grupos.map(({ sis, items }) => {
          const h = items.filter(it => it.best).length, d = items.filter(it => estado(it) === "ok").length;
          return `<details class="box prog-sis"><summary><span class="prog-ico">${Icon.svg(Icon.sistema(sis.id))}</span>
            <span class="prog-txt"><b>${sis.titulo}</b><span class="muted small">${h}/${items.length} intentados · ${d} dominados</span>${barra((d / items.length) * 100, "thin")}</span></summary>
            <div class="prog-list">${items.map(fila).join("")}</div></details>`;
        }).join("")}
      </section>
      <div class="btn-row"><button class="btn ghost" id="resetProg" ${hechos.length ? "" : "disabled"}>Borrar mi progreso</button></div>
      <p class="muted small">Tu progreso se guarda solo en este navegador. Se cuenta tu mejor intento de cada examen y caso; “dominado” es ${DOMINADO}% o más.</p>`;
  }

  /* ---------- ECOE de Media Trayectoria ---------- */
  const itemChip = id => `<span class="item-chip d-${id[0]}" title="${(ECOE.mt.dominios.find(d => d.id === id[0])?.items.find(i => i.id === id) || {}).t || ""}">${id}</span>`;

  /* Técnica de higiene de manos con práctica cronometrada. */
  function lavadoHTML(L) {
    const metodo = (k, m) => {
      let acum = 0;
      return `<div class="box lavado" data-metodo="${k}">
        <div class="lav-head"><h3>${m.titulo}</h3><span class="chip accent">${m.total}</span></div>
        <p class="muted small">${m.cuando}</p>
        <ol class="lav-pasos">${m.pasos.map((p, i) => {
          acum += p.s;
          return `<li data-i="${i}"><span class="lav-n">${p.n}</span><span class="lav-t">${p.t}</span>
            <span class="lav-s">${p.s ? `${p.s} s` : "—"}<small>${p.s ? `${acum} s` : ""}</small></span></li>`;
        }).join("")}</ol>
        <div class="lav-bar"><div></div></div>
        <div class="btn-row"><button class="btn" data-lavar="${k}">${Icon.svg("timer")} Practicar con cronómetro</button>
          <span class="lav-reloj muted small"></span></div>
      </div>`;
    };
    return `<section class="section" id="lavado"><h2 class="h-ico">${Icon.svg("check")} Técnica de higiene de manos (OMS)</h2>
      <p>Es el ítem <b>A1</b> de la rúbrica y lo primero que haces al entrar a la estación. La columna derecha muestra el tiempo de cada movimiento
      y, debajo, el tiempo acumulado.</p>
      <div class="cols2">${metodo("alcohol", L.alcohol)}${metodo("agua", L.agua)}</div>
      <div class="callout">${C.list(L.notas)}</div>
      <p class="foot-src">${L.fuente}</p></section>`;
  }

  // Recorre los pasos con cuenta regresiva, resaltando el movimiento actual.
  function wireLavado() {
    document.querySelectorAll("[data-lavar]").forEach(btn => btn.onclick = () => {
      const box = btn.closest(".lavado"), m = ECOE.mt.lavado[btn.dataset.lavar];
      const lis = box.querySelectorAll(".lav-pasos li"), bar = box.querySelector(".lav-bar > div"), reloj = box.querySelector(".lav-reloj");
      const total = m.pasos.reduce((a, p) => a + p.s, 0);
      if (box._t) { clearInterval(box._t); box._t = null; }
      let i = 0, resta = m.pasos[0].s, pasado = 0;
      const pinta = () => {
        lis.forEach((li, k) => { li.classList.toggle("now", k === i); li.classList.toggle("done", k < i); });
        bar.style.width = `${(pasado / total) * 100}%`;
        reloj.textContent = i < m.pasos.length ? `Paso ${m.pasos[i].n}: ${resta} s · total ${pasado}/${total} s` : `Terminado: ${total} s`;
      };
      btn.textContent = "Reiniciar";
      pinta();
      box._t = setInterval(() => {
        if (!document.body.contains(box)) return clearInterval(box._t);
        resta--; pasado++;
        while (i < m.pasos.length && resta <= 0) { i++; resta = i < m.pasos.length ? m.pasos[i].s : 0; }
        if (i >= m.pasos.length) { clearInterval(box._t); box._t = null; lis.forEach(li => { li.classList.remove("now"); li.classList.add("done"); }); }
        pinta();
      }, 1000);
    });
  }

  // Casos en orden cefalocaudal: primero por sistema, luego por su propio orden.
  function casosOrdenados() {
    const pos = {}; ECOE.list("sistemas").forEach((x, i) => { pos[x.id] = i; });
    return ECOE.list("casos").slice().sort((a, b) => ((pos[a.sistema] ?? 99) - (pos[b.sistema] ?? 99)) || ((a.orden ?? 0) - (b.orden ?? 0)));
  }

  function mediaTrayectoria() {
    const mt = ECOE.mt, L = mt.logistica;
    const casos = casosOrdenados().filter(c => c.estacion);
    // Primer paso de la secuencia donde se cumple cada ítem.
    const paso = id => {
      const k = mt.secuencia.findIndex(p => p.items.includes(id));
      return k > -1 ? `<a href="#/ecoe/mt#paso-${k + 1}" class="small">Paso ${k + 1}</a>` : "";
    };
    return `
      <div class="callout warn"><b>30 de noviembre · 8:00 am · CLAMPS</b>Llega 30 minutos antes. Estaciones de 10 minutos, sin dispositivos electrónicos.</div>
      <div class="cols2">
        <div class="box"><h3>¿Qué es?</h3><p>${L.queEs}</p>${C.list(L.formato)}</div>
        <div class="box"><h3>Lo que esperan de ti</h3>${C.list(L.esperan)}
          <h3>Solo puedes llevar</h3>${C.list(L.materiales)}<p class="muted small">Si el escenario requiere equipo especial, lo proporciona la Facultad.</p></div>
      </div>

      ${lavadoHTML(mt.lavado)}

      <section class="section" id="secuencia"><h2 class="h-ico">${Icon.svg("timer")} La rúbrica, en el orden en que se hace</h2>
        <p>La rúbrica oficial agrupa los 20 ítems por dominio, no por el orden en que ocurren. Aquí están en <b>secuencia de estación</b>,
        con el minuto aproximado de 10. Los chips indican qué ítem cumples en cada paso.
        ${mt.transversales.map(itemChip).join(" ")} se evalúan <b>durante toda la estación</b>.</p>
        <ol class="timeline">${mt.secuencia.map((p, k) => `<li id="paso-${k + 1}">
          <div class="tl-time">${p.min}<span>${p.fase}</span></div>
          <div class="tl-body"><h3>${k + 1}. ${p.titulo} ${p.items.map(itemChip).join(" ")}</h3>
            ${C.list(p.haz)}
            ${p.di ? `<div class="tl-say">${Icon.svg("message")} <span>${p.di}</span></div>` : ""}
            ${p.cuaderno ? `<div class="small muted">Criterio del taller: ${p.cuaderno}</div>` : ""}</div></li>`).join("")}</ol>
      </section>

      <section class="section" id="rubrica"><h2 class="h-ico">${Icon.svg("clipboard")} Rúbrica oficial (20 ítems)</h2>
        <div class="cols2">${mt.dominios.map(d => `<div class="box rub-dom"><h3><span class="item-chip d-${d.id}">${d.id}</span> ${d.titulo}</h3>
          <ul class="rub-list">${d.items.map(i => `<li><span><b>${i.id}</b> ${i.t} ${mt.transversales.includes(i.id) ? `<span class="small muted">Toda la estación</span>` : paso(i.id)}</span></li>`).join("")}</ul></div>`).join("")}</div>
      </section>

      <section class="section" id="practica"><h2 class="h-ico">${Icon.svg("patient")} Practica una estación</h2>
        <p>Casos que se califican con los 20 ítems de la rúbrica. El tiempo corre en segundo plano y al final ves cuánto tardaste (la estación real dura 10 minutos). Antes, repasa
        <a href="#/ecoe/sistema/exploracion-general">Exploración general</a>: protocolo, signos vitales, habitus exterior y estado mental.</p>
        <div class="grid">${casos.map(cardCaso).join("")}</div>
      </section>

      <section class="section"><h2>El día del examen</h2><div class="box">${C.list(L.dia)}</div></section>`;
  }

  function resetProgreso() {
    if (!confirm("¿Borrar todos tus puntajes de exámenes y casos? No se puede deshacer.")) return;
    try {
      Object.keys(localStorage).filter(k => /^estudiotron\.(quiz|caso)\./.test(k)).forEach(k => localStorage.removeItem(k));
    } catch (e) { /* sin persistencia */ }
    route();
  }

  function ecoe(tab = "sistemas") {
    const tabs = [["mt", "target", "ECOE-MT"], ["sistemas", "grid", "Por sistema"], ["sindromes", "search", "Por síndrome"], ["casos", "patient", "Casos simulados"], ["progreso", "chart", "Mi progreso"]];
    let lista;
    if (tab === "sistemas") lista = ECOE.list("sistemas").map(cardSistema).join("");
    if (tab === "sindromes") {
      // Agrupados por sistema; los síndromes verdaderos van resaltados.
      lista = `<p class="sx-leyenda"><span class="sx-muestra"></span> Resaltados: síndromes propiamente dichos (conjunto de signos y síntomas con varias causas posibles). El resto son enfermedades o temas relacionados.</p>` + ECOE.list("sistemas").map(sis => {
        const sx = ECOE.list("sindromes").filter(s => s.sistema === sis.id);
        const dif = difDe(sis.id);
        return sx.length ? `<h2 class="h-ico">${Icon.svg(Icon.sistema(sis.id))} ${sis.titulo}</h2>
          ${dif ? `<div class="grid grid-dif">${cardDiferencial(dif)}</div>` : ""}<div class="grid">${sx.map(cardSindrome).join("")}</div>` : "";
      }).join("");
    }
    if (tab === "casos") lista = casosOrdenados().map(cardCaso).join("");
    if (tab === "progreso") lista = progreso();
    if (tab === "mt") lista = mediaTrayectoria();
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["ECOE"]])}
      <div class="hero"><h1 class="h-ico">${Icon.svg("stethoscope")} ECOE · Exploración física</h1>
        <p class="muted">Guía paso a paso basada en <i>Bates. Guía de exploración física</i> (12ª ed.) y los resúmenes de clase.
        Cada tema termina con un examen rápido; los casos simulados te guían por la consulta completa.</p></div>
      <input class="search" id="q" placeholder="Buscar sistema, síndrome, signo o maniobra…">
      <div id="res"></div>
      <div id="body"><div class="tabs">${tabs.map(([k, ic, t]) => `<a class="${k === tab ? "active" : ""}" href="#/ecoe/${k}">${Icon.svg(ic)} ${t}</a>`).join("")}</div>
      ${["sindromes", "progreso", "mt"].includes(tab) ? lista : `<div class="grid">${lista}</div>`}</div>`;
    const rb = document.getElementById("resetProg");
    if (rb) rb.onclick = resetProgreso;
    if (tab === "mt") wireLavado();
    const q = document.getElementById("q");
    q.oninput = () => buscar(q.value);
  }

  function buscar(txt) {
    const res = document.getElementById("res"), body = document.getElementById("body");
    const t = U.slug(txt);
    if (t.length < 2) { res.innerHTML = ""; body.hidden = false; return; }
    const hay = o => U.slug(JSON.stringify(o)).includes(t);
    const s = ECOE.list("sistemas").filter(hay), x = ECOE.list("sindromes").filter(hay), c = ECOE.list("casos").filter(hay);
    body.hidden = true;
    res.innerHTML = s.length + x.length + c.length
      ? `<div class="grid">${s.map(cardSistema).join("")}${x.map(cardSindrome).join("")}${c.map(cardCaso).join("")}</div>`
      : `<p class="muted">Sin resultados para “${U.esc(txt)}”.</p>`;
  }

  function sistema(id) {
    const s = ECOE.sistemas[id];
    if (!s) return pronto("No encontrado");
    // Propios del sistema + los que el sistema declara como relacionados (viven en otro sistema).
    const sx = ECOE.list("sindromes").filter(x => x.sistema === id)
      .concat((s.relacionados || []).map(r => ECOE.sindromes[r]).filter(Boolean));
    const titulos = ["Mapa mental", ...s.secciones.map(x => x.titulo), "Síndromes", "Examen rápido"];
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["ECOE", "#/ecoe"], ["Sistemas", "#/ecoe/sistemas"], [s.titulo]])}
      <div class="page-head">${Icon.tile(Icon.sistema(s.id), "lg")}<div><h1>${s.titulo}</h1>
        <span class="chip accent">${s.capitulo}</span></div></div>
      <p>${s.intro}</p>${C.toc(titulos)}
      <section class="section" id="mapa-mental"><h2>Mapa mental</h2>${C.mapa(s.mapa)}</section>
      ${s.secciones.map(C.seccion).join("")}
      <section class="section" id="sindromes"><h2>Síndromes de este sistema</h2><div class="grid">${difDe(id) ? cardDiferencial(difDe(id)) : ""}${sx.map(cardSindrome).join("")}</div></section>
      <section class="section" id="examen-rapido"><h2>Examen rápido</h2><div id="quiz"></div></section>
      <p class="foot-src">Fuente principal: Bickley LS. <i>Bates’ Guide to Physical Examination and History Taking</i>, 12ª ed., ${s.capitulo}. Figuras y tablas reproducidas para estudio personal.</p>`;
    Q.mount(document.getElementById("quiz"), "sis-" + id, s.quiz, "Examen rápido · " + s.titulo);
  }

  function sindrome(id) {
    const s = ECOE.sindromes[id];
    if (!s) return pronto("No encontrado");
    const sis = ECOE.sistemas[s.sistema];
    const hermanos = ECOE.list("sindromes").filter(x => x.sistema === s.sistema && x.id !== id);
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["ECOE", "#/ecoe"], ["Síndromes", "#/ecoe/sindromes"], [s.titulo]])}
      <div class="page-head">${Icon.tile(Icon.sistema(s.sistema), "lg")}<div><h1>${s.titulo}</h1>
        <a class="chip accent" href="#/ecoe/sistema/${sis.id}">${Icon.svg(Icon.sistema(sis.id))} ${sis.titulo}</a></div></div>
      <div class="callout"><b>Definición</b>${s.definicion}</div>
      <div class="cols2">
        <div class="box"><h3 class="h-ico">${Icon.svg("microscope")} Causas principales</h3>${C.list(s.causas)}</div>
        <div class="box"><h3 class="h-ico">${Icon.svg("message")} Síntomas (interrogatorio)</h3>${C.list(s.sintomas)}</div>
      </div>
      <section class="section" id="exploracion"><h2>Exploración física (IPPA)</h2>
        ${s.inspeccionGeneral ? `<p><b>Inspección general / signos vitales:</b> ${s.inspeccionGeneral}</p>` : ""}
        ${C.ippa(s.ippa)}
        ${s.pista ? `<div class="callout ok"><b>Pista ECOE</b>${s.pista}</div>` : ""}
      </section>
      ${(s.secciones || []).map(C.seccion).join("")}
      ${s.diferenciales ? `<section class="section" id="dif"><h2>Diagnóstico diferencial</h2>${C.tabla(s.diferenciales)}
        ${difDe(s.sistema) ? `<div class="callout"><b>¿Lo confundes con otro?</b>Compáralo con todos los síndromes de ${sis.titulo} en el
          <a href="#/ecoe/diferencial/${difDe(s.sistema).id}">examen diferencial</a>: tabla comparativa, algoritmo y estudio confirmatorio.</div>` : ""}</section>` : ""}
      ${s.estudios ? `<section class="section"><h2>Estudios iniciales</h2><div class="box">${C.list(s.estudios)}</div></section>` : ""}
      ${s.figs ? `<section class="section"><h2>Imágenes de apoyo</h2><div class="figs">${s.figs.map(f => C.fig(f)).join("")}</div></section>` : ""}
      ${s.mapa ? `<section class="section"><h2>Mapa mental</h2>${C.mapa(s.mapa)}</section>` : ""}
      <section class="section"><h2>Examen rápido</h2><div id="quiz"></div></section>
      ${hermanos.length ? `<section class="section"><h2>Otros síndromes de ${sis.titulo}</h2><div class="grid">${hermanos.map(cardSindrome).join("")}</div></section>` : ""}
      <p class="foot-src">Fuentes: Bates 12ª ed. (${sis.capitulo}) y resúmenes colaborativos de clase (Dr. Yépiz).</p>`;
    Q.mount(document.getElementById("quiz"), "sx-" + id, s.quiz, "Examen rápido · " + s.titulo);
  }

  /* Examen diferencial de un sistema: tabla maestra, algoritmo, estudio confirmatorio y examen por secciones. */
  function diferencial(id) {
    const d = ECOE.diferenciales[id];
    if (!d) return pronto("No encontrado");
    const sis = ECOE.sistemas[d.sistema];
    const nombre = sxId => {
      const n = ECOE.sindromes[sxId]?.titulo.replace(/^Síndrome (de |pleuropulmonar )?/, "") || sxId;
      return n[0].toUpperCase() + n.slice(1);
    };
    const todas = d.examen.flatMap(s => s.preguntas);
    const titulos = ["Tabla comparativa", "Algoritmo", "Estudio confirmatorio", "Errores frecuentes", "Examen"];
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["ECOE", "#/ecoe"], ["Síndromes", "#/ecoe/sindromes"], ["Examen diferencial"]])}
      <div class="page-head">${Icon.tile("target", "lg")}<div><h1>${d.titulo}</h1>
        <a class="chip accent" href="#/ecoe/sistema/${sis.id}">${Icon.svg(Icon.sistema(sis.id))} ${sis.titulo}</a></div></div>
      <p>${d.intro}</p>${C.toc(titulos)}

      <section class="section" id="tabla-comparativa"><h2>Tabla comparativa</h2>
        <p class="muted small">Lee cada columna de arriba abajo: el dato que cambia entre dos renglones es el que los separa.</p>
        <div class="dif-maestra">${C.tabla(d.maestra)}</div></section>

      <section class="section" id="algoritmo"><h2>Algoritmo a la cabecera</h2>
        <ol class="dif-algo">${d.algoritmo.map(n => `<li><div class="dif-q">${n.p}</div>
          <ul>${n.salidas.map(([si, va]) => `<li><span>${si}</span><span class="dif-arrow">${Icon.svg("arrow")}</span><b>${va}</b></li>`).join("")}</ul></li>`).join("")}</ol>
      </section>

      <section class="section" id="estudio-confirmatorio"><h2>Estudio confirmatorio y lo que debe mostrar</h2>
        <div class="dif-conf">${d.confirmatorio.map(c => `<div class="box">
          <h3><a href="#/ecoe/sindrome/${c.sx}">${nombre(c.sx)}</a></h3>
          <div class="dif-estudio">${Icon.svg("microscope")} ${c.estudio}</div>
          <h4>Se espera encontrar</h4>${C.list(c.espera)}
          ${c.apoyo ? `<p class="muted small">${c.apoyo}</p>` : ""}</div>`).join("")}</div>
      </section>

      <section class="section" id="errores-frecuentes"><h2 class="h-ico">${Icon.svg("alert")} Errores frecuentes</h2>
        <div class="callout warn">${C.list(d.trampas)}</div></section>

      <section class="section" id="examen"><h2>Examen</h2>
        <p>Hazlo por secciones o completo (${todas.length} preguntas). El examen completo es el que cuenta en <a href="#/ecoe/progreso">Mi progreso</a>.</p>
        <div class="tabs dif-tabs">
          <a href="javascript:void(0)" data-sec="todo" class="active">${Icon.svg("target")} Completo</a>
          ${d.examen.map(s => `<a href="javascript:void(0)" data-sec="${s.id}">${s.titulo} <span class="muted small">${s.preguntas.length}</span>${bestChip(`quiz.dif-${d.id}-${s.id}`)}</a>`).join("")}
        </div>
        <div id="quiz"></div></section>
      <p class="foot-src">Fuentes: ${d.fuentes}</p>`;
    const qEl = document.getElementById("quiz");
    const montar = sec => {
      document.querySelectorAll(".dif-tabs a").forEach(a => a.classList.toggle("active", a.dataset.sec === sec));
      if (sec === "todo") return Q.mount(qEl, "dif-" + d.id, todas, "Examen diferencial completo");
      const s = d.examen.find(x => x.id === sec);
      Q.mount(qEl, `dif-${d.id}-${s.id}`, s.preguntas, s.titulo);
    };
    document.querySelectorAll(".dif-tabs a").forEach(a => a.onclick = () => montar(a.dataset.sec));
    montar("todo");
  }

  function caso(id) {
    const c = ECOE.casos[id];
    if (!c) return pronto("No encontrado");
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["ECOE", "#/ecoe"], ["Casos", "#/ecoe/casos"], [c.titulo]])}
      <div class="page-head">${Icon.tile("patient", "lg")}<div><h1>${c.titulo}</h1><span class="chip">${c.dificultad}</span>
      <span class="chip">${c.fuente}</span></div></div><div id="caso"></div>`;
    Juego.vista(document.getElementById("caso"), c);
  }

  /* ---------- Materias ---------- */
  const ROMANO = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  function materias() {
    const sems = window.MATERIAS || [];
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["Materias"]])}
      <div class="hero"><h1 class="h-ico">${Icon.svg("book")} Materias</h1></div>
      ${sems.map(s => `<details class="sem" id="sem-${s.sem}"><summary>${ROMANO[s.sem]} semestre</summary>
        <ul>${s.materias.map(m => `<li><a href="#/materias/${U.slug(m)}">${m}</a></li>`).join("")}</ul></details>`).join("")}`;
  }

  function materia(id) {
    const s = (window.MATERIAS || []).find(x => x.materias.some(m => U.slug(m) === id));
    if (!s) return pronto("No encontrado");
    const nombre = s.materias.find(m => U.slug(m) === id);
    const bloque = (ic, t, d) => `<div class="card disabled">${Icon.tile(ic)}<h3>${t}</h3>
        <p class="muted small">${d}</p><span class="chip">Próximamente</span></div>`;
    app.innerHTML = `${crumbs([["Inicio", "#/"], ["Materias", "#/materias"], [nombre]])}
      <div class="hero"><h1 class="h-ico">${Icon.svg("book")} ${nombre}</h1>
        <p class="muted">${ROMANO[s.sem]} semestre</p></div>
      <div class="grid">${bloque("list", "Guías", "Guías de estudio de la materia.")}${bloque("clipboard", "Exámenes", "Exámenes de práctica.")}</div>`;
  }

  /* ---------- Router ---------- */
  function route() {
    // "#/ecoe/sistema/torax#examen-rapido": la parte tras el segundo # es un ancla de la página.
    const [ruta, ancla] = (location.hash.replace(/^#\/?/, "") || "").split("#");
    const [sec, a, b] = ruta.split("/").filter(Boolean);
    document.querySelectorAll("#topnav a").forEach(x => x.classList.toggle("active", x.dataset.sec === sec));
    window.scrollTo(0, 0);
    render(sec, a, b);
    if (ancla) document.getElementById(ancla)?.scrollIntoView();
  }
  function render(sec, a, b) {
    if (!sec) return home();
    if (sec === "ecoe") {
      if (!a || ["sistemas", "sindromes", "casos", "progreso", "mt"].includes(a)) return ecoe(a || "sistemas");
      if (a === "sistema") return sistema(b);
      if (a === "sindrome") return sindrome(b);
      if (a === "caso") return caso(b);
      if (a === "diferencial") return diferencial(b);
    }
    if (sec === "materias") return a ? materia(a) : materias();
    const nombres = { materias: "Materias", semestre: "Semestre", steps: "STEPS" };
    pronto(nombres[sec] || "No encontrado");
  }
  addEventListener("hashchange", route);
  route();
})();
