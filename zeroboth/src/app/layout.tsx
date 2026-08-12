import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { BackgroundAnimation } from "@/components/BackgroundAnimation";
import { PageViewTracker } from "@/components/PageViewTracker";

// Font loading note: this build environment has no access to Google Fonts,
// so we ship a curated system-font stack (see tailwind.config.ts) instead of
// next/font/google. To use Inter/Geist for real, either restore
// `import { Inter } from "next/font/google"` (works once the target
// deployment has outbound network access) or self-host the font files under
// /public/fonts and reference them with next/font/local.

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Zeroboth Solutions | Technology, SaaS, AI, Cloud & Digital Solutions",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    title: "Zeroboth Solutions | Technology, SaaS, AI, Cloud & Digital Solutions",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeroboth Solutions | Technology, SaaS, AI, Cloud & Digital Solutions",
    description: siteConfig.description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <BackgroundAnimation />
        <PageViewTracker />
        {children}
      </body>
    </html>
  );
}
