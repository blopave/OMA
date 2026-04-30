import { Container } from "./primitives/Container";
import { Grid } from "./primitives/Grid";
import { Stack } from "./primitives/Stack";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="bg-ink text-bone mt-(--spacing-section)">
      <Container>
        <div className="py-(--spacing-section-tight)">
          <Grid className="gap-y-16">
            <div className="col-span-12 lg:col-span-5">
              <BrandMark size="lg" className="text-bone" />
              <p className="mt-6 max-w-sm text-body text-bone/70">
                Servicio de asesoramiento integral inmobiliario.
                <br />
                Buenos Aires.
              </p>
            </div>

            <div className="col-span-6 lg:col-span-3">
              <p className="font-mono text-caption uppercase tracking-[0.14em] text-bone/60">
                Contacto
              </p>
              <Stack gap="sm" className="mt-4 text-body">
                <a
                  href="https://wa.me/5491141791421"
                  className="link-editorial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +54 9 11 4179 1421
                </a>
                <a
                  href="https://instagram.com/oma.kasas"
                  className="link-editorial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @oma.kasas
                </a>
                <a href="mailto:hola@omakasas.com.ar" className="link-editorial">
                  hola@omakasas.com.ar
                </a>
              </Stack>
            </div>

            <div className="col-span-6 lg:col-span-4">
              <p className="font-mono text-caption uppercase tracking-[0.14em] text-bone/60">
                Matriculados
              </p>
              <Stack gap="sm" className="mt-4 text-body text-bone/80">
                <span>Raúl Alvarez · Broker CUCICBA</span>
                <span>Ezequiel Marcelo · Matrícula Provincia BA</span>
              </Stack>
            </div>
          </Grid>

          <div className="mt-(--spacing-block) pt-8 border-t border-bone/15 flex flex-col md:flex-row justify-between gap-4">
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-bone/50">
              © {new Date().getFullYear()} OMA.KASAS — Buenos Aires, Argentina
            </p>
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-bone/50">
              Hecho con oficio.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
