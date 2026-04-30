import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/primitives/Container";
import { Grid } from "@/components/primitives/Grid";
import { Heading } from "@/components/Heading";
import { Reveal } from "@/components/Reveal";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { TEAM, MATRICULADOS } from "@/data/team";

export const metadata: Metadata = {
  title: "Equipo",
  description:
    "El equipo de OMA.KASAS. Cinco voces, dos matriculados, una manera de trabajar.",
};

export default function EquipoPage() {
  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
        <section className="pt-10 pb-(--spacing-section-tight)">
          <Container>
            <header>
              <div className="flex items-baseline justify-between border-t border-ash pt-4">
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  § Equipo
                </span>
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  {TEAM.length} integrantes · MMXXVI
                </span>
              </div>

              <div className="mt-(--spacing-block) grid grid-cols-12 gap-x-6">
                <div className="col-span-12 lg:col-span-9">
                  <Heading as="h1" size="display-xl" className="max-w-[12ch]">
                    El <span className="italic">equipo.</span>
                  </Heading>
                </div>
                <div className="col-span-12 lg:col-span-3 lg:col-start-10 lg:self-end">
                  <p className="font-display italic text-lead text-ink/85 max-w-prose">
                    Cinco voces, dos matriculados, una manera de trabajar.
                  </p>
                </div>
              </div>
            </header>
          </Container>
        </section>

        <section className="pb-(--spacing-section)">
          <Container>
            <ul className="border-t border-ash pt-(--spacing-section-tight)">
              {TEAM.map((member, i) => (
                <TeamMemberCard
                  key={member.slug}
                  member={member}
                  index={i}
                />
              ))}
            </ul>
          </Container>
        </section>

        <section className="bg-linen py-(--spacing-section)">
          <Container>
            <Reveal>
              <p className="section-number">Asociados</p>
              <Heading as="h2" size="display" className="mt-4 max-w-[18ch]">
                Matriculados, en{" "}
                <span className="italic">cada jurisdicción.</span>
              </Heading>
              <p className="mt-8 max-w-prose text-body-lg text-ink/80">
                Para que cada operación esté respaldada legal y
                profesionalmente, sin importar de qué lado de la General Paz
                esté la propiedad.
              </p>
            </Reveal>

            <Grid className="mt-(--spacing-section-tight) editorial-rule pt-(--spacing-block)">
              {MATRICULADOS.map((m, i) => (
                <Reveal
                  key={m.name}
                  className="col-span-12 md:col-span-6"
                  delay={i * 100}
                >
                  <p className="font-mono text-caption uppercase tracking-[0.14em] text-terracotta">
                    {m.scope}
                  </p>
                  <Heading as="h3" size="display-sm" className="mt-4">
                    {m.name}
                  </Heading>
                  <p className="mt-2 font-mono text-caption uppercase tracking-[0.12em] text-ink-muted">
                    {m.matricula}
                  </p>
                  <p className="mt-6 text-body text-ink/80 max-w-prose">
                    {m.bio}
                  </p>
                </Reveal>
              ))}
            </Grid>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
