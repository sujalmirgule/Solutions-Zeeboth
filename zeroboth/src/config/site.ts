// Single source of truth for brand + contact configuration.
// Replace placeholder values with real company details before launch.
// Nothing in this file should be hardcoded into individual components —
// components should always import from here.

export const siteConfig = {
  name: "Zeroboth Solutions",
  tagline: "Zero Limits. Both Worlds.",
  legalName: "Zeroboth Solutions",
  url: "https://www.zerobothsolutions.com", // placeholder — replace with production domain
  description:
    "Zeroboth Solutions provides software development, SaaS, AI automation, cloud, cybersecurity, website development and digital transformation solutions for modern businesses.",
  contact: {
    email: "hello@zerobothsolutions.com", // placeholder
    whatsapp: {
      // placeholder — replace with the real WhatsApp business number, digits only, with country code
      number: "10000000000",
      defaultMessage: "Hi Zeroboth Solutions, I'd like to talk about a project.",
    },
    phone: "+1 (000) 000-0000", // placeholder
  },
  social: {
    // Left empty intentionally. Populate only with real, active profiles.
    linkedin: "",
    twitter: "",
  },
  api: {
    consultations: "/api/leads",
    leads: "/api/leads",
  },
} as const;

export function getWhatsAppLink() {
  const { number, defaultMessage } = siteConfig.contact.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(defaultMessage)}`;
}
