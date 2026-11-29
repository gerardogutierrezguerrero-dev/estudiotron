/* Íconos lineales propios (SVG en línea: funcionan sin internet).
   Trazo de 24×24, color heredado (currentColor). Sustituyen a los emojis para un estilo más sobrio. */
window.Icon = (() => {
  const P = {
    stethoscope: '<path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M5 2v2M11 2v2"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    lungs: '<path d="M12 3v8"/><path d="M12 11 9 13M12 11l3 2"/><path d="M9 7.5C5.5 7.5 3 12 3 17c0 2 1 3 2.5 3C7.5 20 9 18.5 9 16z"/><path d="M15 7.5c3.5 0 6 4.5 6 9.5 0 2-1 3-2.5 3-2 0-3.5-1.5-3.5-4z"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="M3.5 12H9l1-2 2 4.5 2-7 1.5 4.5h5"/>',
    stomach: '<path d="M9 2v4c0 2-4 3.5-4 8.5A6.5 6.5 0 0 0 11.5 21H14a5 5 0 0 0 5-5c0-3.5-3-5-5.5-5S11 9.5 11 7V2"/><path d="M14 11c2 0 3 1 3 3"/>',
    kidney: '<path d="M15 3c-3 0-5.5 2.2-5.5 5.3 0 1.6 1.1 2.2 1.1 3.7s-1.1 2-1.1 3.7C9.5 18.8 12 21 15 21s5.5-4 5.5-9S18 3 15 3z"/><path d="M10.6 12H7a2 2 0 0 0-2 2v8"/>',
    brain: '<path d="M12 5a3 3 0 1 0-6 .1 4 4 0 0 0-2.5 5.8 4 4 0 0 0 .6 6.6A4 4 0 1 0 12 18z"/><path d="M12 5a3 3 0 1 1 6 .1 4 4 0 0 1 2.5 5.8 4 4 0 0 1-.6 6.6A4 4 0 1 1 12 18z"/><path d="M12 5v13"/><path d="M8 9.5a2.5 2.5 0 0 0 2 1M16 9.5a2.5 2.5 0 0 1-2 1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.6 1.6 0 0 0 5.9 21h12.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3"/><path d="M7 15h10"/>',
    bone: '<path d="M17 10c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-7 7c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5z"/>',
    layers: '<path d="m12 3 9.5 4.8L12 12.6 2.5 7.8z"/><path d="m2.5 12.2 9.5 4.8 9.5-4.8"/><path d="m2.5 16.4 9.5 4.8 9.5-4.8"/>',
    ribbon: '<path d="M12 3a3.5 3.5 0 0 0-3.5 3.5c0 2.8 3.5 6.5 3.5 6.5s3.5-3.7 3.5-6.5A3.5 3.5 0 0 0 12 3z"/><path d="M10 11 5.5 21l3-1.2L10.2 22 12 17"/><path d="M14 11l4.5 10-3-1.2-1.7 2.2-1.8-5"/>',
    venus: '<circle cx="12" cy="9" r="6"/><path d="M12 15v7M9 19h6"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.3-4.3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    patient: '<path d="M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3"/><rect x="8" y="2" width="8" height="3" rx="1"/><circle cx="12" cy="11" r="2.5"/><path d="M8 18a4 4 0 0 1 8 0"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-8"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M10 2h4"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h6"/>',
    star: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    microscope: '<path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  };

  // Ícono de cada sistema (los síndromes heredan el de su sistema).
  const SISTEMA = {
    "exploracion-general": "stethoscope", torax: "lungs", cardiovascular: "heart", abdomen: "stomach",
    genitourinario: "kidney", nervioso: "brain", "cabeza-cuello": "eye", endocrino: "flask",
    musculoesqueletico: "bone", piel: "layers", mama: "ribbon", "genitales-femeninos": "venus",
  };

  const svg = (name, cls = "") =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.clipboard}</svg>`;
  // Tile cuadrado para tarjetas y encabezados.
  const tile = (name, cls = "") => `<div class="ico-tile ${cls}">${svg(name)}</div>`;
  const sistema = id => SISTEMA[id] || "clipboard";

  return { svg, tile, sistema };
})();
