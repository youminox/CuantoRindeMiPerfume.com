import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#171412]">
        No encontramos esa guía de perfumería
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#574e47]">
        La URL solicitada no existe o cambió de ubicación. Puedes usar nuestra calculadora de
        rendimiento o explorar todas las categorías activas.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#171412] px-5 py-2.5 text-xs font-bold text-[#f7ebd2]"
        >
          Volver al Inicio
        </Link>
        <Link
          href="/calculadora/"
          className="rounded-full border border-[#e0d6c6] bg-white px-5 py-2.5 text-xs font-bold text-[#171412]"
        >
          Abrir Calculadora
        </Link>
      </div>
    </div>
  );
}
