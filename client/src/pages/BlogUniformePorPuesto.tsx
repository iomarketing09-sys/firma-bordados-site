/**
 * Artículo: "Qué uniforme lleva cada puesto de una maquiladora".
 * Diseño: estilo editorial tipo Pixartprinting (mismo formato del artículo
 * "Bordado vs serigrafía"): fondo blanco, texto negro, jerarquía por tamaño
 * y peso, "Guías · 8 min" con reloj, H1 extragrande, hero, índice
 * "Contenido" con enlaces subrayados, tablas comparativas y FAQ con
 * pregunta en negrita. El cierre va por WhatsApp (el formulario no admite
 * archivos) con texto prellenado, para que cada cotización que nazca del
 * artículo llegue identificada.
 * Texto base: propuesta de Claude (9 dic 2026), con la tabla comparativa
 * "La tela manda: planta vs. oficina" y el FAQ de reposición de la versión
 * anterior. La S535 / L535 queda listada como camisa industrial ligera,
 * sin asignarle caso de uso (la prescripción de Claude era criterio
 * editorial, no dato de catálogo).
 * Edición CMO (9 dic 2026): se borran § La tesis (pasa a cita destacada)
 * y la tabla "Por puesto, de un vistazo"; 5 iconos SVG por puesto, cita
 * destacada y diagrama de pesos de tela. Etiqueta de lectura "8 min".
 * Fotos de catálogo (5) pendientes: subir a client/public/media/
 * uniforme-por-puesto/ por git desde Xubuntu; los fragmentos TSX están
 * en el reporte de fotos (fotos-catalogo-uniforme-por-puesto-2026-12-09.md).
 * Fuentes: catálogos de Dickies, M&O Knits, BigBang y Soul & Blues
 * (investigación 9 dic 2026). Sin precios, sin recomendaciones atribuidas
 * a Firma: lo que se cita es lo que publican los catálogos de cada marca.
 */
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, MessageCircle } from "lucide-react";
import { HERO_IMAGE, IMG_TELAS, IMG_OVEROL, ICON_RECEPCION, ICON_PLANTA, ICON_MANTENIMIENTO, ICON_ALMACEN, ICON_SUPERVISION } from "./blogUniformePorPuesto.assets";

const officialLogo = "/media/logo-firma-bordados.jpeg";
const articleUrl = "https://firmabordados.com/blog/uniforme-por-puesto/";
const articleTitle = "Qué uniforme lleva cada puesto de una maquiladora | Firma Bordados";
const articleDescription =
  "Qué prenda y qué tela lleva cada puesto de una maquiladora: recepción, planta, mantenimiento, almacén y supervisión. Guía de Firma Bordados.";
const articleWhatsAppUrl =
  "https://wa.me/5218787880735?text=Hola%2C%20le%C3%AD%20la%20gu%C3%ADa%20de%20uniformes%20por%20puesto%20y%20quiero%20cotizar";

// Meta Pixel (334567527292787): Lead cuando el visitante inicia contacto por WhatsApp.
function trackMetaLead() {
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  fbq?.("track", "Lead");
}

const toc = [
  ["Recepción y ventas: la imagen es el trabajo", "#recepcion"],
  ["Planta y producción: la tela trabaja tanto como la persona", "#planta"],
  ["Mantenimiento: moverse y llevar las herramientas puestas", "#mantenimiento"],
  ["Almacén y logística: capas, frío y visibilidad", "#almacen"],
  ["Supervisión: distinguirse sin romper la identidad", "#supervision"],
  ["La tela manda", "#telas"],
  ["Modelos de catálogo por puesto", "#modelos"],
  ["Lo que los catálogos no prometen", "#lo-que-no-prometen"],
  ["Preguntas frecuentes", "#preguntas"],
  ["Cómo pedir tu cotización", "#cotizar"],
];

