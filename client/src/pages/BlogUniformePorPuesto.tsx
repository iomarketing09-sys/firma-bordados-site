/**
 * Artículo: "Qué uniforme lleva cada puesto de una maquiladora".
 * Diseño: estilo editorial tipo Pixartprinting (mismo formato del artículo
 * "Bordado vs serigrafía"): fondo blanco, texto negro, jerarquía por tamaño
 * y peso, "Guías · 6 min" con reloj, H1 extragrande, hero, índice
 * "Contenido" con enlaces subrayados, tablas comparativas y FAQ con
 * pregunta en negrita. El cierre va por WhatsApp (el formulario no admite
 * archivos) con texto prellenado, para que cada cotización que nazca del
 * artículo llegue identificada.
 * Fuentes: catálogos de Dickies, M&O Knits, BigBang y Soul & Blues
 * (investigación 9 dic 2026). Sin precios, sin recomendaciones atribuidas
 * a Firma: lo que se cita es lo que publican los catálogos de cada marca.
 */
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, MessageCircle } from "lucide-react";
import { HERO_IMAGE, IMG_TELAS, IMG_OVEROL } from "./blogUniformePorPuesto.assets";

const officialLogo = "/media/logo-firma-bordados.jpeg";
const articleUrl = "https://firmabordados.com/blog/uniforme-por-puesto/";
const articleTitle = "Qué uniforme lleva cada puesto de una maquiladora | Firma Bordados";
const articleDescription =
  "¿El mismo uniforme para todos los puestos? La camisa de recepción no aguanta un turno en planta. Qué prenda y qué tela lleva cada puesto de una maquiladora, según los catálogos de las marcas. Firma Bordados, Piedras Negras.";
const articleWhatsAppUrl =
  "https://wa.me/5218787880735?text=Hola%2C%20le%C3%AD%20la%20gu%C3%ADa%20de%20uniformes%20por%20puesto%20y%20quiero%20cotizar";

// Meta Pixel (334567527292787): Lead cuando el visitante inicia contacto por WhatsApp.
function trackMetaLead() {
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  fbq?.("track", "Lead");
}

const toc = [
  ["La camisa de recepción no aguanta un turno en planta", "#la-tesis"],
  ["Recepción y ventas: la imagen es el trabajo", "#recepcion"],
  ["Planta y producción: la tela trabaja tanto como la persona", "#planta"],
  ["Mantenimiento: moverse y llevar las herramientas puestas", "#mantenimiento"],
  ["Almacén y logística: capas, frío y visibilidad", "#almacen"],
  ["Supervisión: distinguirse sin romper la identidad", "#supervision"],
  ["La tela manda: planta vs. oficina", "#telas"],
  ["Por puesto, en una tabla", "#resumen"],
  ["Lo que los catálogos no prometen", "#lo-que-no-prometen"],
  ["Cómo pedir tu cotización", "#cotizar"],
  ["Preguntas frecuentes", "#preguntas"],
];

const telasRows: [string, string, string][] = [
  ["Tela principal", "Gabardina 65% poliéster / 35% algodón", "Popelina, Oxford o gabardina ligera"],
  ["Peso de la tela", "7.25 a 8.2 oz en pantalón; 5.25 oz en camisa", "3.6 a 4.25 oz en popelina; 4.5 a 5.3 oz en Oxford; 5.6 oz en gabardina ligera"],
  ["Corte", "Relaxed fit, pierna recta, pretina flexible", "Ajuste con pinzas o acinturado en dama; corte trasero largo en Oxford"],
  ["Refuerzos", "Bolsillos reforzados y de herramientas, doble rodilla, presillas tipo túnel", "Sin refuerzos: la prenda no los necesita"],
  ["Para moverse", "FLEX / stretch mecánico y ripstop contra desgarros", "Tela fresca y ligera; el movimiento no es el problema"],
  ["Ejemplo de modelo", "Dickies 874 / 874X, pantalón industrial LP70, BigBang Ultrón", "Dickies Oxford SS46 / SS36, BigBang Super Pop, Soul & Blues Oxford Italiano"],
];

