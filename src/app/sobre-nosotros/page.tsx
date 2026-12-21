import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce al equipo editorial de CuantoRindeMiPerfume.com y nuestra metodología técnica para evaluar pulverizaciones, fijación real, concentraciones y perfumes en Amazon.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl prose-crmp">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
          Equipo Editorial y Transparencia E-E-A-T
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
          Sobre {SITE_DOMAIN} y Cómo Evaluamos los Perfumes
        </h1>

        <p className="mt-6">
          <strong>{SITE_DOMAIN}</strong> es una guía independiente en español creada para responder
          con rigor matemático y criterio olfativo a una pregunta práctica que casi ninguna
          perfumería explica: <em>cuánto tiempo rinde realmente un frasco de perfume</em> y qué
          fragancias justifican su costo por aplicación.
        </p>

        <h2>Nuestra Metodología de Evaluación</h2>
        <p>
          A diferencia de reseñas meramente subjetivas, cada análisis y comparativa publicada en{" "}
          {SITE_DOMAIN} aplica cuatro criterios verificables:
        </p>
        <ul className="my-4 space-y-2 rounded-2xl border border-[#e8e0d4] bg-white p-6 text-sm text-[#3b342e]">
          <li>
            <strong>1. Volumen real por pulverización y rendimiento del frasco:</strong> Distinguimos
            entre atomizadores finos (0,07 ml/spray), estándar de diseñador (0,09 ml/spray) y
            atomizadores presurizados o de casas árabes (0,11–0,13 ml/spray) para calcular la vida
            útil exacta en días y meses.
          </li>
          <li>
            <strong>2. Concentración y costo por hora de fijación:</strong> Cruzamos el precio
            referencial en Amazon España y América con la cantidad de sprays necesarios por puesta
            en EDC, EDT, EDP, Parfum y Elixir.
          </li>
          <li>
            <strong>3. Catálogo real y disponibilidad verificable:</strong> Solo reseñamos modelos,
            casas perfumistas y accesorios (atomizadores recargables, viales decant, organizadores)
            comercializados en Amazon España (`amazon.es`) y Amazon USA/LatAm (`amazon.com`).
          </li>
          <li>
            <strong>4. Conservación y autenticidad:</strong> Promovemos buenas prácticas de
            almacenamiento (temperatura, luz UV, PAO) y verificación de lotes (batch codes) para que
            el lector proteja su inversión y evite falsificaciones.
          </li>
        </ul>

        <h2>Titularidad y Contacto Editorial</h2>
        <p>
          Este sitio web pertenece y es operado por <strong>{LEGAL_OWNER.name}</strong>,
          domiciliado en <strong>{LEGAL_OWNER.location}</strong>. Para consultas editoriales,
          correcciones técnicas o sugerencias de análisis puedes escribirnos a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#5c2434] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/calculadora/"
            className="rounded-full bg-[#171412] px-5 py-2.5 text-xs font-bold text-[#f7ebd2]"
          >
            Probar la Calculadora de Perfumes
          </Link>
          <Link
            href="/aviso-de-afiliados/"
            className="rounded-full border border-[#e0d6c6] bg-white px-5 py-2.5 text-xs font-bold text-[#3b342e]"
          >
            Leer Aviso de Afiliados
          </Link>
        </div>
      </div>
    </div>
  );
}
