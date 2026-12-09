/**
 * Artículo: "Cuánto cuesta bordar un logo".
 * Diseño: estilo editorial tipo Pixartprinting (mismo que "Bordado vs
 * serigrafía", 7 dic 2026): fondo blanco, texto negro, jerarquía por tamaño
 * y peso, "Guías · 4 min" con reloj, H1 extragrande, hero, índice
 * "Contenido" con enlaces subrayados, tabla de resumen de costos y FAQ con
 * pregunta en negrita.
 * El cierre va por WhatsApp (el formulario no admite archivos) con texto
 * prellenado, para que cada cotización que nazca del artículo llegue
 * identificada.
 * Precios verificados con Firma (Paty, vía Fernando, 9 dic 2026): logo
 * básico bordado en camisa $80 MXN por pieza; digitalización $400 por
 * diseño, pago único; entrega 1 a 3 días según el pedido; urgente al día
 * siguiente; bordado sin pedido mínimo. La serigrafía es desde 12 piezas
 * (dato ya publicado en la guía anterior). No se afirma que Firma borde
 * gorras: ese dato no está confirmado.
 */
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, MessageCircle } from "lucide-react";
import { HERO_IMAGE, ICON_PRECIO, ICON_TIEMPO } from "./blogCuantoCuestaBordarUnLogo.assets";

const officialLogo = "/media/logo-firma-bordados.jpeg";
const articleUrl = "https://firmabordados.com/blog/cuanto-cuesta-bordar-un-logo/";
const articleTitle = "Cuánto cuesta bordar un logo | Firma Bordados";
const articleDescription =
  "Bordar un logo básico en camisa cuesta $80 por pieza, con digitalización de $400 por diseño. Entrega de 1 a 3 días, sin pedido mínimo. Firma Bordados, Piedras Negras.";
const articleWhatsAppUrl =
  "https://wa.me/5218787880735?text=Hola%2C%20le%C3%AD%20la%20gu%C3%ADa%20de%20cu%C3%A1nto%20cuesta%20bordar%20un%20logo%20y%20quiero%20cotizar";

// Meta Pixel (334567527292787): Lead cuando el visitante inicia contacto por WhatsApp.
function trackMetaLead() {
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  fbq?.("track", "Lead");
}

const toc = [
  ["El precio de referencia", "#precio"],
  ["La digitalización: un solo pago por diseño", "#digitalizacion"],
  ["Resumen de costos", "#resumen"],
  ["Tiempos de entrega", "#tiempos"],
  ["¿Hay pedido mínimo?", "#minimo"],
  ["Cómo pedir tu cotización", "#cotizar"],
  ["Preguntas frecuentes", "#preguntas"],
];

const costRows: [string, string][] = [
  ["Bordado de logo básico en camisa", "$80 por pieza"],
  ["Digitalización del diseño", "$400 por diseño, pago único"],
  ["Entrega normal", "1 a 3 días, según el pedido"],
  ["Servicio urgente", "Al día siguiente"],
  ["Pedido mínimo de bordado", "Sin mínimo"],
];

const faqs: [string, string][] = [
  [
    "¿El bordado se cobra por pieza o por diseño?",
    "Por pieza: $80 por un logo básico en camisa. La digitalización es aparte: $400 por diseño, y se paga una sola vez por ese diseño.",
  ],
  [
    "¿Cuánto tarda un pedido?",
    "Para un logo básico, de 1 a 3 días según el pedido. Si lo necesitas urgente, hay servicio para el día siguiente.",
  ],
  [
    "¿Puedo pedir una sola pieza bordada?",
    "Sí. El bordado no tiene pedido mínimo.",
  ],
  [
    "¿Qué necesito para cotizar?",
    "El logo en archivo digital y cuántas piezas necesitas, por talla si ya las tienes. La prenda la ponemos nosotros: se elige de los catálogos de marcas.",
  ],
  [
    "¿La digitalización es obligatoria?",
    "Sí. Sin ese paso no hay bordado: el archivo de digitalización le indica a la máquina dónde va cada puntada. Se cobra una sola vez por diseño.",
  ],
  [
    "¿Mi logo sirve para bordado?",
    "Si es un logo simple, de líneas claras y colores planos, sí. Si trae letra muy chica, líneas muy delgadas o degradados, conviene revisarlo antes: mándanos el archivo y te decimos.",
  ],
];

