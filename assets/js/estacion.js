/* Piezas repetidas de los casos en modo estación (ECOE-MT).
   La entrada al cubículo y el cierre con el paciente comparten casi todas las opciones;
   cada caso solo aporta lo propio (cómo pedir permiso, qué explicar, a dónde referir). */
window.EST = {
  // Entrada al cubículo: A1 (higiene de manos), D1 (presentarse) y D3 (permiso, trato respetuoso).
  entrada(permiso) {
    return [
      { t: "Higiene de manos antes de tocar al paciente", ok: true, items: ["A1"] },
      { t: "Presentarme con mi nombre y como estudiante de medicina", ok: true, items: ["D1"] },
      { t: "Confirmar el nombre completo y la edad del paciente", ok: true, items: ["D1"] },
      { t: permiso, ok: true, items: ["D3"] },
      { t: "Ponerme guantes en lugar de lavarme las manos", ok: false, items: ["A1"], exp: "Los guantes no sustituyen la higiene de manos: se hace antes de ponérselos." },
      { t: "Empezar a explorar de inmediato para ganar tiempo", ok: false, items: ["D3"], exp: "Sin explicar ni pedir consentimiento; además, la exploración va después del interrogatorio." },
      { t: "No presentarme: el evaluador ya sabe quién soy", ok: false, items: ["D1"], exp: "Te presentas con el paciente, no con el evaluador." },
    ];
  },
  // Cierre con el paciente: D2 (lenguaje claro), D3 (dudas, empatía) y D4 (impresión, plan, alarma, referencia).
  cierre({ sencillo, tecnicismo, plan, alarma, extra = [], falsa }) {
    return [
      { t: sencillo, ok: true, items: ["D2", "D4"] },
      { t: `Decirle solo: “${tecnicismo}”`, ok: false, items: ["D2"], exp: "Tecnicismos sin explicación: no es una comunicación clara para el paciente." },
      { t: plan, ok: true, items: ["D4"] },
      { t: alarma, ok: true, items: ["D4"] },
      ...extra.map(t => ({ t, ok: true, items: ["D4"] })),
      { t: "Preguntar si tiene dudas y reconocer su preocupación", ok: true, items: ["D3"] },
      { t: falsa, ok: false, items: ["D4"], exp: "Falsa tranquilidad: omite la gravedad, el plan o la referencia." },
    ];
  },
};
