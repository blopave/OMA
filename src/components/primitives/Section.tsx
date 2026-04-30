import { cx } from "@/lib/cx";
import { Container } from "./Container";

type SectionTone = "bone" | "linen" | "ink";

const toneClass: Record<SectionTone, string> = {
  bone: "bg-bone text-ink",
  linen: "bg-linen text-ink",
  ink: "bg-ink text-bone",
};

export function Section({
  id,
  number,
  eyebrow,
  tone = "bone",
  spacing = "default",
  children,
  className,
}: {
  id?: string;
  number?: string;
  eyebrow?: string;
  tone?: SectionTone;
  spacing?: "default" | "tight" | "none";
  children: React.ReactNode;
  className?: string;
}) {
  const paddingY =
    spacing === "tight"
      ? "py-(--spacing-section-tight)"
      : spacing === "none"
        ? ""
        : "py-(--spacing-section)";

  return (
    <section
      id={id}
      className={cx("relative w-full", toneClass[tone], paddingY, className)}
    >
      <Container>
        {(number || eyebrow) && (
          <header className="mb-(--spacing-block) flex items-baseline gap-6 editorial-rule pt-6">
            {number && <span className="section-number">§ {number}</span>}
            {eyebrow && <span className="section-number">{eyebrow}</span>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
