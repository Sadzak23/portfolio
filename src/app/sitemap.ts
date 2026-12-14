import type { MetadataRoute } from "next";

const sitemap = (): MetadataRoute.Sitemap => [
  { url: "https://alex.sadzak.net", changeFrequency: "monthly", priority: 1 },
];

export default sitemap;
