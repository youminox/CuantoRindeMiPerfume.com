import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description:
    "Condiciones generales de uso del portal CuantoRindeMiPerfume.com, su calculadora de rendimiento y sus guías de perfumería.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl prose-crmp">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
          Condiciones de Uso
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
          Términos y Condiciones de Uso
        </h1>

        <p className="mt-6">
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location} · {LEGAL_OWNER.email}),
          implica la aceptación de las presentes condiciones de uso.
        </p>

        <h2>1. Carácter Informativo y Estimaciones de la Calculadora</h2>
        <p>
          Los cálculos de pulverizaciones totales, meses de duración y costo por aplicación tienen
          carácter orientativo. El volumen real por spray puede variar según la presión ejercida, la
          válvula del fabricante, la viscosidad de la concentración y las condiciones ambientales.
          Asimismo, la fijación de un perfume en piel depende del pH cutáneo, la hidratación y el
          clima.
        </p>

        <h2>2. Precios, Stock y Compras en Amazon</h2>
        <p>
          {SITE_DOMAIN} no vende perfumes ni gestiona envíos directamente. Los precios,
          disponibilidad y garantías mostrados en Amazon.es o Amazon.com pueden cambiar en cualquier
          momento y dependen exclusivamente del vendedor correspondiente dentro de Amazon.
        </p>

        <h2>3. Propiedad Intelectual</h2>
        <p>
          Todos los textos, guías, código fuente, diseño e imágenes editoriales propias de{" "}
          {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas comerciales de casas perfumistas
          citadas pertenecen a sus respectivos propietarios y se mencionan únicamente con fines
          informativos y comparativos.
        </p>
      </div>
    </div>
  );
}
