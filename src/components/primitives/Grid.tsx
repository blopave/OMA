import { cx } from "@/lib/cx";

export function Grid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("grid grid-cols-12 gap-x-6 gap-y-12", className)}>
      {children}
    </div>
  );
}
