import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/primitives/Container";
import { Heading } from "@/components/Heading";
import { PropertyCard } from "@/components/PropertyCard";
import { PROPERTIES } from "@/data/properties";

export const metadata: Metadata = {
  title: "Propiedades — OMA.KASAS",
  description:
    "Cartera vigente de OMA.KASAS. Una selección curada de propiedades en Buenos Aires.",
};

export default function PropiedadesPage() {
  const vigentes = PROPERTIES.filter((p) => p.status === "vigente");

  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
        <section className="pt-10 pb-(--spacing-section-tight)">
          <Container>
            <header>
              <div className="flex items-baseline justify-between border-t border-ash pt-4">
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  § Propiedades
                </span>
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  {vigentes.length} vigentes · MMXXVI
                </span>
              </div>

              <div className="mt-(--spacing-block) grid grid-cols-12 gap-x-6">
                <div className="col-span-12 lg:col-span-9">
                  <Heading as="h1" size="display-xl" className="max-w-[14ch]">
                    Cartera <span className="italic">actual.</span>
                  </Heading>
                </div>
                <div className="col-span-12 lg:col-span-3 lg:col-start-10 lg:self-end">
                  <p className="font-display italic text-lead text-ink/85 max-w-prose">
                    Una selección curada. Pocas, bien presentadas.
                  </p>
                </div>
              </div>
            </header>
          </Container>
        </section>

        <section className="pb-(--spacing-section)">
          <Container>
            <ul className="border-t border-ash pt-(--spacing-section-tight)">
              {vigentes.map((property, i) => (
                <PropertyCard
                  key={property.slug}
                  property={property}
                  index={i}
                />
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
