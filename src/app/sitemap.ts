import { getPosts } from "@/app/utils/utils";
import type { MetadataRoute } from "next";
import { routes as routesConfig, siteURL } from "@/app/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogs = (routesConfig["/blog"] ? getPosts(["src", "app", "blog", "posts"]) : []).map((post) => ({
    url: `${siteURL}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const works = getPosts(["src", "app", "work", "projects"]).map((post) => ({
    url: `${siteURL}/work/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const activeRoutes = Object.keys(routesConfig).filter((route) => routesConfig[route]);

  const routes = activeRoutes.map((route) => ({
    url: `${siteURL}${route !== "/" ? route : ""}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...blogs, ...works] as MetadataRoute.Sitemap;
}
