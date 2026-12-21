import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular y canal oficial de contacto de CuantoRindeMiPerfume.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl prose-crmp">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
          Información Legal
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
          Aviso Legal y Contacto
        </h1>

        <div className="mt-6 rounded-3xl border border-[#e8e0d4] bg-white p-6">
          <ul className="space-y-2 text-sm text-[#3b342e]">
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Titular:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.location}
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#5c2434] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
        </div>

        <h2>Contacto Editorial y Soporte</h2>
        <p>
          Si detectas algún dato desactualizado en nuestras fichas técnicas, deseas proponer un
          perfume o accesorio para analizar o tienes consultas legales o de privacidad sobre{" "}
          {SITE_DOMAIN}, puedes escribir directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#5c2434] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
