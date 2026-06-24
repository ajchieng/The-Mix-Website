import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const routes = [
  "",
  "/about/mission",
  "/about/founder",
  "/about/team",
  "/contact",
  "/events/calendar",
  "/events/gallery",
  "/press",
  "/programs",
  "/students/apply",
  "/students/faqs",
  "/students/mailing-list",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