const telasRows: [string, string, string][] = [
  ["Tela principal", "Gabardina 65% poliéster / 35% algodón", "Popelina, Oxford o gabardina ligera"],
  ["Peso de la tela", "7.25 a 8.2 oz en pantalón; 5.25 oz en camisa", "3.6 a 4.25 oz en popelina; 4.5 a 5.3 oz en Oxford; 5.6 oz en gabardina ligera"],
  ["Corte", "Relaxed fit, pierna recta, pretina flexible", "Ajuste con pinzas o acinturado en dama; corte trasero largo en Oxford"],
  ["Refuerzos", "Bolsillos reforzados y de herramientas, doble rodilla, presillas tipo túnel", "Sin refuerzos: la prenda no los necesita"],
  ["Para moverse", "FLEX / stretch mecánico y ripstop contra desgarros", "Tela fresca y ligera; el movimiento no es el problema"],
  ["Ejemplo de modelo", "Dickies 874 / 874X, pantalón industrial LP70, BigBang Ultrón", "Dickies Oxford SS46 / SS36, BigBang Super Pop, Soul & Blues Oxford Italiano"],
];

const faqs: [string, string][] = [
  [
    "¿Qué tela aguanta más lavadas?",
    "La combinación que los catálogos describen para planta: gabardina gruesa, FLEX o ripstop, bolsillos reforzados y doble rodilla, para uso continuo y lavado frecuente. Ninguna marca publica un número de lavadas por modelo, así que ese dato no existe en catálogo: desconfía de quien te dé una cifra sin fuente.",
  ],
  [
    "¿Hay tallas para dama en planta?",
    "Algunas líneas sí traen corte para dama: blusas Dickies FS57 y Oxford Stretch S254 / L254, BigBang con pinzas en dama y los códigos B de Soul & Blues. Pero hay que confirmarlo modelo por modelo, porque no todas las prendas industriales traen su versión de dama.",
  ],
  [
    "¿El chaleco reflejante es equipo de protección?",
    "Si el análisis de riesgos del puesto establece que hace falta ropa con características de protección, esa ropa se considera equipo de protección personal según la NOM-017-STPS-2024, vigente desde septiembre de 2025. La especificación la define el área de Seguridad de tu empresa: el uniforme se pide con esa especificación en mano, no al revés.",
  ],
  [
    "¿Cómo sé si un modelo se podrá reponer meses después?",
    "Ningún catálogo lo garantiza. El pantalón Dickies 874 conserva su número de estilo en los catálogos de 2017, 2021, 2023 y 2024, pero el propio catálogo advierte que la disponibilidad está sujeta a cambios sin previo aviso. Antes de pedir, confirma el código vigente y la disponibilidad con tu proveedor.",
  ],
];

