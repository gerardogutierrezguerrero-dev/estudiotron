/* Materias obligatorias de la Licenciatura en Medicina (plan 2024-2), semestres I–VI.
   Fuente: mapa curricular. Sin optativas.
   h: horas por semana. HC clase, HL laboratorio, HT taller, HPC práctica de campo, HCL clínica. cr: créditos.
   integradora: unidad de aprendizaje integradora (recuadro grueso en el mapa). */
window.MATERIAS = [
  { sem: 1, materias: [
    { n: "Anatomía General", h: { HC: 4, HL: 1, HT: 1 }, cr: 10 },
    { n: "Biología Molecular y Celular", h: { HC: 4, HL: 1, HT: 1 }, cr: 10 },
    { n: "Embriología", h: { HC: 3, HT: 2 }, cr: 8 },
    { n: "Terminología de la Salud", h: { HT: 2 }, cr: 2 },
    { n: "Comunicación Oral y Escrita", h: { HC: 1, HT: 2 }, cr: 4 },
    { n: "Desarrollo Humano", h: { HT: 4 }, cr: 4 },
    { n: "Histología", h: { HC: 3, HL: 2, HT: 2 }, cr: 10 },
  ] },
  { sem: 2, materias: [
    { n: "Anatomía Topográfica", h: { HC: 4, HL: 1, HT: 1 }, cr: 10 },
    { n: "Fisiología I", h: { HC: 3, HL: 2, HT: 2 }, cr: 10 },
    { n: "Bioquímica I", h: { HC: 3, HL: 1, HT: 1 }, cr: 8 },
    { n: "Neurociencias", h: { HC: 3, HT: 2 }, cr: 8 },
    { n: "Salud Pública", h: { HC: 2, HT: 2 }, cr: 6 },
  ] },
  { sem: 3, materias: [
    { n: "Microbiología Básica", h: { HC: 3, HL: 2 }, cr: 8 },
    { n: "Fisiología II", h: { HC: 4, HT: 2 }, cr: 10 },
    { n: "Introducción a la Práctica Clínica", h: { HT: 3, HCL: 3 }, cr: 6 },
    { n: "Bioquímica II", h: { HC: 3, HT: 2 }, cr: 8 },
    { n: "Inmunología Básica", h: { HC: 3, HL: 2 }, cr: 8 },
    { n: "Metodología de la Investigación Clínica y Bioestadística", h: { HC: 2, HT: 2 }, cr: 6 },
  ] },
  { sem: 4, materias: [
    { n: "Microbiología Médica", h: { HC: 3, HL: 2 }, cr: 8 },
    { n: "Fisiopatología y Propedéutica", h: { HC: 4, HT: 2, HCL: 2 }, cr: 12, integradora: true },
    { n: "Farmacología Básica", h: { HC: 3, HT: 2 }, cr: 8 },
    { n: "Patología I", h: { HC: 3, HL: 2 }, cr: 8 },
    { n: "Nutrición", h: { HC: 2, HT: 3 }, cr: 7 },
    { n: "Sexualidad Humana", h: { HT: 3 }, cr: 3 },
  ] },
  { sem: 5, materias: [
    { n: "Genética Humana", h: { HC: 2, HT: 2 }, cr: 6 },
    { n: "Integración Clínico-Básica", h: { HT: 3, HCL: 2 }, cr: 5, integradora: true },
    { n: "Farmacología Médica", h: { HC: 3, HT: 2 }, cr: 8 },
    { n: "Patología II", h: { HC: 3, HL: 2 }, cr: 8 },
    { n: "Medicina del Estilo de Vida", h: { HC: 2, HT: 4 }, cr: 8, integradora: true },
    { n: "Epidemiología Clínica", h: { HC: 2, HT: 2 }, cr: 6 },
    { n: "Psicología", h: { HC: 1, HT: 3 }, cr: 5 },
  ] },
  { sem: 6, materias: [
    { n: "Imagenología", h: { HC: 3, HCL: 2 }, cr: 8 },
    { n: "Dermatología", h: { HC: 3, HCL: 2 }, cr: 8 },
    { n: "Otorrinolaringología", h: { HC: 3, HCL: 2 }, cr: 8 },
    { n: "Reumatología", h: { HC: 2, HCL: 2 }, cr: 6 },
    { n: "Alergología", h: { HC: 2, HCL: 2 }, cr: 6 },
    { n: "Medicina Basada en Evidencias", h: { HC: 2, HT: 2 }, cr: 6 },
    { n: "Urología", h: { HC: 2, HCL: 2 }, cr: 6 },
  ] },
];
