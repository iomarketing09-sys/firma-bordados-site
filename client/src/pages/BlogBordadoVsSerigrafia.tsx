/**
 * Artículo: "Bordado vs serigrafía: cuál conviene para tu equipo".
 * Diseño: estilo editorial tipo Pixartprinting (mockup aprobado por Fernando,
 * 7 dic 2026): fondo blanco, texto negro, jerarquía por tamaño y peso,
 * "Guías · 5 min" con reloj, H1 extragrande, hero, índice "Contenido" con
 * enlaces subrayados, tabla comparativa y FAQ con pregunta en negrita.
 * El cierre va por WhatsApp (el formulario no admite archivos) con texto
 * prellenado, para que cada cotización que nazca del artículo llegue
 * identificada. Texto íntegro de la v4 (Fernando, 7 dic 2026).
 */
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, MessageCircle } from "lucide-react";
import { HERO_IMAGE, ICON_SECADOR, ICON_SQUEEGEE } from "./blogBordadoVsSerigrafia.assets";

const officialLogo = "/media/logo-firma-bordados.jpeg";
const articleUrl = "https://firmabordados.com/blog/bordado-vs-serigrafia/";
const articleTitle = "Bordado vs serigrafía: cuál conviene para tu equipo | Firma Bordados";
const articleDescription =
  "¿Bordado o serigrafía para los uniformes de tu empresa? Cuándo conviene cada técnica y qué mandar para cotizar. Firma Bordados, Piedras Negras.";
const articleWhatsAppUrl =
  "https://wa.me/5218787880735?text=Hola%2C%20le%C3%AD%20la%20gu%C3%ADa%20de%20bordado%20vs%20serigraf%C3%ADa%20y%20quiero%20cotizar";

// Meta Pixel (334567527292787): Lead cuando el visitante inicia contacto por WhatsApp.
function trackMetaLead() {
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  fbq?.("track", "Lead");
}

const toc = [
  ["Bordado: para lo que tiene que durar", "#bordado"],
  ["Serigrafía: para dotar a todo el equipo con el mismo diseño", "#serigrafia"],
  ["Comparativo rápido", "#comparativo"],
  ["¿Y por tipo de prenda?", "#tipo-de-prenda"],
  ["Cómo preparar tu logo", "#preparar-logo"],
  ["Errores comunes al elegir", "#errores"],
  ["Entonces, ¿cuál pido?", "#cual-pido"],
  ["Preguntas frecuentes", "#preguntas"],
];

const comparisonRows: [string, string, string][] = [
  ["Cómo se aplica", "Hilo cosido sobre la prenda", "Tinta impresa sobre la tela"],
  ["Durabilidad", "Muy alta, aguanta lavado frecuente", "Buena, pero se desgasta más con el uso"],
  ["Ideal para", "Uniformes de uso diario", "Muchas piezas con el mismo diseño"],
  ["Diseños", "Logos simples, colores planos", "Diseños planos de uno o pocos colores"],
  ["No recomendado para", "Fotos, degradados, letra muy pequeña", "Fotos y degradados"],
  ["Acabado", "Con relieve, imagen formal", "Plano, cubre áreas grandes"],
];

const faqs: [string, string][] = [
  [
    "¿El bordado se despega o se deshilacha?",
    "Un bordado bien digitalizado y bien ejecutado está hecho para durar el tiempo de vida de la prenda. La calidad de la digitalización y del hilo es lo que marca la diferencia.",
  ],
  [
    "¿Puedo bordar una fotografía?",
    "No es recomendable. El bordado funciona con hilo de colores planos, y una foto necesita matices que el hilo no alcanza a reproducir.",
  ],
  [
    "¿Cuántas piezas necesito para serigrafía?",
    "En Firma la serigrafía es desde 12 piezas.",
  ],
  [
    "¿Puedo pedir tallas distintas con el mismo diseño?",
    "Sí. Cuando nos mandes tu solicitud, indica cuántas piezas necesitas por talla, si ya las tienes.",
  ],
  [
    "No sé qué técnica me conviene. ¿Qué hago?",
    "Mándanos tu logo por WhatsApp. Lo revisamos y te decimos qué técnica conviene según el diseño y el uso de la prenda.",
  ],
];

