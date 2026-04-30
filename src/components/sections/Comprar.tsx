import { Section } from "../primitives/Section";
import { Grid } from "../primitives/Grid";
import { Heading } from "../Heading";
import { Reveal } from "../Reveal";

const VOWS = [
  {
    eyebrow: "Primero",
    title: "Te escuchamos.",
    text: "Antes de mostrarte una propiedad, queremos entender qué buscás de verdad.",
  },
  {
    eyebrow: "Después",
    title: "Buscamos.",
    text: "Recorremos el mercado con criterio y te traemos solo lo que tiene sentido.",
  },
  {
    eyebrow: "Hasta el final",
    title: "Te acompañamos.",
    text: "En cada visita, en cada negociación y en cada decisión. Hasta que esté firmado.",
  },
];

export function Comprar() {
  return (
    <Section id="comprar" number="04" eyebrow="Buscá tu casa con nosotros" tone="linen">
      <Reveal>
        <Heading as="h2" size="display" className="max-w-[18ch]">
          Tu próxima casa, con quien{" "}
          <span className="italic">te entiende.</span>
        </Heading>
      </Reveal>

      <Grid className="mt-(--spacing-section-tight)">
        {VOWS.map((vow, i) => (
          <Reveal
            key={vow.title}
            className="col-span-12 md:col-span-4"
            delay={i * 100}
          >
            <p className="section-number text-terracotta">{vow.eyebrow}</p>
            <Heading as="h3" size="display-sm" className="mt-4">
              {vow.title}
            </Heading>
            <p className="mt-6 text-body text-ink/80">{vow.text}</p>
          </Reveal>
        ))}
      </Grid>

      <div className="mt-(--spacing-section-tight) editorial-rule pt-8">
        <p className="font-display text-lead max-w-[28ch]">
          ¿Encontraste algo por tu cuenta? Una segunda mirada a tiempo cambia
          el resultado.{" "}
          <a href="#contacto" className="link-editorial italic">
            Pedinos una.
          </a>
        </p>
      </div>
    </Section>
  );
}
