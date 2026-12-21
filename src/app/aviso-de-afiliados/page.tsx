import type { Metadata } from "next";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Información transparente sobre la participación de CuantoRindeMiPerfume.com en el Programa de Afiliados de Amazon España y Amazon.com.",
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl prose-crmp">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
          Transparencia Comercial
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
          Aviso de Afiliados de Amazon
        </h1>

        <p className="mt-6">
          <strong>{SITE_DOMAIN}</strong> (propiedad de <strong>{LEGAL_OWNER.name}</strong>,
          domiciliado en {LEGAL_OWNER.location}) participa en el Programa de Afiliados de Amazon EU
          (Amazon.es) y en el Programa de Afiliados de Amazon Services LLC (Amazon.com), programas
          de publicidad diseñados para ofrecer a sitios web independientes un modo de obtener
          comisiones mediante enlaces hacia <strong>Amazon.es</strong> (ID de rastreo:{" "}
          <code>{AMAZON_TAG_ES}</code>) y <strong>Amazon.com</strong> (ID de rastreo:{" "}
          <code>{AMAZON_TAG_US}</code>).
        </p>

        <h2>Declaración Oficial</h2>
        <p>
          En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen
          los requisitos aplicables. Amazon y el logotipo de Amazon son marcas comerciales de
          Amazon.com, Inc. o sus filiales.
        </p>

        <h2>¿Afecta esto al precio que paga el usuario?</h2>
        <p>
          <strong>No.</strong> El precio del perfume, atomizador o accesorio en Amazon es
          exactamente el mismo tanto si accedes desde un enlace de {SITE_DOMAIN} como si entras
          directamente. Todos los enlaces salientes de afiliado llevan los atributos{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> en cumplimiento de las directrices de
          Google.
        </p>

        <h2>Independencia Editorial</h2>
        <p>
          Nuestras valoraciones, pros, contras y cálculos de rendimiento por mililitro y spray son
          100% independientes. Ninguna casa perfumista paga por alterar posiciones en nuestros
          rankings ni por ocultar puntos débiles de una fragancia. Para cualquier consulta escribe a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#5c2434] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
