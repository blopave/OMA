import { cx } from "@/lib/cx";
import { Enso } from "./Enso";

/**
 * Marca tipográfica de OMA.KASAS.
 *
 * El ensō ocupa el lugar del punto entre OMA y KASAS. Es el centro
 * espiritual del nombre — la pausa de OM, la confianza del omakase,
 * la sabiduría de la abuela — todo en un único trazo.
 */
type BrandMarkSize = "sm" | "default" | "lg" | "hero";

export function BrandMark({
  size = "default",
  className,
}: {
  size?: BrandMarkSize;
  className?: string;
}) {
  const sizeClass =
    size === "hero"
      ? "text-[clamp(3.5rem,15vw,13rem)]"
      : size === "lg"
        ? "text-display-sm"
        : size === "sm"
          ? "text-body-lg"
          : "text-lead";

  // El stroke (en unidades del viewBox 0–100) se afina a tamaños grandes
  // para que el ensō no se vea demasiado "marker" cuando escala.
  const ensoStroke =
    size === "hero" ? 4 : size === "lg" ? 7 : size === "sm" ? 11 : 9;

  // Espacio entre OMA / Enso / KASAS: relativo al em para mantener proporción.
  const ensoSize =
    size === "hero" ? "h-[0.45em] w-[0.45em]" : "h-[0.55em] w-[0.55em]";

  return (
    <span
      className={cx(
        "inline-flex items-center font-display tracking-[-0.03em] leading-none",
        size === "hero" ? "gap-[0.06em]" : "gap-[0.12em]",
        sizeClass,
        className,
      )}
      aria-label="OMA.KASAS"
    >
      <span>OMA</span>
      <Enso
        strokeWidth={ensoStroke}
        className={cx("text-terracotta mt-[0.05em]", ensoSize)}
      />
      <span>KASAS</span>
    </span>
  );
}
