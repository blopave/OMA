import { Section } from "../primitives/Section";
import { Grid } from "../primitives/Grid";
import { Heading } from "../Heading";
import { FloorPlan } from "../FloorPlan";
import { Reveal } from "../Reveal";

const CAPACIDADES = [
  {
    n: "01",
    title: "Homestaging",
    text: "Preparamos el espacio antes de fotografiarlo. Para que quien venga pueda imaginarse viviendo ahí.",
  },
  {
    n: "02",
    title: "Producción audiovisual",
    text: "Fotógrafos profesionales y un equipo de marketing especializado en el rubro. Cada imagen pensada para vender.",
  },
  {
    n: "03",
    title: "Video con drones",
    text: "Tomas aéreas que dan contexto, escala y perspectiva real al espacio.",
  },
  {
    n: "04",
    title: "Recorridos virtuales",
    text: "Para que cualquier interesado pueda visitar la propiedad desde donde esté, cuando quiera.",
  },
  {
    n: "05",
    title: "Planos y fichas técnicas",
    text: "Plano completo y ficha técnica de cada propiedad. El interesado se lleva una copia tras la visita.",
  },
];

export function Vendemos() {
  return (
    <Section id="vendemos" number="03" eyebrow="Cómo vendemos tu propiedad">
      <Reveal>
        <Heading as="h2" size="display" className="max-w-[18ch]">
          Tu propiedad, presentada{" "}
          <span className="italic">como merece.</span>
        </Heading>
      </Reveal>

      {/* FloorPlan featured — la prueba visual antes que el listado */}
      <Grid className="mt-(--spacing-section-tight) items-center">
        <Reveal className="col-span-12 lg:col-span-8">
          <FloorPlan />
        </Reveal>
        <Reveal className="col-span-12 lg:col-span-3 lg:col-start-10" delay={150}>
          <p className="section-number text-terracotta">El plano</p>
          <p className="mt-4 font-display italic text-display-sm leading-tight">
            Cada propiedad lleva el suyo.
          </p>
          <p className="mt-6 text-body text-ink/75">
            Dibujado en nuestro sistema gráfico. El interesado se lleva una
            copia tras la visita.
          </p>
        </Reveal>
      </Grid>

      <ul className="mt-(--spacing-section-tight) editorial-rule">
        {CAPACIDADES.map((cap) => (
          <li
            key={cap.n}
            className="border-b border-ash/60 py-8 first:pt-8"
          >
            <Grid className="gap-y-2">
              <div className="col-span-12 md:col-span-2">
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-terracotta">
                  § {cap.n}
                </span>
              </div>
              <div className="col-span-12 md:col-span-4">
                <Heading as="h3" size="display-sm">
                  {cap.title}
                </Heading>
              </div>
              <div className="col-span-12 md:col-span-6 md:col-start-7">
                <p className="text-body-lg text-ink/80 max-w-prose">
                  {cap.text}
                </p>
              </div>
            </Grid>
          </li>
        ))}
      </ul>
    </Section>
  );
}
