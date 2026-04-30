import { cx } from "@/lib/cx";

/**
 * Ensō — el círculo zen dibujado de un solo trazo.
 *
 * Tres lecturas en una sola marca:
 *   · OM       — la totalidad y el vacío al mismo tiempo
 *   · Omakase  — origen japonés
 *   · Editorial — punto/sello tipográfico refinado
 *
 * El círculo es deliberadamente imperfecto (elíptico, levemente rotado, abierto
 * en el extremo superior) — los ensō verdaderos nunca son perfectos: se dibujan
 * en una respiración. Este SVG es placeholder hasta que un calígrafo produzca
 * la versión hecha a mano.
 */
export function Enso({
  className,
  strokeWidth = 8,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cx("block", className)}
    >
      <path
        d="M 78 26 a 36 38 -8 1 1 -42 -6"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
