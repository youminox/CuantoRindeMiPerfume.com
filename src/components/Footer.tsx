import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#2d2621] bg-[#171412] text-[#d6cec4]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5c2434] to-[#c8962e] text-sm">
                🧴
              </span>
              {SITE_DOMAIN}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#b9afa3]">
              Guía independiente en español para calcular cuánto rinde cada perfume según sus
              mililitros, pulverizaciones y costo por aplicación, con reseñas reales de fragancias
              de diseñador, árabes, económicas y accesorios en Amazon.
            </p>
            <p className="mt-4 font-mono text-xs text-[#9c9184]">
              {LEGAL_OWNER.location} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-[#f7ebd2]">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#f7ebd2]">
              Categorías y Guías
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/${c.id}/`}
                    className="text-sm text-[#c7bdb2] transition-colors hover:text-[#f7ebd2]"
                  >
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#f7ebd2]">
              Herramientas y Legal
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/calculadora/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Calculadora de Sprays y Costo
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Índice Completo de Guías
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Aviso de Afiliados Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="text-[#c7bdb2] hover:text-[#f7ebd2]">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[#9c9184]">
          <p>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
            adscritas que cumplen los requisitos aplicables en Amazon.es y Amazon.com sin coste
            adicional para el lector.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {SITE_DOMAIN}. Todos los derechos reservados.{" "}
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#f7ebd2] underline decoration-[#c8962e]/60 underline-offset-4 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
