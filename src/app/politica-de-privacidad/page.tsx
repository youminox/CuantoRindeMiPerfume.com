import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, protección de datos, cookies y servicios de terceros en CuantoRindeMiPerfume.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl prose-crmp">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
          Protección de Datos
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
          Política de Privacidad
        </h1>

        <p className="mt-6">
          El responsable del tratamiento de los datos recogidos a través de{" "}
          <strong>{SITE_DOMAIN}</strong> es <strong>{LEGAL_OWNER.name}</strong>, domiciliado en{" "}
          <strong>{LEGAL_OWNER.location}</strong>, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#5c2434] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2>1. Datos recopilados</h2>
        <p>
          La navegación general y el uso de la calculadora interactiva de perfumes se ejecutan
          directamente en tu navegador sin requerir registro ni datos personales identificativos. Si
          utilizas voluntariamente nuestro chat de asesoría online, almacenamos los mensajes de la
          consulta y un identificador técnico anónimo de sesión para ofrecer respuestas coherentes y
          dar soporte desde nuestro panel de administración.
        </p>

        <h2>2. Cookies, Publicidad (Google AdSense) y Afiliación (Amazon)</h2>
        <p>
          Este sitio utiliza Google AdSense para mostrar anuncios relevantes y enlaces del Programa
          de Afiliados de Amazon (`amazon.es` y `amazon.com`). Google y proveedores externos pueden
          emplear cookies para publicar anuncios basados en visitas anteriores del usuario. Puedes
          gestionar o desactivar las cookies desde la configuración de tu navegador o mediante la
          configuración de anuncios de Google.
        </p>

        <h2>3. Derechos del Usuario</h2>
        <p>
          Puedes solicitar en cualquier momento el acceso, rectificación o eliminación de cualquier
          dato asociado a una consulta enviada a través del sitio escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#5c2434] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
