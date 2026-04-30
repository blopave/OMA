"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

const NAV = [
  { href: "/", label: "Inicio", n: "00" },
  { href: "/#nosotros", label: "Nosotros", n: "01" },
  { href: "/#servicio", label: "Servicio", n: "02" },
  { href: "/equipo", label: "Equipo", n: "·" },
  { href: "/propiedades", label: "Propiedades", n: "·" },
  { href: "/#vendemos", label: "Cómo vendemos", n: "03" },
  { href: "/#comprar", label: "Comprar", n: "04" },
  { href: "/#contacto", label: "Contacto", n: "06" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir menú"
        aria-expanded={open}
        className="md:hidden flex items-center gap-2 font-mono text-caption uppercase tracking-[0.14em] text-ink"
      >
        <span aria-hidden="true" className="flex flex-col gap-[5px]">
          <span className="block h-[1.5px] w-5 bg-ink" />
          <span className="block h-[1.5px] w-5 bg-ink" />
        </span>
        Menú
      </button>

      <div
        className={`fixed inset-0 z-50 bg-bone transition-opacity duration-500 md:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 py-5 border-b border-ash">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              aria-label="OMA.KASAS — Inicio"
            >
              <BrandMark size="sm" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
              className="font-mono text-caption uppercase tracking-[0.14em] text-ink"
            >
              Cerrar ✕
            </button>
          </div>

          <nav
            aria-label="Navegación principal"
            className="flex-1 overflow-y-auto px-6 pt-(--spacing-block)"
          >
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li
                  key={item.href}
                  className="border-b border-ash/60 last:border-b-0"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between gap-4 py-5"
                  >
                    <span className="font-display text-display-sm leading-none">
                      {item.label}
                    </span>
                    <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                      § {item.n}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-6 py-8 border-t border-ash">
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
              Directo
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href="https://wa.me/5491141791421"
                className="text-body-lg link-editorial self-start"
                target="_blank"
                rel="noopener noreferrer"
              >
                +54 9 11 4179 1421
              </a>
              <a
                href="https://instagram.com/oma.kasas"
                className="text-body-lg link-editorial self-start"
                target="_blank"
                rel="noopener noreferrer"
              >
                @oma.kasas
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
