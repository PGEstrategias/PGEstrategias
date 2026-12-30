/* Cotizaciones de XV años de PG Event Films.
   Precios y entregables: los mismos de components/bodas/Pricing.tsx
   (Esencia y Eterna), con el lenguaje adaptado a una quinceañera.
   Aquí la invitación Básica va de regalo en los dos paquetes (en la página
   pública, Esencia solo tiene 50% de descuento).
   Si cambia un precio allá, cambia aquí. Precios en MXN, sin IVA. */

export type Bloque = { titulo: string; cifra?: string; items: { t: string; d?: string; extra?: boolean }[] };

export type Cotizacion = {
  id: "esencia" | "eterna";
  nombre: string;
  linea: string;
  precio: number;
  equipo: string;
  cifras: { n: string; u: string; t: string }[];
  bloques: Bloque[];
  invitacion: { titulo: string; texto: string };
};

/* Datos del evento. El nombre del cliente no va aquí (el repositorio es
   público): se agrega al generar el PDF con cotizacion-a-pdf.py. */
export const EVENTO = {
  emision: "30 de diciembre de 2026",
  fecha: "27 de agosto de 2027",
  lugar: "Ex Hacienda San Bartolo",
  finiquito: "7 de agosto de 2027",
};

/* WhatsApp de PG Estrategias (el mismo de lib/site.ts). */
export const WHATSAPP = { numero: "522218417356", texto: "221 841 7356" };

export const IVA = 0.16;
export const pesos = (n: number) =>
  "$" + n.toLocaleString("es-MX", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const COTIZACIONES: Record<Cotizacion["id"], Cotizacion> = {
  esencia: {
    id: "esencia",
    nombre: "Esencia",
    linea: "La ceremonia y la fiesta, completas.",
    precio: 32000,
    equipo: "1 videógrafo + 1 camarógrafo",
    cifras: [
      { n: "15", u: "min", t: "Película, hasta" },
      { n: "120", u: "seg", t: "Cineminuto, hasta" },
      { n: "400", u: "fotos", t: "Profesionales" },
    ],
    bloques: [
      {
        titulo: "Cobertura",
        items: [
          { t: "Ceremonia completa" },
          { t: "Fiesta completa", d: "Entrada, vals, brindis, baile y pista." },
        ],
      },
      {
        titulo: "Video",
        items: [
          { t: "Película de hasta 15 minutos", d: "Las mejores tomas de la noche, con color y ritmo de cine." },
          { t: "Cineminuto de hasta 120 segundos", d: "Listo para compartir con familia y amigos." },
        ],
      },
      {
        titulo: "Fotografía",
        items: [
          { t: "400 fotografías profesionales" },
          { t: "1 sesión de fotos familiar" },
          { t: "Sesión first look", d: "La primera vez que su familia la ve lista." },
        ],
      },
      {
        titulo: "Equipo y producción",
        items: [
          { t: "1 videógrafo y 1 camarógrafo" },
          { t: "Staff de producción" },
          { t: "Equipo de alta gama, calidad cine" },
          { t: "Tomas aéreas e iluminación profesional" },
        ],
      },
    ],
    invitacion: {
      titulo: "Invitación digital de regalo",
      texto: "Paquete Básico, con valor de $2,999: página con fotos, historia, música, mapas y código de vestimenta; confirmaciones ordenadas en Excel y pase digital. Lista para enviarla por correo o WhatsApp.",
    },
  },
  eterna: {
    id: "eterna",
    nombre: "Eterna",
    linea: "Desde que se arregla hasta el último baile.",
    precio: 47300,
    equipo: "2 videógrafos + 1 camarógrafo",
    cifras: [
      { n: "15", u: "min", t: "Película, hasta" },
      { n: "120", u: "seg", t: "Cineminuto, hasta" },
      { n: "500", u: "fotos", t: "Profesionales" },
    ],
    bloques: [
      {
        titulo: "Cobertura",
        items: [
          { t: "Get ready", d: "Peinado, maquillaje, vestido y los nervios de antes.", extra: true },
          { t: "Ceremonia completa" },
          { t: "Fiesta completa", d: "Entrada, vals, brindis, baile y pista." },
        ],
      },
      {
        titulo: "Video",
        items: [
          { t: "Película de hasta 15 minutos", d: "Las mejores tomas de la noche, con color y ritmo de cine." },
          { t: "Cineminuto de hasta 120 segundos", d: "Listo para compartir con familia y amigos." },
        ],
      },
      {
        titulo: "Fotografía",
        items: [
          { t: "500 fotografías profesionales", extra: true },
          { t: "Photobook impreso", extra: true },
          { t: "1 sesión de fotos familiar" },
          { t: "Sesión first look", d: "La primera vez que su familia la ve lista." },
        ],
      },
      {
        titulo: "Equipo y producción",
        items: [
          { t: "2 videógrafos y 1 camarógrafo", d: "Uno sigue a la quinceañera y el otro a su familia e invitados.", extra: true },
          { t: "Staff de producción" },
          { t: "Equipo de alta gama, calidad cine" },
          { t: "Tomas aéreas e iluminación profesional" },
        ],
      },
    ],
    invitacion: {
      titulo: "Invitación digital de regalo",
      texto: "Paquete Básico, con valor de $2,999: página con fotos, historia, música, mapas y código de vestimenta; confirmaciones ordenadas en Excel y pase digital. Lista para enviarla por correo o WhatsApp.",
    },
  },
};

export const COMPARATIVA: [string, string, string][] = [
  ["Videógrafos", "1", "2"],
  ["Camarógrafo", "1", "1"],
  ["Get ready", "No incluido", "Incluido"],
  ["Ceremonia y fiesta", "Completas", "Completas"],
  ["Película", "Hasta 15 min", "Hasta 15 min"],
  ["Cineminuto", "Hasta 120 seg", "Hasta 120 seg"],
  ["Fotografías", "400", "500"],
  ["Photobook impreso", "No incluido", "Incluido"],
  ["Invitación digital Básica", "De regalo", "De regalo"],
];