const resumenRows: [string, string, string][] = [
  [
    "Recepción y ventas",
    "Presentación, tela fresca, planchado fácil",
    "BigBang Super Pop, Nimbus / Prisma; Dickies Oxford SS46 / SS36, blusa FS57; Soul & Blues Oxford Italiano; M&O Polo 7002 / 7006",
  ],
  [
    "Planta y producción",
    "Resistencia, roce, grasa, lavadas constantes",
    "Dickies 874 / 874X, camisa de trabajo 2574 / 5574, camisa industrial S535 / L535, pantalón LP70; BigBang Ultrón",
  ],
  [
    "Mantenimiento",
    "Movilidad y herramientas a la mano",
    "Dickies overol 4779, 486M, 487M, 339M; pantalón táctico LP78 / FP78; BigBang Ultrón FR (variante de catálogo)",
  ],
  [
    "Almacén y logística",
    "Capas, frío y calor, visibilidad en patio",
    "BigBang Ultrón, polo Katt Solid, camisa Mako, chaleco ARTIC; Dickies LP70; Soul & Blues Shell Rib, Microfibra y Polar Fleece",
  ],
  [
    "Supervisión",
    "Distinguirse sin romper la identidad del equipo",
    "BigBang Nimbus / Prisma + chaleco ARTIC; Dickies Oxford SS46 / SS36 o camisa 2574 / 5574; Soul & Blues Gabardina Americana; M&O Polo 7002",
  ],
];

