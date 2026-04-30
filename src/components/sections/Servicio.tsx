import { Section } from "../primitives/Section";
import { Grid } from "../primitives/Grid";
import { Heading } from "../Heading";
import { Reveal } from "../Reveal";

const TRACK_1_PASOS = [
  { label: "Onboarding", text: "Reunión con todas las partes. Sin juicios, sin apuros." },
  { label: "Diagnóstico", text: "Análisis legal, emocional y de tiempos. Decidimos juntos cómo avanzar." },
];

const TRACK_2_PASOS = [
  { label: "Tasación", text: "Informe honesto del valor real, sin promesas infladas." },
  { label: "Acompañamiento", text: "Estamos al lado tuyo en cada paso. Respondemos, contenemos, guiamos." },
  { label: "Cierre", text: "Que cierre bien. Legal, económica y emocionalmente." },
];

export function Servicio() {
  return (
    <Section id="servicio" number="02" eyebrow="El servicio" tone="linen">
      <Reveal>
        <Heading as="h2" size="display" className="max-w-[20ch]">
          Cada situación es <span className="italic">única.</span>
        </Heading>
      </Reveal>

      <Grid className="mt-(--spacing-section-tight)">
        <Reveal className="col-span-12 lg:col-span-6">
          <p className="section-number">Track 1 · Procesos complejos</p>
          <Heading as="h3" size="display-sm" className="mt-4 italic text-terracotta">
            Cuando la situación es más que una venta.
          </Heading>
          <p className="mt-6 text-body text-ink/80 max-w-prose">
            Separaciones, herencias, sucesiones, sociedades que se disuelven.
            Una propiedad en el centro de algo más complejo que una transacción.
          </p>

          <ol className="mt-(--spacing-block) editorial-rule">
            {TRACK_1_PASOS.map((paso, i) => (
              <li
                key={paso.label}
                className="grid grid-cols-12 gap-4 py-5 border-b border-ash/60"
              >
                <span className="col-span-2 font-mono text-caption uppercase tracking-[0.12em] text-ink-muted pt-1">
                  0{i + 1}
                </span>
                <div className="col-span-10">
                  <h4 className="font-display text-body-lg">{paso.label}</h4>
                  <p className="mt-1 text-body text-ink/75">{paso.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="col-span-12 lg:col-span-6" delay={120}>
          <p className="section-number">Track 2 · Ventas residenciales</p>
          <Heading as="h3" size="display-sm" className="mt-4 italic text-terracotta">
            Tu venta, con acompañamiento real.
          </Heading>
          <p className="mt-6 text-body text-ink/80 max-w-prose">
            Para quienes quieren vender con un servicio que va mucho más allá
            de publicar un aviso.
          </p>

          <ol className="mt-(--spacing-block) editorial-rule">
            {TRACK_2_PASOS.map((paso, i) => (
              <li
                key={paso.label}
                className="grid grid-cols-12 gap-4 py-5 border-b border-ash/60"
              >
                <span className="col-span-2 font-mono text-caption uppercase tracking-[0.12em] text-ink-muted pt-1">
                  0{i + 1}
                </span>
                <div className="col-span-10">
                  <h4 className="font-display text-body-lg">{paso.label}</h4>
                  <p className="mt-1 text-body text-ink/75">{paso.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Grid>
    </Section>
  );
}
