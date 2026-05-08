import type { Metadata } from "next";

import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/content/site";
import "./globals.css";

const bootstrapPreferencesScript = `
  (() => {
    try {
      const paletteKey = "ashish-portfolio:palette";
      const motionKey = "ashish-portfolio:motion";
      const root = document.documentElement;
      root.dataset.palette = localStorage.getItem(paletteKey) || "nebula";
      root.dataset.motion =
        localStorage.getItem(motionKey) ||
        (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on");
    } catch (error) {
      document.documentElement.dataset.palette = "nebula";
      document.documentElement.dataset.motion = "on";
    }
  })();
`;

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: "%s | Ashish Sarmah",
  },
  description: siteConfig.description,
  applicationName: siteConfig.title,
  keywords: [
    "Ashish Sarmah",
    "Full Stack Developer",
    "Next.js Developer",
    "AI SaaS",
    "CRM Systems",
    "GraphQL",
    "LangChain",
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootstrapPreferencesScript }} />
        <ScrollProgress />
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
