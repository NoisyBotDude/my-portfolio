import type { AnchorHTMLAttributes, ReactNode } from "react";

import Link from "next/link";

import { cn, isExternalHref } from "@/lib/utils";

type GlowButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  download?: boolean;
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel">;

export function GlowButton({
  href,
  children,
  className,
  variant = "primary",
  external,
  download,
  target,
  rel,
}: GlowButtonProps) {
  const buttonClassName = cn(
    "glow-button",
    variant === "secondary" && "glow-button--secondary",
    variant === "ghost" && "glow-button--ghost",
    className,
  );

  if (external || isExternalHref(href) || download) {
    return (
      <a
        className={buttonClassName}
        href={href}
        download={download}
        target={target ?? (isExternalHref(href) ? "_blank" : undefined)}
        rel={rel ?? (isExternalHref(href) ? "noreferrer" : undefined)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={buttonClassName} href={href}>
      {children}
    </Link>
  );
}
