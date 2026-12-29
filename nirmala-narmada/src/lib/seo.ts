import type { Metadata } from "next";
import type { Cluster } from "./programs";
import { clusterPath } from "./programs";
import { site, siteUrl } from "./site";

type PageSeo = { title: string; description: string; path: string; image: { url: string; alt: string } };

/** Title, description, canonical address and the preview shown when a page is shared. */
export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  const images = [{ ...image, width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Nirmala Narmada", locale: "id_ID", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const clusterImage = (cluster: Cluster) => ({ url: `/og/${cluster.slug}.jpg`, alt: `Program Kerja ${cluster.name}, Nirmala Narmada` });

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#tim`,
      name: "Nirmala Narmada",
      alternateName: "KKN-PPM UGM Nirmala Narmada",
      url: siteUrl,
      logo: `${siteUrl}/brand/icon-512.png`,
      email: site.email,
      sameAs: [site.instagram, site.tiktok],
      parentOrganization: { "@type": "CollegeOrUniversity", name: "Universitas Gadjah Mada", url: "https://ugm.ac.id" },
      areaServed: { "@type": "AdministrativeArea", name: "Kecamatan Narmada, Kabupaten Lombok Barat, Nusa Tenggara Barat" },
    },
    { "@type": "WebSite", name: "Nirmala Narmada", url: siteUrl, inLanguage: "id", publisher: { "@id": `${siteUrl}/#tim` } },
  ],
};

export function breadcrumbJsonLd(cluster: Cluster, program?: { name: string; path: string }) {
  return breadcrumbs([{ name: `Program Kerja ${cluster.name}`, path: clusterPath(cluster) }, ...(program ? [program] : [])]);
}

/** The path from the homepage to a page. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  const steps = [{ name: "Beranda", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, item: `${siteUrl}${s.path}` })),
  };
}
