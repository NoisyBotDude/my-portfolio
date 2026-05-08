import Link from "next/link";

import { navigationLinks, siteConfig, socialLinks } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__intro">
          <span className="eyebrow">SYSTEM.SIGNOFF</span>
          <h2>{siteConfig.name}</h2>
          <p>
            Full-stack developer building AI-powered SaaS, CRM workflows,
            dashboards, APIs, and production-ready platforms.
          </p>
        </div>
        <div>
          <span className="eyebrow">CONTACT</span>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </li>
            <li>{siteConfig.location}</li>
          </ul>
        </div>
        <div>
          <span className="eyebrow">QUICK.NAV</span>
          <ul className="footer-list">
            {navigationLinks.slice(0, 7).map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="eyebrow">NETWORK</span>
          <ul className="footer-list">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>Built with Next.js 16, TypeScript, App Router, and a custom motion-heavy UI system.</p>
      </div>
    </footer>
  );
}
