"use client";
import React from "react";
import { motion } from "framer-motion";
import { whatsappUrl } from "@/components/bodas/contacto";

const GOLD = "#D2AE6D";

type Paquete = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  badge?: string;
  /* Nota corta de cobertura: sólo la traen los paquetes que especifican
     equipo de grabación. */
  cobertura?: string;
  heredado?: string;
  features: string[];
  bonus?: string[];
};

const paquetes: Paquete[] = [
  {
    id: "momentos",
    title: "Momentos",
    subtitle: "Los momentos que importan",
    price: "$4,000",
    features: ["Video de 2 minutos con los mejores momentos"],
  },
  {
    id: "parasiempre",
    title: "Para siempre",
    subtitle: "Cobertura completa de tu boda",
    price: "$8,500",
    features: [
      "100–120 fotografías editadas",
      "Video principal de 4–6 min",
      "4 videos cortos para redes sociales",
      "Entrevistas a invitados en vivo",
      "Cobertura total: ceremonia y recepción",
      "Archivos originales incluidos",
    ],
  },
  {
    id: "esencia",
    title: "Esencia",
    subtitle: "Ceremonia y fiesta, completas",
    price: "$32,000",
    cobertura: "1 videógrafo + 1 camarógrafo",
    features: [
      "Cobertura total del evento: ceremonia y fiesta",
      "Cineminuto de hasta 120 segundos",
      "Video cinematográfico largo de hasta 15 minutos",
      "400 fotografías profesionales",
      "1 sesión de fotos familiar",
      "Sesión de fotos first look",
      "Staff de producción",
      "Equipo de alta gama calidad cine",
      "Tomas aéreas e iluminación profesional",
    ],
  },
  {
    id: "eterna",
    title: "Eterna",
    subtitle: "Desde el get ready hasta el último baile",
    price: "$47,300",
    badge: "Mayor cobertura",
    cobertura: "2 videógrafos + 1 camarógrafo",
    heredado: "Todo lo del paquete Esencia, más:",
    features: [
      "Get ready: cobertura de la preparación de los novios",
      "2 videógrafos y 1 camarógrafo",
      "500 fotografías profesionales",
      "Photobook impreso",
    ],
    bonus: ["Invitaciones digitales de regalo, vía email o WhatsApp"],
  },
];

function Check() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className="shrink-0 mt-[7px]"
      aria-hidden
    >
      <path
        d="M2 6l3 3 5-5"
        stroke={GOLD}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden
    >
      <path d="M23 7l-7 5 7 5V7z" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );
}

