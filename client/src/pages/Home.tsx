/**
 * Design: Color que Trabaja — a bright, friendly B2B layout using the official brand palette.
 * Motion: a one-time stitch draw, short scroll reveals, and tactile catalog/CTA responses; never animate critical navigation.
 * Preserve clear corporate navigation and contact while making uniforms, embroidery, and color the main evidence.
 */
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Download,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scissors,
  Send,
  ShieldCheck,
  Shirt,
  X,
} from "lucide-react";

const heroImage = "/media/hero-industrial.webp";
const processImage = "/media/proceso-detalle.webp";
const officialLogo = "/media/logo-firma-bordados.jpeg";
const authorizedProcessImage = "/media/proceso-autorizado.jpeg";
const uniformsImage = "/media/prendas-color-web.webp";
const storefrontImage = "/media/fachada-firma-bordados.webp";
const digitalizationImage = "/media/digitalizacion-proceso.png";
const guidedWhatsAppUrl = "https://wa.me/528787880735?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20a%20Firma%20Bordados.%0A%0ATipo%20de%20prenda%3A%0AT%C3%A9cnica%20que%20me%20interesa%20%28bordado%20o%20serigraf%C3%ADa%29%3A%0ACantidad%20aproximada%3A%0AUso%20o%20requerimiento%3A";
const officialEmail = "firmabordados@yahoo.com";
const guidedEmailUrl = `mailto:${officialEmail}?subject=Solicitud%20de%20informaci%C3%B3n%20%E2%80%94%20Firma%20Bordados&body=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n.%0A%0ATipo%20de%20prenda%3A%0AT%C3%A9cnica%20que%20me%20interesa%20%28bordado%20o%20serigraf%C3%ADa%29%3A%0ACantidad%20aproximada%3A%0AUso%20o%20requerimiento%3A`;
const formspreeEndpoint = "https://formspree.io/f/meajblbz";
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Emilio%20Carranza%201021%20Int.%20113%2C%20Col.%20Bur%C3%B3cratas%2C%20Piedras%20Negras%2C%20Coahuila%2C%20Mexico";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/firmabordadospiedras" },
  { label: "Instagram", href: "https://www.instagram.com/firmabordados/" },
  { label: "X", href: "https://x.com/firmabordados" },
];

const catalogues = [
  {
    number: "01",
    label: "BigBang",
    detail: "Catálogo corporativo · PDF",
    url: "/catalogos/CATALOGO_BIGBANG_2019.pdf",
    size: "13.6 MB",
    accent: "bg-[#0d4c9e]",
    coverText: "text-white",
  },
  {
    number: "02",
    label: "Soul & Blues 2025",
    detail: "Uniformes · PDF",
    url: "/catalogos/SOUL_BLUES_2025.pdf",
    size: "8.0 MB",
    accent: "bg-[#f3bd25]",
    coverText: "text-[#123d80]",
  },
  {
    number: "03",
    label: "M&O",
    detail: "Catálogo de prendas · PDF",
    url: "/catalogos/Catalogo_MyO_3.pdf",
    size: "3.8 MB",
    accent: "bg-[#df2b2c]",
    coverText: "text-white",
  },
  {
    number: "04",
    label: "Dickies 2026",
    detail: "Ropa de trabajo · PDF",
    url: "/catalogos/Dickies_2026.pdf",
    size: "23.4 MB",
    accent: "bg-[#183d79]",
    coverText: "text-white",
  },
];

const navItems = [
  ["Capacidades", "#capacidades"],
  ["Cómo solicitar", "#solicitar"],
  ["Catálogos", "#catalogos"],
  ["Preguntas", "#preguntas"],
  ["Nuestro trabajo", "#acerca"],
  ["Contacto", "#contacto"],
];

PLACEHOLDER_BODY
