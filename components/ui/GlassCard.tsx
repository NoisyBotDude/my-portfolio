import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "article" | "section" | "aside";
  glow?: boolean;
};

export function GlassCard({
  as: Component = "div",
  className,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <Component
      className={cn("glass-card", glow && "glass-card--glow", className)}
      {...props}
    />
  );
}
