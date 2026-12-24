import type { MetadataRoute } from "next";
import { agencyOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dev/"] },
    sitemap: `${agencyOrigin}/sitemap.xml`,
  };
}
