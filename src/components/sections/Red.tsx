import { Section } from "../primitives/Section";
import { Grid } from "../primitives/Grid";
import { Heading } from "../Heading";
import { Reveal } from "../Reveal";

const ALIADOS = [
  {
    name: "Hausler",
    rol: "Cajas de seguridad privadas",
  },
  {
    name: "Neft Marketing",
    rol: "Marketing inmobiliario",
  },
];

export function Red() {
  return (
    <Section id="red" number="05" eyebrow="Con quiénes trabajamos">
      <Reveal>
        <Heading as="h2" size="display" className="max-w-[18ch]">
          No trabajamos <span className="italic">solos.</span>
        </Heading>
      </Reveal>

      <Grid className="mt-(--spacing-section-tight)">
        <div className="col-span-12 lg:col-span-6">
          <p className="section-number">Aliados estratégicos</p>
          <ul className="mt-8 editorial-rule">
            {ALIADOS.map((aliado) => (
              <li
                key={aliado.name}
                className="flex items-baseline justify-between gap-4 py-5 border-b border-ash/60"
              >
                <span className="font-display text-body-lg">{aliado.name}</span>
                <span className="font-mono text-caption uppercase tracking-[0.1em] text-ink-muted text-right">
                  {aliado.rol}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <p className="section-number">Red de profesionales</p>
          <p className="mt-8 font-display italic text-lead text-ink max-w-prose">
            Escribanos, abogados, contadores, agrimensores. Los nuestros o los
            tuyos — el equipo funciona igual.
          </p>
        </div>
      </Grid>
    </Section>
  );
}
