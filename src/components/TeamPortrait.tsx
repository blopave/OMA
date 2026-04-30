import { cx } from "@/lib/cx";
import type { TeamMember } from "@/data/team";

/**
 * Retrato editorial del equipo. Placeholder en blanco y negro mientras
 * no haya sesión fotográfica.
 *
 * Cumple con la "Capa 1" del sistema fotográfico de OMA: editorial / marca →
 * blanco y negro. Cuando lleguen los retratos reales se reemplaza el bloque
 * central por una <Image> manteniendo el frame editorial (caption inferior,
 * número de sección, etc.).
 */
export function TeamPortrait({
  member,
  className,
}: {
  member: TeamMember;
  className?: string;
}) {
  const initials = member.name
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  return (
    <figure className={cx("font-mono text-bone", className)}>
      <div className="relative aspect-[4/5] bg-ink overflow-hidden">
        <div className="absolute top-6 left-6">
          <span className="text-caption uppercase tracking-[0.14em] text-bone/55">
            § {member.number}
          </span>
        </div>
        <div className="absolute top-6 right-6">
          <span className="text-caption uppercase tracking-[0.14em] text-bone/55">
            Buenos Aires
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-bone/80 text-[clamp(6rem,17vw,13rem)] leading-none select-none tracking-[-0.04em]">
            {initials}
          </span>
        </div>

        <div className="absolute bottom-6 left-6 right-6 flex items-baseline justify-between gap-4 border-t border-bone/20 pt-3">
          <span className="text-caption uppercase tracking-[0.14em] text-bone/55">
            Retrato pendiente
          </span>
          <span className="text-caption uppercase tracking-[0.14em] text-bone/55">
            B/N · Editorial
          </span>
        </div>
      </div>

      <figcaption className="mt-6 flex items-baseline justify-between gap-4 border-t border-ash pt-4 text-caption uppercase tracking-[0.14em] text-ink-muted">
        <span>§ {member.number}</span>
        <span>{member.name}</span>
        <span className="text-right max-w-[20ch]">{member.role}</span>
      </figcaption>
    </figure>
  );
}
