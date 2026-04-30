import { cx } from "@/lib/cx";

type HeadingTag = "h1" | "h2" | "h3" | "h4";
type HeadingSize =
  | "display-xl"
  | "display"
  | "display-sm"
  | "lead"
  | "body-lg";

const sizeClass: Record<HeadingSize, string> = {
  "display-xl":
    "text-display-sm sm:text-display md:text-display-lg lg:text-display-xl",
  display: "text-display-sm sm:text-display md:text-display-lg",
  "display-sm": "text-display-sm",
  lead: "text-lead",
  "body-lg": "text-body-lg",
};

export function Heading({
  as: Tag = "h2",
  size = "display",
  italic = false,
  balance = true,
  children,
  className,
}: {
  as?: HeadingTag;
  size?: HeadingSize;
  italic?: boolean;
  balance?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag
      className={cx(
        "font-display font-normal",
        sizeClass[size],
        italic && "italic",
        balance && "text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
