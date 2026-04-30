import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cx } from "@/lib/cx";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/primitives/Container";
import { Grid } from "@/components/primitives/Grid";
import { Stack } from "@/components/primitives/Stack";
import { Heading } from "@/components/Heading";
import { PropertyVisual } from "@/components/PropertyVisual";
import { PROPERTIES, getPropertyBySlug } from "@/data/properties";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Propiedad no encontrada — OMA.KASAS" };

  return {
    title: `${property.neighborhood} — ${property.title} · OMA.KASAS`,
    description: property.intro,
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  return (
    <>
      <Header />
      <main id="contenido" className="flex-1">
        <section className="pt-10 pb-(--spacing-section-tight)">
          <Container>
            <header>
              <div className="flex items-baseline justify-between border-t border-ash pt-4">
                <Link
                  href="/propiedades"
                  className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted link-editorial"
                >
                  ← Volver a la cartera
                </Link>
                <span className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                  § {property.number} · {property.status}
                </span>
              </div>

              <div className="mt-(--spacing-block) grid grid-cols-12 gap-x-6">
                <div className="col-span-12 lg:col-span-8">
                  <Heading
                    as="h1"
                    size="display-xl"
                    className="max-w-[14ch]"
                  >
                    {property.neighborhood}
                  </Heading>
                  <p className="mt-4 font-display italic text-display-sm leading-tight text-terracotta max-w-[20ch]">
                    {property.title}
                  </p>
                </div>

                <div className="col-span-12 lg:col-span-3 lg:col-start-10 lg:self-end">
                  <p className="font-mono text-caption uppercase tracking-[0.14em] text-ink-muted">
                    Valor de venta
                  </p>
                  <p className="mt-2 font-display text-display-sm text-ink">
                    {property.price}
                  </p>
                </div>
              </div>
            </header>
          </Container>
        </section>

        <section className="pb-(--spacing-section-tight)">
          <Container>
            <PropertyVisual property={property} />
          </Container>
        </section>

        <section className="pb-(--spacing-section)">
          <Container>
            <Grid className="border-t border-ash pt-(--spacing-section-tight)">
              <div className="col-span-12 lg:col-span-7">
                <p className="section-number">La propiedad</p>
                <Stack
                  gap="md"
                  className="mt-6 max-w-prose text-body-lg text-ink/85"
                >
                  <p>{property.type}.</p>
                  <p>{property.description}</p>
                </Stack>
              </div>

              <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                <p className="section-number">Ficha técnica</p>
                <dl className="mt-6 editorial-rule">
                  <FichaItem label="Tipo" value={property.rooms} />
                  <FichaItem label="Superficie" value={`${property.area} m²`} />
                  <FichaItem label="Piso / planta" value={property.floor} />
                  <FichaItem label="Estado" value={property.status} />
                  <FichaItem label="Valor" value={property.price} accent />
                </dl>
              </div>
            </Grid>
          </Container>
        </section>

        <section className="pb-(--spacing-section)">
          <Container>
            <Grid className="border-t border-ash pt-(--spacing-section-tight)">
              <div className="col-span-12 lg:col-span-4">
                <p className="section-number">Lo que la hace única</p>
              </div>
              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {property.features.map((feature, i) => (
                    <li
                      key={feature}
                      className="flex items-baseline gap-4 border-b border-ash/60 pb-3"
                    >
                      <span className="font-mono text-caption uppercase tracking-[0.12em] text-ink-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-body-lg">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Grid>
          </Container>
        </section>

        <section className="bg-ink text-bone py-(--spacing-section-tight)">
          <Container>
            <Grid className="items-center">
              <div className="col-span-12 lg:col-span-7">
                <Heading as="h2" size="display" className="text-bone max-w-[18ch]">
                  ¿Querés conocerla{" "}
                  <span className="italic">en persona?</span>
                </Heading>
                <p className="mt-6 text-body-lg text-bone/75 max-w-prose">
                  Coordinamos visitas con calma — venís cuando podés y la
                  recorremos sin apuros.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                <Stack gap="md">
                  <a
                    href={`https://wa.me/5491141791421?text=${encodeURIComponent(
                      `Hola, me interesa la propiedad de ${property.neighborhood} (§ ${property.number}).`,
                    )}`}
                    className="font-display text-display-sm text-bone link-editorial self-start"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escribir →
                  </a>
                  <Link
                    href="/#contacto"
                    className="text-body-lg text-bone/75 link-editorial self-start"
                  >
                    O dejá tu consulta acá
                  </Link>
                </Stack>
              </div>
            </Grid>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

function FichaItem({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 border-b border-ash/60">
      <dt className="font-mono text-caption uppercase tracking-[0.12em] text-ink-muted">
        {label}
      </dt>
      <dd
        className={cx(
          "font-display text-body-lg",
          accent ? "text-terracotta" : "text-ink",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

