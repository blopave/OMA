import { cx } from "@/lib/cx";

type StackGap = "xs" | "sm" | "md" | "lg" | "block";

const gapClass: Record<StackGap, string> = {
  xs: "gap-2",
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-10",
  block: "gap-(--spacing-block)",
};

export function Stack({
  children,
  gap = "md",
  as: Tag = "div",
  className,
}: {
  children: React.ReactNode;
  gap?: StackGap;
  as?: "div" | "ul" | "ol" | "section";
  className?: string;
}) {
  return (
    <Tag className={cx("flex flex-col", gapClass[gap], className)}>
      {children}
    </Tag>
  );
}
