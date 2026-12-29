import type { MetadataRoute } from "next";
import { clusterPath, getClusters, programPath } from "@/lib/programs";
import { aboutPage, siteUrl } from "@/lib/site";

// Follows programs.ts, so a new program is listed by itself. The partnership page joins once built.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", aboutPage, ...getClusters().flatMap((c) => [clusterPath(c), ...c.programs.map((p) => programPath(c, p))])];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
