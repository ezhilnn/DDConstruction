import type { MetadataRoute } from "next";
import { projects, services, siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "about",
    "services",
    "projects",
    "process",
    "contact",
    "privacy",
    "terms",
  ];
  const urls = [
    ...pages.map((path) => `${siteUrl}/${path}`),
    ...services.map((service) => `${siteUrl}/services/${service.slug}`),
    ...projects.map((project) => `${siteUrl}/projects/${project.slug}`),
  ];
  return urls.map((url) => ({
    url,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: url === `${siteUrl}/` ? 1 : 0.7,
  }));
}