export default function BodasPricing() {
  return (
    <section id="paquetes" className="bodas-dark py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bodas-rule" />

      <div className="bodas-container">
        <div className="text-center mb-16">
          <p className="bodas-label mb-5">Paquetes</p>
          <h2 className="bodas-title">
            Cuatro formas de <span className="bodas-em">contar tu historia</span>
          </h2>
          <p className="bodas-subtitle mx-auto mt-6">
            Paquetes de boda, de la pieza para redes a la cobertura de cine. Para
            XV años, brindis, bautizos y otros eventos armamos la cobertura a la
            medida de tu celebración.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto items-start">
          {paquetes.map((p, i) => {
            const destacado = !!p.badge;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative overflow-hidden h-full flex flex-col"
                style={{
                  border: destacado
                    ? "1px solid rgba(210,174,109,0.5)"
                    : "1px solid rgba(247,243,238,0.1)",
                  background: destacado
                    ? "linear-gradient(160deg, rgba(210,174,109,0.1) 0%, #201D19 55%)"
                    : "#201D19",
                }}
              >
                {destacado && (
                  <div
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px bodas-rule"
                  />
                )}

                <div className="p-8 md:p-10 flex flex-col h-full">
                  {/* Encabezado */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="bodas-heading text-4xl md:text-5xl mb-1.5">
                        {p.title}
                      </h3>
                      <p
                        className="font-body text-[13px]"
                        style={{ color: "rgba(247,243,238,0.48)" }}
                      >
                        {p.subtitle}
                      </p>
                    </div>
                    {p.badge && (
                      <span
                        className="font-body text-[10px] uppercase tracking-[0.16em] px-3 py-1.5 whitespace-nowrap"
                        style={{
                          color: GOLD,
                          background: "rgba(210,174,109,0.12)",
                          border: "1px solid rgba(210,174,109,0.4)",
                        }}
                      >
                        {p.badge}
                      </span>
                    )}
                  </div>

                  {/* Precio */}
                  <div
                    className="mb-6 pb-6"
                    style={{ borderBottom: "1px solid rgba(247,243,238,0.12)" }}
                  >
                    <p
                      className="bodas-heading text-5xl md:text-6xl leading-none"
                      style={{ color: GOLD }}
                    >
                      {p.price}
                      <span
                        className="font-body text-base ml-2"
                        style={{ color: "rgba(247,243,238,0.66)" }}
                      >
                        MXN
                      </span>
                    </p>
                  </div>

                  {/* Cobertura — sólo en los paquetes que declaran equipo */}
                  {p.cobertura && (
                  <div
                    className="flex items-center gap-3 px-4 py-3 mb-7"
                    style={{
                      background: destacado
                        ? "rgba(210,174,109,0.1)"
                        : "rgba(247,243,238,0.04)",
                      border: destacado
                        ? "1px solid rgba(210,174,109,0.3)"
                        : "1px solid rgba(247,243,238,0.08)",
                      color: destacado ? GOLD : "rgba(247,243,238,0.6)",
                    }}
                  >
                    <CameraIcon />
                    <span className="font-body text-[13px] font-medium">
                      {p.cobertura}
                    </span>
                  </div>
                  )}

                  {/* Entregables */}
                  {p.heredado && (
                    <p
                      className="font-body text-[13px] mb-5"
                      style={{ color: "rgba(247,243,238,0.5)" }}
                    >
                      {p.heredado}
                    </p>
                  )}

                  <ul className="flex flex-col gap-3.5 mb-8">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check />
                        <span
                          className="font-body text-[14px] leading-[1.75]"
                          style={{ color: "rgba(247,243,238,0.78)" }}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {p.bonus && (
                    <div
                      className="px-5 py-4 mb-8"
                      style={{
                        background: "rgba(231,201,196,0.08)",
                        border: "1px solid rgba(231,201,196,0.22)",
                      }}
                    >
                      {p.bonus.map((b) => (
                        <p
                          key={b}
                          className="font-body text-[13px] leading-relaxed"
                          style={{ color: "rgba(247,243,238,0.82)" }}
                        >
                          <span style={{ color: "#E7C9C4" }}>De regalo · </span>
                          {b}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* CTA — pegado abajo */}
                  <a
                    href={whatsappUrl(
                      `Hola, me interesa el paquete ${p.title} (${p.price} MXN) para mi boda.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto w-full ${
                      destacado ? "bodas-btn-gold" : "bodas-btn-outline"
                    }`}
                  >
                    Reservar {p.title}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Promoción de invitaciones con cualquier paquete de video */}
        <motion.a
          href="/invitacionesdebodas"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 max-w-5xl mx-auto mt-8 px-6 md:px-8 py-6"
          style={{
            background: "linear-gradient(120deg, rgba(210,174,109,0.14) 0%, rgba(231,201,196,0.08) 100%)",
            border: "1px solid rgba(210,174,109,0.45)",
          }}
        >
          <span
            className="bodas-heading text-5xl md:text-6xl leading-none shrink-0"
            style={{ color: GOLD }}
          >
            50%
          </span>
          <span className="flex-1">
            <span
              className="block font-body text-[15px] md:text-[16px] font-medium mb-1"
              style={{ color: "rgba(247,243,238,0.92)" }}
            >
              de descuento en tus invitaciones digitales
            </span>
            <span
              className="block font-body text-[13px] leading-relaxed"
              style={{ color: "rgba(247,243,238,0.6)" }}
            >
              Al contratar cualquier paquete de video. En Eterna van de regalo.
            </span>
          </span>
          <span
            className="font-body text-[12px] uppercase tracking-[0.16em] shrink-0 transition-opacity group-hover:opacity-80"
            style={{ color: GOLD }}
          >
            Ver invitaciones →
          </span>
        </motion.a>

        {/* Nota de cobertura — breve y precisa */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center font-body text-[14px] max-w-2xl mx-auto mt-10 leading-relaxed"
          style={{ color: "rgba(247,243,238,0.48)" }}
        >
          En <span style={{ color: GOLD }}>Eterna</span> son dos personas
          grabando video al mismo tiempo: mientras una sigue a la novia, la otra
          está con el novio. Se cubren dos momentos a la vez y no se pierde nada.
        </motion.p>
      </div>
    </section>
  );
}
