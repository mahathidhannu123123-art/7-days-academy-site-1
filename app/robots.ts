import type { MetadataRoute } from "next";
import { academy } from "@/lib/academy";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${academy.canonicalUrl}/sitemap.xml` };
}