export default function BlogUniformePorPuesto() {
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
      <a className="skip-link" href="#articulo-uniforme-por-puesto">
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

      <main id="articulo-uniforme-por-puesto" tabIndex={-1} className="mx-auto max-w-[1120px] px-5 py-10 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="flex items-center gap-2 text-base font-bold uppercase tracking-wide text-black">
            Guías <Clock3 size={18} aria-label="Tiempo de lectura" /> <span className="font-normal normal-case tracking-normal">8 min</span>
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-black sm:text-5xl">
            Qué uniforme lleva cada puesto de una maquiladora
          </h1>
          <p className="mt-4 text-base font-bold text-black">Firma Bordados</p>

          <figure className="mt-8">
            <img
              src={HERO_IMAGE}
              alt="Cuatro trabajadores de una maquiladora con uniformes distintos: recepción con camisa Oxford clara, planta con camisa de trabajo oscura, mantenimiento con overol y almacén con chaleco reflejante"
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
            A Recursos Humanos de una maquiladora le toca el encargo: uniformar a toda la planta. Para simplificar, pide el mismo modelo para todos los
            puestos. El pedido llega completo, se reparte, y a las pocas semanas se ve el problema: en recepción la camisa se ve bien;
            en planta la misma camisa se acaba en las zonas de roce, los bolsillos no aguantan y el logo se maltrata. Mantenimiento no
            tiene dónde guardar las herramientas y en almacén pasan frío en la madrugada y calor al mediodía con la misma prenda.
          </p>
          <p className="mt-4 text-[17px] leading-7 text-black">
            El error no fue pedir mal el modelo: fue pedir un solo modelo. Cada puesto le pide algo distinto a la prenda, y la tela que
            en recepción se ve impecable en planta no dura un turno. Esta guía, pensada para empresas de Piedras Negras y Nava, recorre puesto por puesto qué prenda y qué tela conviene, con los modelos que publican en sus catálogos las marcas que trabajan los talleres de la región: Dickies, M&amp;O Knits, BigBang y Soul &amp; Blues.
          </p>

          <blockquote className="mt-10 border-l-4 border-[#df2b2c] pl-5 text-[26px] font-bold leading-snug text-black">
            El puesto define la prenda, no al revés.
          </blockquote>

          <section id="recepcion" className="scroll-mt-28">
            <h2 className="mt-12 flex items-center gap-3 text-[28px] font-bold leading-tight text-black">
              <img src={ICON_RECEPCION} alt="Icono de camisa Oxford" className="h-12 w-12 shrink-0 object-contain" />
              Recepción y ventas: la imagen es el trabajo
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              En recepción el uniforme es la primera impresión de la empresa: tela fresca, planchado fácil, corte limpio. Las telas son
              ligeras — popelina de 3.6 a 4.25 oz, Oxford de 4.5 a 5.3 oz y gabardina ligera de 5.6 oz — y el corte lleva pinzas o ajuste
              acinturado en dama. El logo va al pecho y se ve; la prenda no se lava a diario ni roza con maquinaria.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La polo es la otra opción de imagen. M&amp;O Knits es fabricante mayorista de playeras — polos, playeras y sudaderas —, no de camisas tejidas de
              trabajo: su papel es la polo para recepción o supervisión. Para planta pesada no es opción.
            </p>
          </section>

          <section id="planta" className="scroll-mt-28">
            <h2 className="mt-12 flex items-center gap-3 text-[28px] font-bold leading-tight text-black">
              <img src={ICON_PLANTA} alt="Icono de pantalón de trabajo con doble rodilla" className="h-12 w-12 shrink-0 object-contain" />
              Planta y producción: la tela trabaja tanto como la persona
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              En planta la prenda se lava mucho, roza con superficies, se mancha de grasa y se usa todos los días. Por eso la tela suele ser gabardina gruesa, en general de 65% poliéster / 35% algodón (algunos modelos son 100% algodón), de 7.25 a 8.2 oz en pantalón y de 5.25 a 6 oz en camisa, con planchado permanente; con FLEX o stretch mecánico para moverse y ripstop contra desgarros; con bolsillos reforzados, doble rodilla y corte relajado de pierna recta. Nada de corte ajustado en planta.
            </p>
          </section>

          <section id="mantenimiento" className="scroll-mt-28">
            <h2 className="mt-12 flex items-center gap-3 text-[28px] font-bold leading-tight text-black">
              <img src={ICON_MANTENIMIENTO} alt="Icono de llave inglesa" className="h-12 w-12 shrink-0 object-contain" />
              Mantenimiento: moverse y llevar las herramientas puestas
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El técnico de mantenimiento se agacha, se estira, sube y baja, y carga herramientas todo el turno. Su prenda es el
              overol: bolsillos para herramientas, presilla para martillo, espalda con pliegues para moverse y elástico en cintura. La
              tela suele ser gabardina de 7.75 oz, en general 65% poliéster / 35% algodón, que repele manchas (el overol 487M es de 100% algodón).
            </p>
            <figure className="mt-8">
              <img
                src={IMG_OVEROL}
                alt="Overol de trabajo con bolsillos para herramientas, presilla para martillo, doble rodilla reforzada, cinturón y guantes de trabajo"
                className="mx-auto aspect-square w-full max-w-xl object-cover"
              />
              <figcaption className="mt-2 text-xs text-[#666]">Ilustración editorial.</figcaption>
            </figure>
          </section>

          <section id="almacen" className="scroll-mt-28">
            <h2 className="mt-12 flex items-center gap-3 text-[28px] font-bold leading-tight text-black">
              <img src={ICON_ALMACEN} alt="Icono de chaleco con cintas reflectivas" className="h-12 w-12 shrink-0 object-contain" />
              Almacén y logística: capas, frío y visibilidad
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Almacén es el puesto de los extremos: madrugadas frías, salidas al patio, sol al mediodía y movimiento constante. Aquí el
              uniforme se arma en capas: una base que no se arrugue y una capa que se quite y se ponga sin limitar los brazos. Y en
              patio, visibilidad: cintas reflectivas y, cuando toca, código de color por área.
            </p>
          </section>

          <section id="supervision" className="scroll-mt-28">
            <h2 className="mt-12 flex items-center gap-3 text-[28px] font-bold leading-tight text-black">
              <img src={ICON_SUPERVISION} alt="Icono de camisa con estrella en el pecho" className="h-12 w-12 shrink-0 object-contain" />
              Supervisión: distinguirse sin romper la identidad
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El supervisor tiene que distinguirse del resto del equipo sin dejar de ser parte de él. La propia guía de BigBang lo
              formula así: un detalle de color o de prenda lo distingue sin romper la identidad visual. Y cuando recorre patios o
              andenes, también necesita prenda de alta visibilidad. El distintivo es el color o la prenda, no un uniforme aparte.
            </p>
          </section>

          <section id="telas" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">La tela manda</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La misma camisa en dos telas distintas es, en la práctica, dos uniformes distintos. En camisa, la diferencia está en el
              tejido y en los detalles de trabajo más que en las onzas: 4.25 oz de popelina o 4.5 oz de Oxford en recepción, contra
              5.25 a 6 oz de gabardina en planta. En pantalón sí se nota en el peso: de 7.25 a 8.2 oz, con FLEX o ripstop y refuerzos.
            </p>
            <figure className="mt-8" aria-label="Diagrama de pesos de tela">
              <svg viewBox="0 0 640 240" className="w-full" role="img" aria-label="Pesos de tela de ligera a gruesa: popelina 3.6 a 4.25 onzas, Oxford 4.5 a 5.3 onzas, gabardina ligera 5.6 onzas, camisa de planta 5.25 a 6 onzas, pantalón de planta 7.25 a 8.2 onzas">
                <text x="0" y="14" fontSize="14" fontWeight="bold" fill="#000">Popelina</text>
                <rect x="0" y="20" width="331" height="14" rx="3" fill="#123d80" />
                <text x="323" y="31" fontSize="13" fill="#fff" textAnchor="end">3.6–4.25 oz</text>
                <text x="0" y="62" fontSize="14" fontWeight="bold" fill="#000">Oxford</text>
                <rect x="0" y="68" width="413" height="14" rx="3" fill="#123d80" />
                <text x="405" y="79" fontSize="13" fill="#fff" textAnchor="end">4.5–5.3 oz</text>
                <text x="0" y="110" fontSize="14" fontWeight="bold" fill="#000">Gabardina ligera</text>
                <rect x="0" y="116" width="437" height="14" rx="3" fill="#123d80" />
                <text x="429" y="127" fontSize="13" fill="#fff" textAnchor="end">5.6 oz</text>
                <text x="0" y="158" fontSize="14" fontWeight="bold" fill="#000">Camisa de planta</text>
                <rect x="0" y="164" width="468" height="14" rx="3" fill="#df2b2c" />
                <text x="460" y="175" fontSize="13" fill="#fff" textAnchor="end">5.25–6 oz</text>
                <text x="0" y="206" fontSize="14" fontWeight="bold" fill="#000">Pantalón de planta</text>
                <rect x="0" y="212" width="640" height="14" rx="3" fill="#df2b2c" />
                <text x="632" y="223" fontSize="13" fill="#fff" textAnchor="end">7.25–8.2 oz</text>
              </svg>
              <figcaption className="mt-2 text-xs text-[#666]">Pesos de tela, de ligera a gruesa. La barra marca el extremo superior de cada rango.</figcaption>
            </figure>
            <figure className="mt-8">
              <img
                src={IMG_TELAS}
                alt="Dos camisas colgadas en la pared: una camisa de trabajo de gabardina gruesa color azul marino con bolsillos reforzados y una camisa Oxford ligera color azul claro"
                className="mx-auto aspect-[4/3] w-full max-w-xl object-cover"
              />
              <figcaption className="mt-2 text-xs text-[#666]">Ilustración editorial.</figcaption>
            </figure>
            <div className="mt-6 hidden md:block">
              <table className="w-full border-collapse text-[15px] leading-6 text-black">
                <thead>
                  <tr className="bg-[#f2f2f2] text-left">
                    <th scope="col" className="w-[20%] px-3 py-3 font-bold"><span className="sr-only">Aspecto</span></th>
                    <th scope="col" className="w-[40%] px-3 py-3 font-bold">Planta</th>
                    <th scope="col" className="w-[40%] px-3 py-3 font-bold">Oficina</th>
                  </tr>
                </thead>
                <tbody>
                  {telasRows.map(([label, planta, oficina], i) => (
                    <tr key={label} className={i % 2 === 1 ? "bg-[#fafafa]" : "bg-white"}>
                      <th scope="row" className="border-t border-[#e5e5e5] px-3 py-3 text-left font-bold align-top">{label}</th>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{planta}</td>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{oficina}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 space-y-4 md:hidden">
              {telasRows.map(([label, planta, oficina]) => (
                <div key={label} className="overflow-hidden rounded-lg border border-[#e5e5e5]">
                  <p className="bg-[#f2f2f2] px-3 py-2 text-[15px] font-bold leading-6 text-black">{label}</p>
                  <div className="px-3 py-3 text-[15px] leading-6 text-black">
                    <p><span className="font-bold">Planta:</span> {planta}</p>
                    <p className="mt-2 border-t border-[#e5e5e5] pt-2"><span className="font-bold">Oficina:</span> {oficina}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="modelos" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Modelos de catálogo por puesto</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Esto es lo que publican los catálogos de cada marca. La recomendación para tu equipo — qué modelo para qué puesto, según lo que tu gente hace todos los días — se afina al cotizar, con el logo y las cantidades por talla en mano.
            </p>

            <h3 className="mt-8 text-[22px] font-bold leading-tight text-black">Recepción y ventas</h3>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies:</strong> Oxford SS46 (manga corta) y SS36 (manga larga), Oxford de 4.5 oz que resiste arrugas y repele manchas; blusa de trabajo FS57; blusa Oxford Stretch S254 / L254.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>BigBang:</strong> Super Pop (gabardina 60% algodón / 40% poliéster, 5.60 oz, caballero y dama con pinzas) y su línea corporativa Nimbus, Prisma, Cosmos y Aria.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Soul &amp; Blues:</strong> Oxford Italiano A0075 / B0075, Popelina Sorrento A0045 / B0045 y Gabardina Florencia A0115 / B0115.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>M&amp;O Knits:</strong> Polo 7002 y 7600 para dama; Polo 7006 de piqué 50% algodón / 50% poliéster, 230 g.</span></li>
            </ul>

            <h3 className="mt-8 text-[22px] font-bold leading-tight text-black">Planta y producción</h3>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies — Pantalones:</strong> pantalón 874 y su versión 874X con stretch mecánico (gabardina de 8 oz y 8.2 oz); pantalón industrial LP70 (gabardina flexible 7.25 oz, relaxed fit, bolsillo para herramientas ligeras y para celular); pantalón de doble rodilla 85-283; cargo WP592 (gabardina 8 oz, 100% algodón).</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies — Camisas:</strong> camisa de trabajo 2574 (manga corta) y 5574 (manga larga), de gabardina 5.25 oz, con dos bolsillos frontales con solapa y división para lápiz; camisa industrial de algodón LS307 (gabardina 6 oz, 100% algodón); camisa industrial S535 / L535, de popelina 4.25 oz.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>BigBang:</strong> camisola industrial Ultrón, de gabardina 100% algodón con cintas reflectivas.</span></li>
            </ul>

            <h3 className="mt-8 text-[22px] font-bold leading-tight text-black">Mantenimiento</h3>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies — Overoles:</strong> overol de lujo 4779, overol básico 486M, overol de lujo 487M de 100% algodón y overol de manga corta 339M.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies — Pantalones:</strong> pantalón táctico LP78 para hombre y FP78 para mujer (ripstop, cintura expandible, bolsillos cargo amplios); pantalón cargo industrial de gabardina flexible 7.25 oz.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>BigBang:</strong> variante Ultrón FR, cuya ficha indica gabardina con tratamiento retardante al fuego certificado PROBAN. Es un modelo de catálogo, no una oferta de Firma.</span></li>
            </ul>

            <h3 className="mt-8 text-[22px] font-bold leading-tight text-black">Almacén y logística</h3>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>BigBang — Base:</strong> Ultrón como base para almacenistas y personal de andén (así lo plantea su guía de logística).</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>BigBang — Choferes y clima:</strong> polo Katt Solid con dispersión de humedad y acabado antiolor, para choferes y repartidores; camisa técnica Mako de microfibra 100% poliéster con ventilación en espalda, antibacterial y UV 50, para choferes al sol; chaleco ARTIC para los cambios bruscos de clima.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies:</strong> pantalón industrial LP70.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Soul &amp; Blues:</strong> chamarra Shell Rib, chamarra de microfibra 100% poliéster, polar fleece y la camisa outdoor Cabo de 90% poliéster / 10% spandex.</span></li>
            </ul>

            <h3 className="mt-8 text-[22px] font-bold leading-tight text-black">Supervisión</h3>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>BigBang:</strong> Nimbus o Prisma, con chaleco ARTIC encima.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dickies:</strong> Oxford SS46 / SS36 o camisa de trabajo 2574 / 5574.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Soul &amp; Blues:</strong> Gabardina Americana A0015 / B0015 de 100% algodón y Oxford Inglés A0205 / B0205.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>M&amp;O Knits:</strong> Polo 7002.</span></li>
            </ul>

            <p className="mt-6 text-[17px] leading-7 text-black">
              <strong>Dos huecos de catálogo.</strong> Soul &amp; Blues no trae pantalones industriales ni overoles en el catálogo al que tuvimos acceso, así que no hay modelo suyo para planta pesada; y M&amp;O Knits no tiene prenda de trabajo para planta.
            </p>
          </section>

          <section id="lo-que-no-prometen" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Lo que los catálogos no prometen</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              <strong>Reposición.</strong> Ninguna marca declara que un modelo sea de línea permanente. El pantalón Dickies 874 conserva su número de estilo en los catálogos de 2017 a 2024, pero el propio catálogo advierte que la disponibilidad puede cambiar sin previo aviso. Continuidad probada, permanencia no garantizada.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              <strong>Códigos.</strong> Cambian entre ediciones: la camisa de trabajo Dickies era 1574 / 574 en el catálogo de 2021 y es 2574 / 5574 en el de 2024. El modelo existe, el código evolucionó. Confirma el código vigente con tu proveedor.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              <strong>Cobertura.</strong> No todas las marcas cubren todos los puestos (arriba, los dos huecos) y no todas tienen sitio oficial donde verificar: el catálogo de Soul &amp; Blues al que tuvimos acceso lo aloja un distribuidor, así que sus códigos conviene confirmarlos. Pedir con código y disponibilidad confirmados evita que llegue un modelo distinto al aprobado.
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

          <section id="cotizar" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Cómo pedir tu cotización</h2>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Manda el archivo original en formato vectorial (AI, EPS, SVG o PDF) si lo tienes. Si no, una imagen en alta resolución sirve para empezar.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Indica las cantidades por talla y, si ya las tienes, separa dama y caballero.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Dinos el puesto o el área: recepción, planta, mantenimiento, almacén o supervisión. El lugar donde se usa la prenda cambia la tela y el modelo.</span></li>
            </ul>
            <p className="mt-6 text-[17px] font-bold leading-7 text-black">
              Mándanos tu logo por WhatsApp al (878) 788-0735: revisamos el diseño y te decimos qué prenda y qué tela convienen por puesto.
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
