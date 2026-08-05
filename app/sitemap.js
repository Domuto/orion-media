import { projects, site } from "@/data/site";

export default function sitemap() {
  const now = new Date();

  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: now,
      priority: 0.7,
    })),
  ];
}