const faqs: [string, string][] = [
  [
    "¿Puedo pedir el mismo modelo para todos los puestos?",
    "Puedes, pero es el error con el que abre esta guía: el pedido llega completo y no sirve. Cada puesto le pide algo distinto a la prenda, y la tela que en recepción se ve impecable en planta se acaba en las zonas de roce.",
  ],
  [
    "¿La camisa de oficina sirve en planta?",
    "No. La popelina de 4.25 oz y el Oxford de 4.5 oz son telas de presentación; la planta pide gabardina de 7.25 a 8.2 oz, con FLEX o ripstop y refuerzos. La diferencia no es de marca, es de peso y de construcción de la tela.",
  ],
  [
    "¿Qué tela aguanta más lavadas?",
    "Los catálogos describen la gabardina gruesa, el FLEX y el ripstop como hechos para uso continuo y lavado frecuente, con bolsillos reforzados y doble rodilla. Ninguna marca publica un número de lavadas por modelo, así que ese dato no existe en catálogo: desconfía de quien te dé una cifra sin fuente.",
  ],
  [
    "¿Cómo sé si un modelo se podrá reponer meses después?",
    "Ningún catálogo lo garantiza. El pantalón Dickies 874 aparece con el mismo número de estilo en los catálogos de 2017, 2021, 2023 y 2024, pero el propio catálogo advierte que la disponibilidad está sujeta a cambios sin previo aviso. Antes de pedir, confirma el código vigente y la disponibilidad con tu proveedor.",
  ],
  [
    "¿Hay tallas para dama en planta?",
    "Algunas líneas sí traen corte para dama: blusas Dickies FS57 y Oxford Stretch S254 / L254, BigBang con pinzas en dama y los códigos B de Soul & Blues. Pero hay que confirmarlo modelo por modelo, porque no todas las prendas industriales traen su versión de dama.",
  ],
  [
    "¿El chaleco reflejante es equipo de protección?",
    "Si el puesto exige protección, la especificación la define el área de Seguridad de tu empresa: la ropa de trabajo con características de protección es equipo de protección personal según la NOM-017-STPS-2024. El uniforme se pide con esa especificación en mano, no al revés.",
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
            Guías <Clock3 size={18} aria-label="Tiempo de lectura" /> <span className="font-normal normal-case tracking-normal">6 min</span>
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
            A Recursos Humanos le toca el encargo: uniformar a toda la planta. Para simplificar, pide el mismo modelo para todos los
            puestos. El pedido llega completo, se reparte, y a las pocas semanas se ve el problema: en recepción la camisa se ve bien;
            en planta la misma camisa se acaba en las zonas de roce, los bolsillos no aguantan y el logo se maltrata. Mantenimiento no
            tiene dónde guardar las herramientas y en almacén pasan frío en la madrugada y calor al mediodía con la misma prenda.
          </p>
          <p className="mt-4 text-[17px] leading-7 text-black">
            El error no fue pedir mal el modelo: fue pedir un solo modelo. Cada puesto le pide algo distinto a la prenda, y la tela que
            en recepción se ve impecable en planta no dura un turno. Esta guía recorre puesto por puesto qué prenda y qué tela lleva
            cada uno, con los modelos que publican en sus catálogos las marcas que trabajan los talleres de la región — Dickies, M&amp;O
            Knits, BigBang y Soul &amp; Blues — para empresas de Piedras Negras y Nava.
          </p>

          <section id="la-tesis" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">La camisa de recepción no aguanta un turno en planta</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La regla es simple: el puesto define la prenda, no al revés. Recepción trabaja sentada, de frente al cliente, con aire
              acondicionado; planta trabaja de pie, con roce, grasa y lavadas constantes. Vestir a los dos con lo mismo es pedirle a una
              tela de presentación que haga trabajo de gabardina gruesa, o vestir a recepción con una prenda de trabajo pesada para un
              puesto de imagen.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La diferencia se mide en onzas y en construcción: la popelina de recepción pesa 4.25 oz y el Oxford 4.5 oz; la gabardina
              de planta, 7.25 a 8.2 oz, con FLEX o ripstop y refuerzos. No es un detalle de catálogo: es lo que separa una camisa que se
              plancha fácil de una que aguanta el turno.
            </p>
          </section>

          <section id="recepcion" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Recepción y ventas: la imagen es el trabajo</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              En recepción el uniforme es la primera impresión de la empresa: tela fresca, planchado fácil, corte limpio. Las telas son
              ligeras — popelina de 3.6 a 4.25 oz, Oxford de 4.5 a 5.3 oz y gabardina ligera de 5.6 oz — y el corte lleva pinzas o ajuste
              acinturado en dama. Aquí el logo va al pecho y se ve: la prenda no se lava a diario ni roza con maquinaria.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Lo que existe en catálogo para este puesto: BigBang Super Pop (gabardina 60% algodón / 40% poliéster, 5.60 oz, caballero y
              dama con pinzas) y su línea corporativa Nimbus, Prisma, Cosmos y Aria; Dickies Oxford SS46 de manga corta y SS36 de manga
              larga (Oxford 4.5 oz, resiste arrugas y repele manchas), blusa de trabajo FS57 y blusa Oxford Stretch S254 / L254; Soul
              &amp; Blues Oxford Italiano A0075 / B0075, Popelina Sorrento A0045 / B0045 y Gabardina Florencia A0115 / B0115.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Y la polo: M&amp;O Knits es fabricante mayorista de playeras — polos, playeras y sudaderas —, no de camisas tejidas de
              trabajo. Su papel es la polo de imagen: Polo 7002 y 7600 para dama, y Polo 7006 de piqué 50% algodón / 50% poliéster, 230
              g. Para recepción con polo o para supervisión, funciona; para planta pesada, no es opción.
            </p>
          </section>

          <section id="planta" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Planta y producción: la tela trabaja tanto como la persona</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              En planta la prenda se lava mucho, roza con superficies, se mancha de grasa y se usa todos los días. Por eso la tela es
              gabardina gruesa de 65% poliéster / 35% algodón, de 7.25 a 8.2 oz en pantalón y 5.25 oz en camisa, con planchado
              permanente; con FLEX o stretch mecánico para moverse y ripstop contra desgarros; con bolsillos reforzados, doble rodilla
              y corte relajado de pierna recta. Nada de corte ajustado en planta.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Lo que existe en catálogo para este puesto: el pantalón Dickies 874 y su versión 874X con stretch mecánico (gabardina 8
              oz y 8.2 oz), la camisa de trabajo Dickies 2574 de manga corta y 5574 de manga larga (gabardina 5.25 oz, dos bolsillos
              frontales con solapa y división para lápiz), la camisa industrial S535 / L535 (popelina 4.25 oz), la camisa industrial
              de algodón LS307 (gabardina 6 oz, 100% algodón), el pantalón industrial LP70 (gabardina flexible 7.25 oz, relaxed fit,
              bolsillo para herramientas ligeras y para celular), el pantalón de doble rodilla 85-283 y el cargo WP592 de gabardina 8
              oz 100% algodón. De BigBang, la camisola industrial Ultrón, de gabardina 100% algodón con cintas reflectivas.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Dos vacíos honestos del catálogo: Soul &amp; Blues no trae pantalones industriales ni overoles en el catálogo consultado,
              así que no se le puede asignar un modelo de planta pesada; y M&amp;O Knits no tiene prenda de trabajo para planta. No
              todos los proveedores cubren todos los puestos, y eso también hay que saberlo antes de pedir.
            </p>
          </section>

          <section id="mantenimiento" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Mantenimiento: moverse y llevar las herramientas puestas</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El técnico de mantenimiento se agacha, se estira, sube y baja, y carga herramientas todo el turno. Su prenda es el
              overol: bolsillos para herramientas, presilla para martillo, espalda con pliegues para moverse y elástico en cintura. La
              tela es gabardina de 7.75 oz, 65% poliéster / 35% algodón, que repele manchas.
            </p>
            <figure className="mt-8">
              <img
                src={IMG_OVEROL}
                alt="Overol de trabajo con bolsillos para herramientas, presilla para martillo, doble rodilla reforzada, cinturón y guantes de trabajo"
                className="mx-auto aspect-square w-full max-w-xl object-cover"
              />
              <figcaption className="mt-2 text-xs text-[#666]">Ilustración editorial.</figcaption>
            </figure>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Lo que existe en catálogo para este puesto: Dickies overol de lujo 4779, overol básico 486M, overol de lujo 487M de 100%
              algodón y overol de manga corta 339M; pantalón táctico LP78 para hombre y FP78 para mujer (ripstop, cintura expandible,
              bolsillos cargo amplios) y pantalón cargo industrial de gabardina flexible 7.25 oz. En catálogo también existe la variante
              BigBang Ultrón FR, cuya ficha indica gabardina con tratamiento retardante al fuego certificado PROBAN; es un modelo de
              catálogo, no una oferta de Firma.
            </p>
          </section>

          <section id="almacen" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Almacén y logística: capas, frío y visibilidad</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Almacén es el puesto de los extremos: madrugadas frías, salidas al patio, sol al mediodía y movimiento constante. Aquí el
              uniforme se arma en capas: una base que no se arrugue y una capa que se quite y se ponga sin limitar los brazos. Y en
              patio, visibilidad: cintas reflectivas y, cuando toca, código de color por área.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Lo que existe en catálogo para este puesto: BigBang Ultrón como base para almacenistas y personal de andén — la propia
              guía de logística de BigBang la pone así —, polo Katt Solid con dispersión de humedad y acabado antiolor para choferes y
              repartidores, camisa técnica Mako de microfibra 100% poliéster con ventilación en espalda, antibacterial y UV 50 para
              choferes al sol, y chaleco ARTIC para los cambios bruscos de clima. De Dickies, el pantalón industrial LP70. De Soul
              &amp; Blues, chamarra Shell Rib, chamarra de microfibra 100% poliéster, polar fleece y la camisa outdoor Cabo de 90%
              poliéster / 10% spandex.
            </p>
          </section>

          <section id="supervision" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Supervisión: distinguirse sin romper la identidad</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El supervisor tiene que distinguirse del resto del equipo sin dejar de ser parte de él. La propia guía de BigBang lo
              formula así: un detalle de color o de prenda lo distingue sin romper la identidad visual. Y cuando recorre patios o
              andenes, también necesita prenda de alta visibilidad.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Lo que existe en catálogo para este puesto: la misma línea corporativa con otro color o modelo — BigBang Nimbus o Prisma
              con chaleco ARTIC encima —, Dickies Oxford SS46 / SS36 o la camisa de trabajo 2574 / 5574, Soul &amp; Blues Gabardina
              Americana A0015 / B0015 de 100% algodón y Oxford Inglés A0205 / B0205, y la polo M&amp;O 7002. El distintivo es el color
              o la prenda, no un uniforme aparte.
            </p>
          </section>

          <section id="telas" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">La tela manda: planta vs. oficina</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Si solo te quedas con una idea de esta guía, que sea esta: la tela se elige por el puesto, no por el color. La misma
              camisa en dos telas distintas es, en la práctica, dos uniformes distintos.
            </p>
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
            <p className="mt-6 text-[17px] leading-7 text-black">
              Y al revés también aplica: vestir a recepción con gabardina industrial de 8 oz es vestirla con una prenda de trabajo
              pesada para un puesto de imagen. La tela correcta es la que el puesto pide, no la más gruesa ni la más ligera.
            </p>
          </section>

          <section id="resumen" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Por puesto, en una tabla</h2>
            <div className="mt-6 hidden md:block">
              <table className="w-full border-collapse text-[15px] leading-6 text-black">
                <thead>
                  <tr className="bg-[#f2f2f2] text-left">
                    <th scope="col" className="w-[18%] px-3 py-3 font-bold">Puesto</th>
                    <th scope="col" className="w-[32%] px-3 py-3 font-bold">Qué pide el puesto</th>
                    <th scope="col" className="w-[50%] px-3 py-3 font-bold">Modelos que existen en catálogo</th>
                  </tr>
                </thead>
                <tbody>
                  {resumenRows.map(([puesto, pide, modelos], i) => (
                    <tr key={puesto} className={i % 2 === 1 ? "bg-[#fafafa]" : "bg-white"}>
                      <th scope="row" className="border-t border-[#e5e5e5] px-3 py-3 text-left font-bold align-top">{puesto}</th>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{pide}</td>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{modelos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 space-y-4 md:hidden">
              {resumenRows.map(([puesto, pide, modelos]) => (
                <div key={puesto} className="overflow-hidden rounded-lg border border-[#e5e5e5]">
                  <p className="bg-[#f2f2f2] px-3 py-2 text-[15px] font-bold leading-6 text-black">{puesto}</p>
                  <div className="px-3 py-3 text-[15px] leading-6 text-black">
                    <p><span className="font-bold">Qué pide:</span> {pide}</p>
                    <p className="mt-2 border-t border-[#e5e5e5] pt-2"><span className="font-bold">Modelos en catálogo:</span> {modelos}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[17px] leading-7 text-black">
              Esta tabla recoge lo que publican los catálogos de cada marca. La recomendación para tu equipo — qué modelo para qué
              puesto, según lo que tu gente hace todos los días — es lo que se afina al cotizar, con el logo y las cantidades por talla
              en mano.
            </p>
          </section>

          <section id="lo-que-no-prometen" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Lo que los catálogos no prometen</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Hay tres cosas que ningún catálogo te va a prometer, y conviene saberlo antes de pedir. La primera es la reposición:
              ninguna marca declara que un modelo sea de línea permanente. El pantalón Dickies 874 aparece con el mismo número de
              estilo en los catálogos de 2017, 2021, 2023 y 2024, y el catálogo lo llama el pantalón de trabajo más popular; pero el
              mismo catálogo advierte que la disponibilidad está sujeta a cambios sin previo aviso. Continuidad probada, permanencia no
              garantizada.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La segunda es el código: los códigos cambian entre ediciones. La camisa de trabajo Dickies era 1574 / 574 en el
              catálogo de 2021 y es 2574 / 5574 en el de 2024; la camisa industrial era LS535 / LL535 y ahora es S535 / L535. El
              modelo existe, el código evolucionó. Antes de pedir, confirma el código vigente con tu proveedor.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La tercera es la cobertura: no todas las marcas cubren todos los puestos, y no todas tienen sitio oficial donde
              verificar. El catálogo de Soul &amp; Blues que se consultó es el que aloja un distribuidor, así que sus códigos conviene
              confirmarlos con el proveedor. Pedir con el código y la disponibilidad confirmados es lo que evita que el pedido llegue
              con un modelo distinto al que se aprobó.
            </p>
          </section>

          <section id="cotizar" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Cómo pedir tu cotización</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Con esta guía ya sabes qué pedir; para cotizarlo hacen falta tres cosas: el logo en archivo digital, cuántas piezas
              necesitas por talla, y para qué puesto es cada dotación. Con el puesto claro, la prenda y la tela salen solas.
            </p>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Manda el archivo original en formato vectorial (AI, EPS, SVG o PDF) si lo tienes. Si no, una imagen en alta resolución sirve para empezar.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Indica las cantidades por talla y, si ya las tienes, separa dama y caballero.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Dinos el puesto o el área: recepción, planta, mantenimiento, almacén o supervisión. El lugar donde se usa la prenda cambia la tela y el modelo.</span></li>
            </ul>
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
              Solo necesitamos tres cosas: el logo en archivo digital, cuántas piezas necesitas por talla, y para qué puesto es cada
              dotación. Con eso se arma la cotización.
            </p>
            <p className="mt-4 text-[17px] font-bold leading-7 text-black">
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
