import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventShell from "@/components/eventfilms/EventShell";
import CotizacionXV from "@/components/cotizacionxv/CotizacionXV";
import { COTIZACIONES, type Cotizacion } from "@/components/cotizacionxv/datos";

type Props = { params: { paquete: string } };

const buscar = (id: string): Cotizacion | undefined =>
  Object.values(COTIZACIONES).find((c) => c.id === id);

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(COTIZACIONES).map((paquete) => ({ paquete }));
}

/* Cotización privada: se comparte por enlace, fuera de buscadores. */
export function generateMetadata({ params }: Props): Metadata {
  const c = buscar(params.paquete);
  const title = `Cotización XV años · ${c?.nombre ?? ""} | PG Event Films`;
  const description = "Video y foto para XV años en Puebla.";
  return {
    title,
    description,
    robots: { index: false, follow: false, nocache: true },
    openGraph: { title, description, type: "website", locale: "es_MX", siteName: "PG Event Films", images: ["/cotizacionxv/boda-coleccion.webp"] },
  };
}

export default function Page({ params }: Props) {
  const c = buscar(params.paquete);
  if (!c) notFound();
  return (
    <EventShell>
      <CotizacionXV c={c} />
    </EventShell>
  );
}
