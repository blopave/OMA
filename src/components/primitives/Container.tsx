import { cx } from "@/lib/cx";

type ContainerWidth = "editorial" | "prose" | "wide";

const widthClass: Record<ContainerWidth, string> = {
  editorial: "max-w-(--container-editorial)",
  prose: "max-w-(--container-prose)",
  wide: "max-w-none",
};

export function Container({
  children,
  width = "editorial",
  className,
}: {
  children: React.ReactNode;
  width?: ContainerWidth;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "mx-auto w-full px-6 sm:px-10 lg:px-16",
        widthClass[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
