import type { MetadataRoute } from "next";

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  sitemap: "https://alex.sadzak.net/sitemap.xml",
});

export default robots;
