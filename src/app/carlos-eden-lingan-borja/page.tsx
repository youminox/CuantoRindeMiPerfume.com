import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario Oficial",
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), fundador, propietario legal y director editorial de CuantoRindeMiPerfume.com. Transparencia E-E-A-T, trayectoria empresarial y contacto oficial.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de CuantoRindeMiPerfume.com",
    description:
      "Información verificada sobre la titularidad, el propósito editorial y el contacto directo de CuantoRindeMiPerfume.com.",
    url: CANONICAL_URL,
    type: "profile",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de CuantoRindeMiPerfume.com",
    description:
      "Página oficial de titularidad y dirección editorial de CuantoRindeMiPerfume.com, propiedad de Carlos Eden Lingan Borja (Charlie Lingan).",
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Fundador, Propietario Legal y Director Editorial",
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: SITE_URL,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Dark Editorial Atelier Banner (Layout Variant 2) */}
      <section className="atelier-stage border-b border-[#2d2621]">
        <div className="atelier-grid" />
        <div className="wrap relative z-10 py-14 sm:py-20">
          <nav
            aria-label="Ruta de navegación"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-[#b9afa3]"
          >
            <Link href="/" className="transition-colors hover:text-[#f7ebd2]">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#f7ebd2]">Titularidad Oficial</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c8962e]/40 bg-[#c8962e]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#f7ebd2]">
              Transparencia Editorial · E-E-A-T
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#d6cec4] sm:text-lg">
              <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
              </strong>
              , fundador, titular legal y director editorial responsable de la operación, los
              criterios de medición y la independencia informativa del proyecto.
            </p>
          </div>
        </div>
      </section>

      {/* Variant 2: Editorial Two-Column Narrative + Credential Sidebar */}
      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Main Editorial Narrative (7 cols) */}
          <div className="space-y-8 lg:col-span-7">
            <article className="perfume-card p-7 sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
                01 · Propósito de {SITE_DOMAIN}
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171412] sm:text-3xl">
                Por qué creamos una guía matemática y honesta sobre el rendimiento de perfumes
              </h2>
              <div className="prose-crmp mt-4">
                <p>
                  Comprar un perfume suele ser una decisión impulsada por campañas publicitarias y
                  descripciones poéticas que rara vez responden a lo más práctico: cuántas
                  pulverizaciones entrega realmente un frasco de 30 ml, 50 ml, 100 ml o 200 ml,
                  cuántos meses durará con tu rutina diaria y cuánto te cuesta cada puesta real.
                </p>
                <p>
                  <strong>{SITE_DOMAIN}</strong> nació precisamente para cubrir ese vacío con
                  herramientas claras y análisis aterrizados. Reunimos calculadoras de sprays y
                  costo por aplicación, comparativas entre concentraciones (EDT, EDP, Parfum y
                  Elixir) y evaluaciones honestas de perfumes de diseñador, casas árabes, opciones
                  económicas y atomizadores de viaje en Amazon. El objetivo es simple: ahorrarte
                  compras a ciegas, dinero desperdiciado y frustraciones por baja fijación.
                </p>
              </div>
            </article>

            <article className="perfume-card p-7 sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
                02 · Responsabilidad Editorial y Cumplimiento
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171412] sm:text-3xl">
                Transparencia alineada con E-E-A-T, Google AdSense y Amazon Afiliados
              </h2>
              <div className="prose-crmp mt-4">
                <p>
                  La identidad del propietario y responsable editorial de{" "}
                  <strong>{SITE_DOMAIN}</strong> se publica de forma abierta y verificable en
                  cumplimiento de las directrices de calidad <strong>E-E-A-T</strong> de Google, las
                  políticas de transparencia de <strong>Google AdSense</strong> y el{" "}
                  <strong>Acuerdo Operativo del Programa de Afiliados de Amazon</strong>.
                </p>
                <p>
                  Cada ficha técnica, guía comparativa y fórmula de nuestra calculadora se revisa
                  con criterio independiente: ninguna marca ni vendedor puede comprar una posición
                  en nuestros listados ni suavizar los puntos débiles de una fragancia. Cuando
                  enlazamos productos en Amazon España o Amazon Estados Unidos, declaramos con
                  claridad la relación de afiliación sin alterar nunca el precio final del lector.
                </p>
              </div>
            </article>

            <article className="rounded-3xl border border-[#c8962e]/35 bg-gradient-to-br from-[#fffdf9] to-[#f7ebd2]/45 p-7 sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#5c2434]">
                03 · Perfil Oficial del Autor
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171412]">
                Más proyectos y publicaciones digitales
              </h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-[#3b342e]">
                Además de dirigir la hoja de ruta editorial y las herramientas interactivas de{" "}
                {SITE_DOMAIN}, puedes conocer la trayectoria personal, iniciativas digitales y
                portafolio completo de{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener"
                  className="font-bold text-[#5c2434] underline decoration-[#c8962e] decoration-2 underline-offset-4 transition-colors hover:text-[#171412]"
                >
                  Charlie Lingan
                </a>
                , donde centraliza su trabajo como creador de medios especializados, análisis de
                productos y proyectos de utilidad práctica en internet.
              </p>
            </article>
          </div>

          {/* Right Credential & Contact Sidebar (5 cols) */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            {/* Business Trajectory Credential Card */}
            <div className="rounded-3xl border border-[#2d2621] bg-[#171412] p-7 text-[#d6cec4] shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#c8962e]">
                  Credencial Empresarial
                </span>
                <span className="rounded-full border border-[#c8962e]/35 bg-[#231e1b] px-3 py-0.5 font-mono text-[11px] text-[#f7ebd2]">
                  {LEGAL_OWNER.location}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold text-white">
                Trayectoria y Construcción de Marcas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b9afa3]">
                Carlos Eden Lingan Borja (Charlie Lingan) es un emprendedor digital y constructor de
                marcas consolidadas con foco en soluciones prácticas, comercio electrónico y medios
                temáticos orientados a decisiones de compra bien informadas.
              </p>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f7ebd2]">
                  Referencias de Trayectoria Empresarial
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  <div className="rounded-2xl border border-white/10 bg-[#231e1b] px-4 py-3">
                    <p className="font-display text-base font-bold text-white">You Minox</p>
                    <p className="mt-0.5 text-xs text-[#b9afa3]">
                      Marca consolidada en cuidado capilar y comercio digital.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#231e1b] px-4 py-3">
                    <p className="font-display text-base font-bold text-white">Venzzio</p>
                    <p className="mt-0.5 text-xs text-[#b9afa3]">
                      Proyecto comercial y desarrollo de línea de productos propios.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#231e1b] px-4 py-3">
                    <p className="font-display text-base font-bold text-white">Proflimsa</p>
                    <p className="mt-0.5 text-xs text-[#b9afa3]">
                      Iniciativa empresarial enfocada en soluciones profesionales de limpieza.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Official Contact Card */}
            <div className="perfume-card p-7">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
                Contacto Directo Oficial
              </span>
              <h2 className="mt-2 font-display text-xl font-extrabold text-[#171412]">
                ¿Dudas, correcciones o propuestas?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#574e47]">
                Si tienes preguntas sobre el rendimiento de un perfume, quieres reportar una
                corrección editorial en nuestras guías o plantear una consulta comercial o legal
                sobre <strong>{SITE_DOMAIN}</strong>, escríbenos directamente al correo oficial:
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-[#5c2434] px-5 py-3.5 font-mono text-sm font-bold text-[#f7ebd2] transition-colors hover:bg-[#171412]"
              >
                info@charlielingan.com
              </a>
              <p className="mt-3 text-xs text-[#574e47]">
                Titular responsable: <strong>{LEGAL_OWNER.name}</strong>
              </p>
            </div>

            {/* Internal Trust Navigation */}
            <div className="rounded-3xl border border-[#e8e0d4] bg-white p-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#171412]">
                Documentación del Sitio
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/calculadora/"
                    className="font-medium text-[#5c2434] underline-offset-4 hover:underline"
                  >
                    Calculadora de Sprays y Costo por Uso →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sobre-nosotros/"
                    className="font-medium text-[#3b342e] underline-offset-4 hover:text-[#5c2434] hover:underline"
                  >
                    Sobre Nosotros y Metodología Editorial →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/aviso-de-afiliados/"
                    className="font-medium text-[#3b342e] underline-offset-4 hover:text-[#5c2434] hover:underline"
                  >
                    Aviso de Afiliados de Amazon →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/aviso-legal/"
                    className="font-medium text-[#3b342e] underline-offset-4 hover:text-[#5c2434] hover:underline"
                  >
                    Aviso Legal y Privacidad →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
