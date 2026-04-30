import { Section } from "../primitives/Section";
import { Grid } from "../primitives/Grid";
import { Stack } from "../primitives/Stack";
import { Heading } from "../Heading";
import { ContactForm } from "../ContactForm";
import { Reveal } from "../Reveal";

export function Contacto() {
  return (
    <Section id="contacto" number="06" eyebrow="Contacto" tone="ink">
      <Grid>
        <Reveal className="col-span-12 lg:col-span-6">
          <Heading as="h2" size="display" className="text-bone max-w-[14ch]">
            Hablemos.
          </Heading>
          <p className="mt-6 text-body-lg text-bone/70 max-w-prose">
            No hace falta tener todo claro para dar el primer paso. Para eso
            estamos.
          </p>

          <Stack gap="md" className="mt-(--spacing-block)">
            <a
              href="https://wa.me/5491141791421"
              className="text-display-sm font-display text-bone link-editorial self-start"
              target="_blank"
              rel="noopener noreferrer"
            >
              +54 9 11 4179 1421
            </a>
            <a
              href="https://instagram.com/oma.kasas"
              className="text-body-lg text-bone/85 link-editorial self-start"
              target="_blank"
              rel="noopener noreferrer"
            >
              @oma.kasas
            </a>
          </Stack>
        </Reveal>

        <Reveal className="col-span-12 lg:col-span-5 lg:col-start-8" delay={150}>
          <ContactForm />
        </Reveal>
      </Grid>
    </Section>
  );
}
