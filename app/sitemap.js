import { format } from "date-fns";

export default async function sitemap() {
  const siteBaseUrl = process.env.SITE_URL;

  const map = [
    {
      url: siteBaseUrl,
      lastModified: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteBaseUrl}sobre-nos`,
      lastModified: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteBaseUrl}produtos`,
      lastModified: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteBaseUrl}contato`,
      lastModified: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  return map;
}