export default function BlogBordadoVsSerigrafia() {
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
      <a className="skip-link" href="#articulo-bordado-vs-serigrafia">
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

      <main id="articulo-bordado-vs-serigrafia" tabIndex={-1} className="mx-auto max-w-[1120px] px-5 py-10 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="flex items-center gap-2 text-base font-bold uppercase tracking-wide text-black">
            Guías <Clock3 size={18} aria-label="Tiempo de lectura" /> <span className="font-normal normal-case tracking-normal">5 min</span>
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-black sm:text-5xl">
            Bordado vs serigrafía: cuál conviene para tu equipo
          </h1>
          <p className="mt-4 text-base font-bold text-black">Firma Bordados</p>

          <figure className="mt-8">
            <img
              src={HERO_IMAGE}
              alt="Dos personas en una oficina revisando dos uniformes sobre una mesa, uno con logo bordado y otro con diseño serigrafiado, mientras deciden qué técnica conviene"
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
            Si todos en tu empresa traen una prenda distinta, tu cliente no sabe quién es quién. Uniformar al equipo no es vanidad: es
            identificación en planta, es seguridad y es que la empresa se vea como empresa.
          </p>
          <p className="mt-4 text-[17px] leading-7 text-black">
            Pero no toda la técnica sirve para todo. Bordado y serigrafía hacen cosas distintas, y elegir mal sale caro: un logo que se borra a
            las tres lavadas, o un bordado en una prenda donde no tocaba. Esta guía te ayuda a decidir antes de pedir cotización.
          </p>

          <section id="bordado" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Bordado: para lo que tiene que durar</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              El bordado industrial cose el logo con hilo directamente sobre la prenda. No es una capa encima de la tela: el diseño queda
              integrado a ella. Por eso es la opción cuando la prenda se lava mucho, se usa a diario y el logo tiene que seguir ahí meses
              después: uniformes de planta, batas, filipinas, camisas de trabajo y chamarras.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              <strong>Cómo se hace.</strong> En Firma se borda con maquinaria Tajima. Pero antes de bordar, el logo se digitaliza: un
              especialista lo convierte en un archivo de producción que le indica a la máquina dónde va cada puntada, en qué dirección y con
              qué color de hilo. Sin ese paso no hay bordado, y la calidad de la digitalización se nota en el resultado final.
            </p>
            <p className="mt-6 text-[17px] font-bold leading-7 text-black">Lo que da el bordado:</p>
            <ul className="mt-2 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Durabilidad:</strong> aguanta lavados frecuentes y uso rudo.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Imagen profesional:</strong> el relieve del hilo le da una presencia que la tinta no tiene.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Colores firmes:</strong> el hilo no se desvanece como una impresión.</span></li>
            </ul>
            <p className="mt-6 text-[17px] font-bold leading-7 text-black">Lo que hay que tener en cuenta:</p>
            <ul className="mt-2 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Luce mejor en logos con pocas líneas y colores planos.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>No es la técnica para fotos ni para diseños con degradados.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Los textos muy pequeños o las líneas muy delgadas se pierden en el hilo. Si tu logo trae letra chica, conviene revisarlo antes.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Mientras más grande y detallado el diseño, más puntadas lleva, y eso influye en el tiempo de producción y en el costo.</span></li>
            </ul>
          </section>

          <section id="serigrafia" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Serigrafía: para dotar a todo el equipo con el mismo diseño</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">
              La serigrafía imprime el diseño con tinta sobre la tela. Se prepara una pantalla (malla) con la forma del diseño, la tinta se
              pasa a través de ella con un squeegee (la rasqueta) y después la prenda pasa por un proceso de secado para fijar la tinta.
            </p>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Es la opción cuando necesitas muchas piezas iguales (playeras para un evento, dotación de un área completa, uniformes de un
              torneo o de una campaña) y el diseño es plano, de uno o pocos colores.
            </p>
            <p className="mt-6 text-[17px] font-bold leading-7 text-black">Lo que da la serigrafía:</p>
            <ul className="mt-2 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Buen costo por pieza cuando el volumen crece:</strong> se prepara una vez y se repite.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Cobertura:</strong> permite diseños grandes (espalda completa, frente completo) que en bordado serían muy pesados.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Consistencia:</strong> la pieza 1 y la pieza 100 salen iguales.</span></li>
            </ul>
            <p className="mt-6 text-[17px] font-bold leading-7 text-black">Lo que hay que tener en cuenta:</p>
            <ul className="mt-2 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Funciona mejor con diseños planos de uno o pocos colores; cada color adicional suele implicar una pantalla más.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>La tinta vive sobre la tela, así que el desgaste con el uso y los lavados es mayor que el de un bordado.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>No es la mejor técnica para prendas que se lavan todos los días durante meses.</span></li>
            </ul>
            <div className="mt-8 flex gap-4">
              <figure className="w-[150px] rounded-xl border border-[#e5e5e5] bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
                <img src={ICON_SQUEEGEE} alt="Icono de squeegee o rasqueta para serigrafía" className="mx-auto h-[105px] w-[105px] object-contain" />
                <figcaption className="mt-2 text-center text-[13px] text-[#666]">Squeegee</figcaption>
              </figure>
              <figure className="w-[150px] rounded-xl border border-[#e5e5e5] bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
                <img src={ICON_SECADOR} alt="Icono de secador de banda para fijar la tinta de serigrafía" className="mx-auto h-[105px] w-[105px] object-contain" />
                <figcaption className="mt-2 text-center text-[13px] text-[#666]">Secado</figcaption>
              </figure>
            </div>
            <p className="mt-6 text-[17px] leading-7 text-black">En Firma la serigrafía es desde 12 piezas.</p>
          </section>

          <section id="comparativo" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Comparativo rápido</h2>
            {/* Tabla de 3 columnas en escritorio */}
            <div className="mt-6 hidden md:block">
              <table className="w-full border-collapse text-[15px] leading-6 text-black">
                <thead>
                  <tr className="bg-[#f2f2f2] text-left">
                    <th scope="col" className="w-[20%] px-3 py-3 font-bold"><span className="sr-only">Aspecto</span></th>
                    <th scope="col" className="w-[40%] px-3 py-3 font-bold">Bordado</th>
                    <th scope="col" className="w-[40%] px-3 py-3 font-bold">Serigrafía</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map(([label, bordado, serigrafia], i) => (
                    <tr key={label} className={i % 2 === 1 ? "bg-[#fafafa]" : "bg-white"}>
                      <th scope="row" className="border-t border-[#e5e5e5] px-3 py-3 text-left font-bold align-top">{label}</th>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{bordado}</td>
                      <td className="border-t border-[#e5e5e5] px-3 py-3 align-top">{serigrafia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Misma tabla apilada en móvil: sin desplazamiento horizontal */}
            <div className="mt-6 space-y-4 md:hidden">
              {comparisonRows.map(([label, bordado, serigrafia]) => (
                <div key={label} className="overflow-hidden rounded-lg border border-[#e5e5e5]">
                  <p className="bg-[#f2f2f2] px-3 py-2 text-[15px] font-bold leading-6 text-black">{label}</p>
                  <div className="px-3 py-3 text-[15px] leading-6 text-black">
                    <p><span className="font-bold">Bordado:</span> {bordado}</p>
                    <p className="mt-2 border-t border-[#e5e5e5] pt-2"><span className="font-bold">Serigrafía:</span> {serigrafia}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="tipo-de-prenda" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">¿Y por tipo de prenda?</h2>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Uniformes de planta, batas y filipinas:</strong> bordado. Son prendas de uso y lavado constante.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Camisas de trabajo y polos corporativos:</strong> bordado. El logo al pecho o a la manga se ve formal y dura.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Playeras para evento, campaña o torneo:</strong> serigrafía. Muchas piezas iguales, diseño plano.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span><strong>Dotación para un área completa:</strong> depende del uso. Si la prenda se lava todos los días, bordado; si es de uso ocasional y son muchas piezas, serigrafía.</span></li>
            </ul>
            <p className="mt-4 text-[17px] leading-7 text-black">
              También es común que las empresas combinen técnicas: por ejemplo, logo bordado al frente y un diseño más grande en serigrafía
              para otra ocasión. Si te interesa algo así, cuéntanos y lo revisamos juntos.
            </p>
          </section>

          <section id="preparar-logo" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Cómo preparar tu logo</h2>
            <p className="mt-4 text-[17px] leading-7 text-black">Te ahorra tiempo y ajustes si el archivo llega bien desde el principio:</p>
            <ul className="mt-2 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Manda el archivo original en formato vectorial (AI, EPS, SVG o PDF) si lo tienes. Si no, una imagen en alta resolución (PNG o JPG grande) sirve para empezar.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Evita capturas de pantalla o imágenes sacadas de redes sociales: vienen pequeñas y borrosas.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Indica los colores que quieres respetar, o dinos cuál es tu color corporativo.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>Dinos dónde va el logo: pecho izquierdo, manga, espalda. El lugar cambia el tamaño y el método.</span></li>
            </ul>
            <p className="mt-4 text-[17px] leading-7 text-black">
              Si no tienes el archivo original, no te preocupes: mándanos lo que tengas y te decimos si se puede trabajar.
            </p>
          </section>

          <section id="errores" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Errores comunes al elegir</h2>
            <ol className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span className="font-bold">1.</span><span>Serigrafía para un uniforme de uso diario. Se ve bien el primer mes y después se desgasta.</span></li>
              <li className="flex gap-2"><span className="font-bold">2.</span><span>Bordado para un diseño con degradados o fotografía. El hilo no reproduce esos efectos, y el resultado se ve pesado y sin detalle.</span></li>
              <li className="flex gap-2"><span className="font-bold">3.</span><span>Pedir sin revisar el logo. Líneas muy delgadas o textos diminutos pueden no verse bien en ninguna de las dos técnicas.</span></li>
              <li className="flex gap-2"><span className="font-bold">4.</span><span>Elegir solo por precio por pieza. Una prenda que hay que reponer cada pocos meses termina costando más.</span></li>
            </ol>
          </section>

          <section id="cual-pido" className="scroll-mt-28">
            <h2 className="mt-12 text-[28px] font-bold leading-tight text-black">Entonces, ¿cuál pido?</h2>
            <ul className="mt-4 space-y-2 text-[17px] leading-7 text-black">
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>¿La prenda se usa diario y se lava mucho? Bordado.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>¿Son muchas piezas con el mismo diseño plano? Serigrafía, desde 12 piezas.</span></li>
              <li className="flex gap-2"><span aria-hidden="true">•</span><span>¿No sabes cuál es tu caso, o tu diseño trae foto o degradados? Mándanos el archivo y te decimos qué se puede hacer.</span></li>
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
              Solo necesitamos dos cosas: el logo en archivo digital y cuántas piezas necesitas, por talla si ya las tienes. Con eso se arma
              la cotización.
            </p>
            <p className="mt-4 text-[17px] font-bold leading-7 text-black">
              Mándanos tu logo por WhatsApp al (878) 788-0735: revisamos el diseño y te decimos qué técnica conviene.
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
