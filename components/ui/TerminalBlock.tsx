"use client";

import { cn } from "@/lib/utils";

type TerminalBlockProps = {
  lines: string[];
  className?: string;
  title?: string;
};

export function TerminalBlock({
  lines,
  className,
  title = "system.session",
}: TerminalBlockProps) {
  return (
    <div className={cn("terminal-block", className)}>
      <div className="terminal-block__bar">
        <span className="terminal-block__dot terminal-block__dot--red" />
        <span className="terminal-block__dot terminal-block__dot--amber" />
        <span className="terminal-block__dot terminal-block__dot--green" />
        <span className="terminal-block__title">{title}</span>
      </div>
      <div className="terminal-block__body">
        {lines.map((line, index) => (
          <div
            key={line}
            className="terminal-block__line terminal-block__line--visible"
            style={{ animationDelay: `${index * 180}ms` }}
          >
            {line}
            {index === lines.length - 1 ? (
              <span className="terminal-block__cursor" aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
