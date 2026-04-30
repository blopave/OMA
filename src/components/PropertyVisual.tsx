import { cx } from "@/lib/cx";
import { FloorPlan } from "./FloorPlan";
import type { Property } from "@/data/properties";

/**
 * Bloque visual de una propiedad. Soporta tres estados:
 *   - floorPlan === "sample" → reusa el FloorPlan de muestra
 *   - (a futuro) imagen real cuando llegue la sesión fotográfica
 *   - placeholder editorial cuando todavía no hay nada producido
 *
 * El placeholder NO es un "imagen no disponible" gris. Es una pieza
 * editorial: ratio 4:3, fondo linen, número de propiedad en mono enorme.
 */
export function PropertyVisual({
  property,
  className,
}: {
  property: Property;
  className?: string;
}) {
  if (property.floorPlan === "sample") {
    return (
      <FloorPlan
        title={`${property.neighborhood} — ${property.floor}`}
        area={`${property.area} m²`}
        caption={`§ ${property.number}`}
        className={className}
      />
    );
  }

  return (
    <figure className={cx("font-mono text-ink", className)}>
      <div className="relative aspect-[4/3] border border-ash bg-linen overflow-hidden">
        <div className="absolute top-6 left-6 flex items-baseline gap-3">
          <span className="text-caption uppercase tracking-[0.14em] text-ink-muted">
            §
          </span>
          <span className="text-caption uppercase tracking-[0.14em] text-ink-muted">
            {property.number}
          </span>
        </div>

        <div className="absolute top-6 right-6">
          <span className="text-caption uppercase tracking-[0.14em] text-ink-muted">
            {property.status}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[clamp(6rem,18vw,14rem)] text-ash leading-none select-none">
            {property.number}
          </span>
        </div>

        <div className="absolute bottom-6 left-6 right-6 flex items-baseline justify-between gap-4 border-t border-ash pt-4">
          <span className="text-caption uppercase tracking-[0.14em] text-ink-muted">
            Imagen próximamente
          </span>
          <span className="text-caption uppercase tracking-[0.14em] text-ink-muted">
            {property.area} m²
          </span>
        </div>
      </div>

      <figcaption className="mt-6 flex items-baseline justify-between gap-4 border-t border-ash pt-4 text-caption uppercase tracking-[0.14em] text-ink-muted">
        <span>§ {property.number}</span>
        <span>{property.neighborhood} — {property.floor}</span>
        <span>{property.area} m²</span>
      </figcaption>
    </figure>
  );
}
