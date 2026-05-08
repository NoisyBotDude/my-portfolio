import { cn } from "@/lib/utils";

type TechPillProps = {
  children: string;
  className?: string;
  active?: boolean;
};

export function TechPill({ children, className, active = false }: TechPillProps) {
  return (
    <span className={cn("tech-pill", active && "tech-pill--active", className)}>
      {children}
    </span>
  );
}
