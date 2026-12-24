// Complete old/new URL pairs from the site's Redirection sheet.
// Rows without a destination intentionally remain unmapped.
export const siteRedirects = [
  // /locations/:slug -> /:slug is handled generically in next.config.ts (any slug the API returns).
  {
    source: "/best-dental-clinic-in-coimbatore",
    destination: "/coimbatore",
  },
  {
    source: "/best-dental-clinic-in-kannur",
    destination: "/kannur",
  },
  {
    source: "/best-dental-clinic-in-calicut",
    destination: "/calicut",
  },
  {
    source: "/service/clear-aligners-treatment",
    destination: "/service/clear-aligners",
  },
  {
    source: "/service/invisalign-treatment",
    destination: "/service/invisible-aligners",
  },
  {
    source: "/service/oral-medicine-and-radiology",
    destination: "/service/oral-medicine-radiology",
  },
  {
    source: "/service/periodontics",
    destination: "/service/gum-treatement",
  },
  {
    source: "/service/dental-hospital-in-calicut",
    destination: "/dental-hospital-in-calicut",
  },
  {
    source: "/service/dental-hospital-in-kochi",
    destination: "/dental-hospital-in-kochi",
  },
  {
    source: "/service/dentist-in-calicut",
    destination: "/dentist-in-calicut",
  },
  {
    source: "/directors/dr-amal-sidharth",
    destination: "/doctors/dr-amal",
  },
  {
    source: "/directors/dr-jafar-hamza",
    destination: "/doctors/dr-jafar-vazhappully",
  },
  {
    source: "/about-us",
    destination: "/about",
  },
  {
    source: "/gallery/best-dental-care-hospital-tour",
    destination: "/our-dental-office",
  },
];

const redirectDestinations = new Map(
  siteRedirects.map(({ source, destination }) => [source, destination]),
);

// Audit destinations for internal links. These do not add server redirects.
const auditedServiceLinkDestinations = new Map([
  ["dental-fillings", "/"],
  ["dental-crown-in-coimbatore", "/"],
  ["wisdom-teeth-removal-in-coimbatore", "/"],
]);

export function getServiceHref(slug: string): string {
  const path = `/service/${slug}`;
  return auditedServiceLinkDestinations.get(slug) ?? redirectDestinations.get(path) ?? path;
}

export function normalizeInternalHref(href: string): string {
  if (!/^(?:https?:\/\/|\/)/i.test(href)) return href;

  try {
    const url = new URL(href, "https://elitedentalstudio.co.in");
    if (!["elitedentalstudio.co.in", "www.elitedentalstudio.co.in"].includes(url.hostname)) {
      return href;
    }

    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
    const serviceSlug = path.match(/^\/services?\/([^/]+)$/)?.[1];
    url.pathname =
      redirectDestinations.get(path) ??
      (serviceSlug ? getServiceHref(serviceSlug) : path === "/services" ? "/service" : path);
    if (url.protocol === "http:") url.protocol = "https:";
    url.hostname = "elitedentalstudio.co.in";

    return /^(?:https?:)?\/\//i.test(href)
      ? url.toString()
      : `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return href;
  }
}
