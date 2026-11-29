import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dndconstruction.com";
  return [
    "",
    "about",
    "services",
    "projects",
    "process",
    "contact",
    "privacy",
    "terms",
  ].map((path) => ({
    url: `${base}/${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
