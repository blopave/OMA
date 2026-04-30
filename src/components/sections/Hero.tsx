import { Container } from "../primitives/Container";
import { Heading } from "../Heading";
import { BrandMark } from "../BrandMark";
import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section className="relative pt-10 pb-(--spacing-section-tight)">
      <Container>
        {/* ── Masthead — la "tapa" del sitio ─────────────────────────── */}
        <header>
          <div className="flex items-baseline justify-between border-t border-ash pt-4">
            <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
              § 00 — Inicio
            </span>
            <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
              Buenos Aires · MMXXVI
            </span>
          </div>

          <div className="mt-8 md:mt-12">
            <BrandMark size="hero" className="block" />
          </div>

          <div className="mt-8 md:mt-12 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-ash pb-4">
            <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
              Asesoramiento integral inmobiliario
            </span>
            <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
              Liderado por Juli Cutrin
            </span>
          </div>
        </header>

        {/* ── Headline editorial ────────────────────────────────────── */}
        <div className="mt-(--spacing-section)">
          <div className="grid grid-cols-12 gap-x-6">
            <Reveal className="col-span-12 lg:col-span-10 lg:col-start-2">
              <Heading as="h1" size="display-xl" className="max-w-[18ch]">
                Una de las decisiones más importantes de tu vida.{" "}
                <span className="italic text-terracotta/90">Confiánosla.</span>
              </Heading>

              <div className="mt-(--spacing-block) flex flex-wrap items-center gap-x-10 gap-y-4">
                <a href="#nosotros" className="link-editorial text-body">
                  Cómo trabajamos →
                </a>
                <a href="#contacto" className="link-editorial text-body">
                  Hablemos →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
