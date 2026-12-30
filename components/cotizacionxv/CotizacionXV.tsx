import Logo from "@/components/Logo";
import { PROCESO } from "@/components/eventfilms/data";
import WhatsAppIcon from "@/components/bodas/WhatsAppIcon";
import { EMAIL, GOLD, MARCA_LABEL } from "@/components/bodas/contacto";
import { COMPARATIVA, COTIZACIONES, EVENTO, IVA, WHATSAPP, pesos, type Cotizacion } from "./datos";
import s from "./cotizacion.module.css";

const BODA = "https://myweddingbook.vercel.app/";
const IMG = "/cotizacionxv";

/* eslint-disable @next/next/no-img-element */
export default function CotizacionXV({ c }: { c: Cotizacion }) {
  const iva = c.precio * IVA;
  const otra = COTIZACIONES[c.id === "esencia" ? "eterna" : "esencia"];
  const mitad = (c.precio + iva) / 2;
  const wa = `https://wa.me/${WHATSAPP.numero}?text=${encodeURIComponent(
    `Hola, me interesa el paquete ${c.nombre} (${pesos(c.precio)} MXN + IVA) para los XV años del ${EVENTO.fecha}.`,
  )}`;

  return (
    <main className={s.root}>
      {/* Portada */}
      <section className={s.portada}>
        <img src={`${IMG}/portada.jpg`} alt="" className={s.portadaFoto} />
        <div className={s.portadaVelo} />
        <header className={s.barra}>
          <Logo size={30} tone="cream" accent={GOLD} label={MARCA_LABEL} />
          <span>{EVENTO.emision}</span>
        </header>
        <div className={s.portadaTexto}>
          <p className={s.sub}>Cotización de video y foto para XV años</p>
          <h1>{c.nombre}</h1>
          <p className={s.linea}>{c.linea}</p>
          <p className={s.precio}>
            {pesos(c.precio)} <small>MXN + IVA</small>
          </p>
          <a href={wa} className={`${s.btn} ${s.web}`}>
            <WhatsAppIcon /> Apartar mi fecha
          </a>
        </div>
        <dl className={s.evento}>
          <div><dt data-cliente>Evento</dt><dd>XV años</dd></div>
          <div><dt>Fecha</dt><dd>{EVENTO.fecha}</dd></div>
          <div><dt>Lugar</dt><dd>{EVENTO.lugar}</dd></div>
        </dl>
      </section>

      {/* Desglose */}
      <section className={`${s.sec} ${s.claro}`}>
        <div className={s.caja}>
          <h2>Todo lo que incluye</h2>
          <div className={s.cifras}>
            {c.cifras.map((x) => (
              <p key={x.t}>
                <span>{x.t}</span>
                <b>{x.n}</b> <i>{x.u}</i>
              </p>
            ))}
          </div>
          <div className={s.bloques}>
            {c.bloques.map((b) => (
              <div key={b.titulo} className={s.bloque}>
                <h3>{b.titulo}</h3>
                <ul>
                  {b.items.map((i) => (
                    <li key={i.t}>
                      <strong>{i.t}</strong>
                      {i.extra && <em>Solo en Eterna</em>}
                      {i.d && <span>{i.d}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inversión */}
      <section className={`${s.sec} ${s.oscuro}`}>
        <div className={s.caja}>
          <h2>Inversión</h2>
          <table className={s.total}>
            <tbody>
              <tr><th>Paquete {c.nombre} para XV años</th><td>{pesos(c.precio)}</td></tr>
              <tr><th>{c.invitacion.titulo}</th><td>{c.id === "eterna" ? "Incluida" : "Opcional"}</td></tr>
              <tr><th>IVA (16%)</th><td>{pesos(iva)}</td></tr>
              <tr><th>Total con IVA</th><td>{pesos(c.precio + iva)} <small>MXN</small></td></tr>
            </tbody>
          </table>

          <h3 className={s.h3}>{c.nombre} frente a {otra.nombre}</h3>
          <table className={s.comp}>
            <thead>
              <tr>
                <td />
                <th className={c.id === "esencia" ? s.act : undefined}>Esencia</th>
                <th className={c.id === "eterna" ? s.act : undefined}>Eterna</th>
              </tr>
            </thead>
            <tbody>
              {[...COMPARATIVA, ["Precio, sin IVA", pesos(COTIZACIONES.esencia.precio), pesos(COTIZACIONES.eterna.precio)]].map(([t, a, b]) => (
                <tr key={t}>
                  <th>{t}</th>
                  <td className={c.id === "esencia" ? s.act : undefined}>{a}</td>
                  <td className={c.id === "eterna" ? s.act : undefined}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a href={`/cotizacionxv/${otra.id}`} className={`${s.liga} ${s.web}`}>Ver la cotización de {otra.nombre}</a>
        </div>
      </section>

      {/* Trabajo: boda */}
      <section className={`${s.sec} ${s.noche}`}>
        <div className={s.caja}>
          <h2>Así entregamos un evento</h2>
          <p className={s.intro}>
            Marlene y Rahul celebraron dos días de boda en Puebla. Su película y sus 418 fotos viven en una
            página propia, lista para ver y compartir.
          </p>
          <a href={BODA} target="_blank" rel="noopener noreferrer" className={s.marco}>
            <img src={`${IMG}/boda-coleccion.jpg`} alt="Página de la boda de Marlene y Rahul, con su película en dos episodios y su galería" />
          </a>
          <div className={s.par}>
            <img src={`${IMG}/boda-novios.jpg`} alt="Los novios celebrando en la pista" loading="eager" />
            <img src={`${IMG}/boda-fiesta.jpg`} alt="Fila de invitados bailando con confeti en el piso" loading="eager" />
          </div>
          <a href={BODA} target="_blank" rel="noopener noreferrer" className={s.liga}>Ver el trabajo completo: myweddingbook.vercel.app</a>
        </div>
      </section>

      {/* Trabajo: invitación */}
      <section className={`${s.sec} ${s.rubor}`}>
        <div className={s.caja}>
          <h2>La invitación de Fatima</h2>
          <p className={s.intro}>
            Un sobre que se abre con un toque, una portada con su tema, cuenta regresiva y confirmación de
            asistencia desde el celular.
          </p>
          <div className={s.telefonos}>
            {[
              ["invitacion-sobre", "El sobre", "Sobre azul cerrado con un sello rojo que dice XV"],
              ["invitacion-portada", "La portada", "Portada con una rosa bajo cristal, el nombre Fatima y la cuenta regresiva"],
              ["invitacion-confirmar", "La confirmación", "Formulario para confirmar asistencia"],
            ].map(([f, t, alt]) => (
              <figure key={f}>
                <img src={`${IMG}/${f}.jpg`} alt={alt} />
                <figcaption>{t}</figcaption>
              </figure>
            ))}
          </div>
          <div className={s.oferta}>
            <h3>{c.invitacion.titulo}</h3>
            <p>{c.invitacion.texto}</p>
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className={`${s.sec} ${s.oscuro} ${s.cierre}`}>
        <div className={s.caja}>
          <h2>Cómo trabajamos</h2>
          <ol className={s.pasos}>
            {PROCESO.map((p) => (
              <li key={p.titulo}><h3>{p.titulo}</h3><p>{p.titulo === "Entregamos" ? "Tu película, tu cineminuto y tus fotos." : p.texto}</p></li>
            ))}
          </ol>
          <h2>Aparta tu fecha</h2>
          <dl className={s.cond}>
            <div><dt>Anticipo del 50%</dt><dd>{pesos(mitad)}</dd><dd>Con IVA, para apartar la fecha.</dd></div>
            <div><dt>Finiquito</dt><dd>{pesos(mitad)}</dd><dd>Con IVA, 20 días antes del evento: a más tardar el {EVENTO.finiquito}.</dd></div>
            <div><dt>Entrega del video</dt><dd>3 meses aprox.</dd><dd>Después del evento.</dd></div>
          </dl>
          <p className={s.intro}>Escríbenos para confirmar disponibilidad y apartar el {EVENTO.fecha}.</p>
          <a href={wa} className={s.btn}><WhatsAppIcon /> WhatsApp {WHATSAPP.texto}</a>
          <p className={s.pie}>{EMAIL} · pgestrategias.com/eventfilms</p>
        </div>
      </section>
    </main>
  );
}
