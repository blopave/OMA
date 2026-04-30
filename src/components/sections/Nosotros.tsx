import Link from "next/link";
import { Section } from "../primitives/Section";
import { Grid } from "../primitives/Grid";
import { Stack } from "../primitives/Stack";
import { Heading } from "../Heading";
import { Reveal } from "../Reveal";

const EQUIPO = [
  { name: "Juli Cutrin", role: "Asesora integral" },
  { name: "Miriam Coria", role: "Miri" },
  { name: "Elsa Delelisi", role: "Elsi" },
  { name: "Ale Montiel", role: "" },
  { name: "Stella Maris de la Pina", role: "" },
];

const MATRICULADOS = [
  { name: "Raúl Alvarez", role: "Broker CUCICBA" },
  { name: "Ezequiel Marcelo", role: "Matrícula Provincia BA" },
];

export function Nosotros() {
  return (
    <Section id="nosotros" number="01" eyebrow="Quiénes somos">
      <Grid>
        <Reveal className="col-span-12 lg:col-span-7">
          <Heading as="h2" size="display" className="max-w-[16ch]">
            Somos <span className="italic">OMA.KASAS</span>
          </Heading>

          <Stack gap="md" className="mt-(--spacing-block) max-w-prose text-body-lg text-ink/85">
            <p>
              <em className="font-display italic">OMA</em>, en alemán, significa
              abuela. Y no es casualidad. Es también el espíritu del{" "}
              <em className="font-display italic">omakase</em> japonés — la
              confianza absoluta en quien tiene el oficio.
            </p>
            <p className="font-display italic text-display-sm leading-tight text-ink mt-4 max-w-[20ch]">
              Hay una sabiduría en eso que no se estudia.
            </p>
          </Stack>
        </Reveal>

        <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={120}>
          <p className="section-number">El equipo</p>
          <ul className="mt-6 editorial-rule">
            {EQUIPO.map((member) => (
              <li
                key={member.name}
                className="flex items-baseline justify-between gap-4 py-3 border-b border-ash/60"
              >
                <span className="font-display text-body-lg">{member.name}</span>
                {member.role && (
                  <span className="font-mono text-caption uppercase tracking-[0.1em] text-ink-muted">
                    {member.role}
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className="section-number mt-10">Matriculados</p>
          <ul className="mt-6 editorial-rule">
            {MATRICULADOS.map((member) => (
              <li
                key={member.name}
                className="flex items-baseline justify-between gap-4 py-3 border-b border-ash/60"
              >
                <span className="font-display text-body-lg">{member.name}</span>
                <span className="font-mono text-caption uppercase tracking-[0.1em] text-ink-muted">
                  {member.role}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/equipo"
            className="mt-8 inline-block font-mono text-caption uppercase tracking-[0.14em] link-editorial"
          >
            Conocé al equipo completo →
          </Link>
        </Reveal>
      </Grid>
    </Section>
  );
}
