import type { MetadataRoute } from "next";
import { academy } from "@/lib/academy";

export default function sitemap(): MetadataRoute.Sitemap { return [{ url: academy.canonicalUrl, lastModified: new Date("2026-12-08"), changeFrequency: "monthly", priority: 1 }]; }