export default function BlogCuantoCuestaBordarUnLogo() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.title = articleTitle;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) meta.setAttribute("content", articleDescription);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", articleUrl);

    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      <a className="skip-link" href="#articulo-cuanto-cuesta-bordar-un-logo">
        Saltar al artículo
      </a>
      <header className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-white">
        <div className="h-2 bg-[#0d4c9e]" />
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-5 px-5 py-4 lg:px-10">
          <a href="/" className="group flex items-center gap-3" aria-label="Volver al inicio de Firma Bordados">
            <span className="flex h-11 w-13 items-center justify-center rounded-md bg-white p-0.5 shadow-[0_4px_14px_rgba(19,58,121,0.14)] transition-transform duration-200 group-hover:scale-105">
              <img src={officialLogo} alt="Logo oficial de Firma Bordados" className="h-full w-full object-contain" />
            </span>
            <span className="leading-none">
              <strong className="block font-display text-[0.93rem] font-bold tracking-[0.12em] text-[#163c79]">FIRMA</strong>
              <span className="mt-0.5 block text-[0.62rem] font-bold tracking-[0.29em] text-[#df2b2c]">BORDADOS</span>
            </span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-[#cbd8eb] px-4 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#123d80] transition-colors hover:border-[#0d4c9e] hover:bg-[#edf4ff]"
          >
            <ArrowLeft size={15} /> Volver al sitio
          </a>
        </div>
        <div className="h-[10px] w-full bg-[#f0f0f0]" aria-hidden="true">
          <div className="h-full bg-[#df2b2c] transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      <main id="articulo-cuanto-cuesta-bordar-un-logo" tabIndex={-1} className="mx-auto max-w-[1120px] px-5 py-10 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="flex items-center gap-2 text-base font-bold uppercase tracking-wide text-black">
            Guías <Clock3 size={18} aria-label="Tiempo de lectura" /> <span className="font-normal normal-case tracking-normal">4 min</span>
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-black sm:text-5xl">
            Cuánto cuesta bordar un logo
          </h1>
          <p className="mt-4 text-base font-bold text-black">Firma Bordados</p>

          <figure className="mt-8">
            <img
              src={HERO_IMAGE}
              alt="Máquina de bordar industrial cosiendo un logo en una camisa de trabajo, mientras una persona revisa la prenda bordada terminada"
              className="aspect-[3/1] w-full object-cover"
            />
            <figcaption className="mt-2 text-xs text-[#666]">Ilustración editorial.</figcaption>
          </figure>

          <nav className="mt-10" aria-label="Contenido del artículo">
            <p className="text-lg text-black">Contenido</p>
            <ul className="mt-3 space-y-2">
              {toc.map(([label, href]) => (
                <li key={href} className="flex gap-2 text-[17px] leading-7 text-black">
                  <span aria-hidden="true">•</span>
                  <a href={href} className="underline decoration-black decoration-[3px] underline-offset-4 hover:text-[#df2b2c] hover:decoration-[#df2b2c]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-10 text-[17px] leading-7 text-black">
            Si tu empresa necesita uniformes con el logo, la primera pregunta es cuánto cuesta. Aquí está el precio de referencia de Firma
            Bordados, sin vueltas: lo que se cobra por pieza, lo que se cobra una sola vez por diseño y en cuánto tiempo queda.
          </p>
          <p className="mt-4 text-[17px] leading-7 text-black">
            Un logo básico bordado en una camisa cuesta <strong>$80 por pieza</strong>. La digitalización del diseño cuesta{" "}
            <strong>$400 y se paga una sola vez por diseño</strong>. La entrega normal es de <strong>1 a 3 días</strong>, y si urge, hay
            servicio para el día siguiente. Y el bordado <strong>no tiene pedido mínimo</strong>: puedes pedir desde una pieza.
          </p>

          <section id="precio" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">El precio de referencia</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El precio de referencia es para un logo básico: un logo simple, de líneas claras y colores planos, bordado en una camisa de
              trabajo. Ese es el caso más común cuando una empresa uniforma a su equipo.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Si el diseño es más grande o trae mucho detalle, lleva más puntadas, y eso influye en el tiempo de producción y en el costo.
              En ese caso el precio se define con el diseño en mano: mándanos el archivo y te decimos cuánto cuesta antes de que pidas.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Y hay algo que vale más que el precio por pieza: la durabilidad. El bordado queda cosido a la prenda, aguanta lavados
              frecuentes y uso diario, y el logo sigue ahí meses después. Una prenda que hay que reponer cada pocos meses termina costando
              más que una bien bordada.
            </p>
          </section>

          <section id="digitalizacion" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">La digitalización: un solo pago por diseño</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Antes de bordar, el logo se digitaliza: un especialista lo convierte en un archivo de producción que le indica a la máquina
              dónde va cada puntada, en qué dirección y con qué color de hilo. Sin ese paso no hay bordado, y la calidad de la
              digitalización se nota en el resultado final.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La digitalización cuesta <strong>$400 por diseño y se paga una sola vez</strong>, no por pieza. Si después pides más piezas
              con el mismo diseño, solo pagas el bordado por pieza: el archivo ya está hecho.
            </p>
          </section>

          <section id="resumen" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Resumen de costos</h2>
            {/* Tabla de 2 columnas en escritorio */}
            <div className="mt-6 hidden md:block">
              <table className="w-full border-collapse text-[15px] leading-6 text-black">
                <thead>
                  <tr className="bg-[#f2f2f2] text-left">
                    <th scope="col" className="w-[55%] px-3 py-3 font-bold">Concepto</th>
                    <th scope="col" className="w-[45%] px-3 py-3 font-bold">Costo / tiempo</th>
                  </tr>
                </thead>
                <tbody>
                  {costRows.map(([label, value], i) => (
                    <tr key={label} className={i % 2 === 1 ? "bg-[#fafafa]" : "bg-white"}>
                      <th scope="row" className="border-t border-[#e5e5e5] px-3 py-3 text-left font-bold align-top">{label}</th>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Misma tabla apilada en móvil: sin desplazamiento horizontal */}
            <div className="mt-6 space-y-4 md:hidden">
              {costRows.map(([label, value]) => (
                <div key={label} className="overflow-hidden rounded-lg border border-[#e5e5e5]">
                  <p className="bg-[#f2f2f2] px-3 py-2 text-[15px] font-bold leading-6 text-black">{label}</p>
                  <div className="px-3 py-3 text-[15px] leading-6 text-black">
                    <p>{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-4">
              <figure className="w-[150px] rounded-xl border border-[#e5e5e5] bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
                <img src={ICON_PRECIO} alt="Icono de etiqueta de precio" className="mx-auto h-[105px] w-[105px] object-contain" />
                <figcaption className="mt-2 text-center text-[13px] text-[#666]">Precio por pieza</figcaption>
              </figure>
              <figure className="w-[150px] rounded-xl border border-[#e5e5e5] bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
                <img src={ICON_TIEMPO} alt="Icono de calendario con reloj para el tiempo de entrega" className="mx-auto h-[105px] w-[105px] object-contain" />
                <figcaption className="mt-2 text-center text-[13px] text-[#666]">Tiempo de entrega</figcaption>
              </figure>
            </div>
          </section>

          <section id="tiempos" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Tiempos de entrega</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El tiempo de entrega depende del pedido. Para un logo básico, la entrega normal es de <strong>1 a 3 días</strong>.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Si lo necesitas urgente, también hay servicio para el <strong>día siguiente</strong>. Los tiempos se confirman con el pedido,
              según la cantidad y la carga de trabajo.
            </p>
          </section>

          <section id="minimo" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">¿Hay pedido mínimo?</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Para bordado, <strong>no hay pedido mínimo</strong>. Puedes pedir desde una pieza: una sola camisa con tu logo, o la dotación
              completa del equipo.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El mínimo de 12 piezas es solo de serigrafía. Si solo necesitas unas cuantas piezas con tu logo, el bordado es la opción: no
              hay un mínimo que cumplir.
            </p>
          </section>

          <section id="cotizar" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Cómo pedir tu cotización</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              En Firma la prenda la ponemos nosotros: tú mandas el logo y la cantidad, y la prenda se elige de los catálogos de marcas:
              Dickies, M&O, BigBang y Soul & Blues.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">Te ahorra tiempo y ajustes si el archivo llega bien desde el principio:</p>
            <ul className="mt-2 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Manda el archivo original en formato vectorial (AI, EPS, SVG o PDF) si lo tienes. Si no, una imagen en alta resolución (PNG o JPG grande) sirve para empezar.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Evita capturas de pantalla o imágenes sacadas de redes sociales: vienen pequeñas y borrosas.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Indica los colores que quieres respetar, o dinos cuál es tu color corporativo.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Dinos dónde va el logo: pecho izquierdo, manga, espalda. El lugar cambia el tamaño.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Dinos cuántas piezas necesitas, por talla si ya las tienes.</span></li>
            </ul>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Si no tienes el archivo original, no te preocupes: mándanos lo que tengas y te decimos si se puede trabajar.
            </p>
          </section>

          <section id="preguntas" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Preguntas frecuentes</h2>
            {faqs.map(([q, a]) => (
              <div key={q} className="mt-5">
                <p className="text-[17px] font-bold leading-7 text-black">{q}</p>
                <p className="mt-1 text-[17px] leading-7 text-black">{a}</p>
              </div>
            ))}
          </section>

          <section className="mt-12">
            <h2 className="text-[28px] font-bold leading-tight text-black">Lo que sí te pedimos antes de cotizar</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Solo necesitamos dos cosas: el logo en archivo digital y cuántas piezas necesitas, por talla si ya las tienes. Con eso se arma
              la cotización.
            </p>
            <p className="mt-4 text-[17px] font-bold leading-7 text-black">
              Mándanos tu logo por WhatsApp al (878) 788-0735: revisamos el diseño y te decimos cuánto cuesta y en cuánto queda.
            </p>
            <a
              href={articleWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              onClick={trackMetaLead}
              className="mt-6 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-md bg-[#df2b2c] px-7 py-4 text-base font-bold text-white shadow-[0_10px_22px_rgba(223,43,44,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#c82021]"
            >
              Escríbenos por WhatsApp <MessageCircle size={19} />
            </a>
            <p className="mt-10 border-t border-[#e5e5e5] pt-6 text-sm text-[#666]">
              Firma Bordados — Uniformes y bordado para empresas, Piedras Negras.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-[#123d80] py-8 text-white/75">
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-4 px-5 text-xs sm:flex-row sm:items-center lg:px-10">
          <p>© {new Date().getFullYear()} Firma Bordados. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href="/" className="font-bold uppercase tracking-[0.11em] text-white/75 transition-colors hover:text-[#ffe584]">
              Volver al sitio
            </a>
            <a href="/privacidad/" className="font-bold uppercase tracking-[0.11em] text-white/75 transition-colors hover:text-[#ffe584]">
              Aviso de privacidad
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
