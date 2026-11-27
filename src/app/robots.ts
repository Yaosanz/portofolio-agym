import type { MetadataRoute } from "next";
import { siteURL } from "@/app/resources";

export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.VERCEL_ENV === "preview";
  return {
    rules: [
      {
        userAgent: "*",
        allow: isPreview ? undefined : "/",
        disallow: isPreview ? "/" : undefined,
      },
    ],
    sitemap: `${siteURL}/sitemap.xml`,
  };
}
