import { getAllServiceSlugs } from "@/lib/services";

export default function sitemap() {
  const serviceSlugs = getAllServiceSlugs();
  const servicePages = serviceSlugs.map((slug) => ({
    url: `https://fixrightnashville.com/services/${slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://fixrightnashville.com",
      lastModified: new Date(),
    },
    ...servicePages,
  ];
}
