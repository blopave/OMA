import Link from "next/link";
import { Container } from "./primitives/Container";
import { BrandMark } from "./BrandMark";
import { MobileNav } from "./MobileNav";

const NAV = [
  { href: "/equipo", label: "Equipo" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/#comprar", label: "Comprar" },
  { href: "/#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-bone/85 backdrop-blur-sm">
      <Container>
        <div className="flex items-center justify-between py-5 editorial-rule border-t-0 border-b">
          <Link href="/" aria-label="OMA.KASAS — Inicio" className="block">
            <BrandMark size="sm" />
          </Link>

          <nav aria-label="Navegación principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/#contacto"
            className="hidden md:inline-flex font-mono text-caption uppercase tracking-[0.14em] link-editorial"
          >
            Hablemos →
          </Link>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
