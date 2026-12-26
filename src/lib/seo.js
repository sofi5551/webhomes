// Single source for site-wide SEO details. Change the domain here only.
export const SITE_URL = "https://www.thewebhomes.com";
export const SITE_NAME = "Webhomes";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

// Google Tag Manager container (public ID, not a secret). Analytics, Meta Pixel
// and other tags are managed inside Tag Manager, not in this code.
export const GTM_ID = "GTM-543RCZWK";

// Contact details already shown on the site. No address is published,
// so none is included here (add one only when the business wants it public).
export const BUSINESS = {
  legalName: "WEB HOMES LLC",
  phone: "+1-573-312-9899",
  email: "info@thewebhomes.com",
  states: [
    "Florida",
    "Tennessee",
    "Alabama",
    "Texas",
    "Georgia",
    "North Carolina",
    "South Carolina",
    "Michigan",
  ],
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo-nav.png`,
  description:
    "Webhomes is a family-owned real estate investment group that buys houses as-is directly from homeowners and sells investment properties to cash buyers.",
  email: BUSINESS.email,
  telephone: BUSINESS.phone,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      areaServed: "US",
      availableLanguage: "English",
    },
  ],
  areaServed: BUSINESS.states.map((name) => ({ "@type": "State", name })),
};

// BreadcrumbList schema. items = [{ name, path }], first item should be Home.
export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
