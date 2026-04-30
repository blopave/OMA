import Link from "next/link";
import { cx } from "@/lib/cx";
import { Grid } from "./primitives/Grid";
import { Heading } from "./Heading";
import { PropertyVisual } from "./PropertyVisual";
import { Reveal } from "./Reveal";
import type { Property } from "@/data/properties";

/**
 * Entrada editorial de una propiedad en el listado /propiedades.
 *
 * El layout alterna lado de la imagen según el índice — herencia editorial
 * de revistas: evita el ritmo monótono de una grilla de cards y le da a
 * cada propiedad la dignidad de un spread.
 */
export function PropertyCard({
  property,
  index,
}: {
  property: Property;
  index: number;
}) {
  const reversed = index % 2 === 1;

  return (
    <li className="group border-b border-ash py-(--spacing-section-tight) first:pt-0">
      <Grid className="items-center gap-y-10">
        <Reveal
          className={cx(
            "col-span-12 lg:col-span-7",
            reversed ? "lg:col-start-6 lg:row-start-1" : "lg:col-start-1",
          )}
        >
          <PropertyVisual property={property} />
        </Reveal>

        <Reveal
          delay={120}
          className={cx(
            "col-span-12 lg:col-span-4",
            reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9",
          )}
        >
          <p className="section-number flex items-center gap-3">
            <span>§ {property.number}</span>
            <span aria-hidden="true">·</span>
            <span>{property.status}</span>
          </p>

          <Heading as="h2" size="display-sm" className="mt-4">
            {property.neighborhood}
          </Heading>

          <p className="mt-3 font-display italic text-lead text-terracotta leading-tight">
            {property.title}
          </p>

          <p className="mt-6 text-body text-ink/80 max-w-prose">
            {property.intro}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-caption uppercase tracking-[0.12em]">
            <div className="flex flex-col gap-1">
              <dt className="text-ink-muted">Sup.</dt>
              <dd className="text-ink">{property.area} m²</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-ink-muted">Tipo</dt>
              <dd className="text-ink">{property.rooms}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-ink-muted">Piso</dt>
              <dd className="text-ink">{property.floor}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-ink-muted">Valor</dt>
              <dd className="text-terracotta">{property.price}</dd>
            </div>
          </dl>

          <Link
            href={`/propiedades/${property.slug}`}
            className="mt-8 inline-flex items-center gap-2 link-editorial text-body"
          >
            Conocer la propiedad
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.2,0.6,0.2,1)] group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </Reveal>
      </Grid>
    </li>
  );
}
