import type { MetadataRoute } from "next";
import { siteData } from "@/data/site-data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteData.brand.name} | ${siteData.brand.tagline.en}`,
    short_name: siteData.brand.name,
    description: siteData.brand.positioning.en,
    start_url: "/fa",
    display: "standalone",
    background_color: "#070b13",
    theme_color: "#070b13",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
