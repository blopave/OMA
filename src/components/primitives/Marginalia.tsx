import { cx } from "@/lib/cx";

/**
 * Nota al margen — la "voz de abuela" del sitio.
 * En desktop aparece flotando a la izquierda del texto principal.
 * En mobile se intercala antes del bloque al que acompaña.
 */
export function Marginalia({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cx(
        "font-mono text-caption uppercase tracking-[0.12em] text-ink-muted",
        "border-l border-ash pl-4",
        "lg:absolute lg:-left-44 lg:w-36 lg:border-l-0 lg:border-t lg:pt-3 lg:pl-0",
        className,
      )}
    >
      {children}
    </aside>
  );
}
