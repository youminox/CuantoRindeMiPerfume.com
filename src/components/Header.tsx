"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

const NAV_LINKS = [
  { href: "/calculadora/", label: "Calculadora" },
  { href: "/perfumes-disenador-hombre/", label: "Hombre" },
  { href: "/perfumes-disenador-mujer/", label: "Mujer" },
  { href: "/perfumes-arabes-hombre-y-mujer/", label: "Árabes" },
  { href: "/decants-atomizadores-y-conservacion/", label: "Decants" },
  { href: "/guias/", label: "Todas las Guías" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e0d4]/80 bg-[#faf7f2]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#171412]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5c2434] to-[#9a6f0a] text-sm text-[#faf7f2] shadow-sm">
            🧴
          </span>
          <span>
            CuantoRinde<span className="text-[#9a6f0a]">MiPerfume</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#3b342e] transition-colors hover:text-[#9a6f0a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-full border border-[#5c2434]/25 bg-[#5c2434]/10 px-3.5 py-1.5 text-xs font-bold text-[#5c2434] transition hover:bg-[#5c2434] hover:text-white sm:inline-flex"
          >
            Asesor IA
          </button>
          <Link
            href="/calculadora/"
            className="rounded-full bg-[#171412] px-4 py-2 text-xs font-bold text-[#faf7f2] transition hover:bg-[#9a6f0a]"
          >
            Calcular Sprays
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#e8e0d4] bg-white text-[#171412] lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e8e0d4] bg-[#faf7f2] px-4 py-4 lg:hidden">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#574e47]">
            {SITE_DOMAIN}
          </p>
          <div className="grid gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[#171412] hover:bg-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
