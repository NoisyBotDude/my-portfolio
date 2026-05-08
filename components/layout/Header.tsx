"use client";

import { useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationLinks, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

type Palette = "nebula" | "cyber" | "matrix";

const PALETTE_KEY = "ashish-portfolio:palette";
const MOTION_KEY = "ashish-portfolio:motion";

const paletteOrder: Record<Palette, Palette> = {
  nebula: "cyber",
  cyber: "matrix",
  matrix: "nebula",
};

const paletteLabels: Record<Palette, string> = {
  nebula: "Nebula",
  cyber: "Cyber",
  matrix: "Matrix",
};

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [palette, setPalette] = useState<Palette>(() => {
    if (typeof document === "undefined") {
      return "nebula";
    }

    return (document.documentElement.dataset.palette as Palette | undefined) ?? "nebula";
  });
  const [motionEnabled, setMotionEnabled] = useState(() => {
    if (typeof document === "undefined") {
      return true;
    }

    return document.documentElement.dataset.motion !== "off";
  });

  const cyclePalette = () => {
    const nextPalette = paletteOrder[palette];
    document.documentElement.dataset.palette = nextPalette;
    window.localStorage.setItem(PALETTE_KEY, nextPalette);
    setPalette(nextPalette);
  };

  const toggleMotion = () => {
    const nextValue = motionEnabled ? "off" : "on";
    document.documentElement.dataset.motion = nextValue;
    window.localStorage.setItem(MOTION_KEY, nextValue);
    setMotionEnabled(nextValue === "on");
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-brand">
          <span className="site-brand__mark">AS</span>
          <span className="site-brand__copy">
            <strong className="site-brand__name">{siteConfig.name}</strong>
            <small className="site-brand__role">Full-Stack Developer</small>
          </span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {navigationLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("site-nav__link", active && "site-nav__link--active")}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="site-header__controls">
          <button
            type="button"
            className="control-chip"
            onClick={cyclePalette}
            aria-label={`Theme: ${paletteLabels[palette]}`}
          >
            <span className="control-chip__label">Theme</span>
            <span className="control-chip__value">{paletteLabels[palette]}</span>
          </button>
          <button
            type="button"
            className="control-chip"
            onClick={toggleMotion}
            aria-label={`Motion: ${motionEnabled ? "On" : "Off"}`}
          >
            <span className="control-chip__label">Motion</span>
            <span className="control-chip__value">
              {motionEnabled ? "On" : "Off"}
            </span>
          </button>
          <Link href="/contact" className="glow-button glow-button--secondary">
            Hire Me
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div
        className={cn("mobile-panel", mobileOpen && "mobile-panel--open")}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-panel__links">
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-panel__link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
