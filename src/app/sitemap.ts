import type { MetadataRoute } from "next";
import { archiveProjects } from "@/components/archive/archive-project-data";
import { getPublishedBlogPosts } from "@/content/blog/posts";
import { privacyPublished } from "@/lib/privacy-publication";
import { publicPageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedBlogPosts();
  const paths = ["", "/archive", "/pricing", "/connect"];
  if (posts.length) paths.push("/blog");
  if (privacyPublished) paths.push("/privacy");
  return [
    ...paths.map(path => ({ url: publicPageUrl(path) })),
    ...archiveProjects.map(project => ({ url: publicPageUrl(`/archive/${project.slug}`) })),
    ...posts.map(post => ({
      url: publicPageUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
  ];
}
