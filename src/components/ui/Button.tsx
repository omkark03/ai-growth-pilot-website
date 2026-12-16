import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-brand-ink hover:bg-brand-deep",
  secondary: "border border-line bg-surface text-ink hover:border-ink-2",
  ghost: "text-ink underline-offset-4 hover:underline",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors ${styles[variant]} ${className}`}
    />
  );
}
