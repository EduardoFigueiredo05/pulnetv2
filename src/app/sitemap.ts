import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { allSolutionPages } from "@/data/solutions";

// Gerado no build como /sitemap.xml. Inclui automaticamente todas as soluções de solutions.ts.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["/", "/servicos/", "/sobre/", "/contato/", "/parceiros/", "/politica-de-privacidade/"];
  return [
    ...fixed.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      priority: path === "/" ? 1 : 0.6,
    })),
    ...allSolutionPages.map((p) => ({
      url: `${SITE_URL}/servicos/${p.slug}/`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
