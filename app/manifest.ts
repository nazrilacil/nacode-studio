// app/manifest.ts
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Modern Web Development Studio`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#08090d",
    theme_color: "#6c63ff",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { 
        src: "/icon-192x192.png", 
        sizes: "192x192", 
        type: "image/png", 
        purpose: "any maskable" 
      },
      { 
        src: "/icon-512x512.png", 
        sizes: "512x512", 
        type: "image/png", 
        purpose: "any maskable" 
      },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    categories: ["business", "productivity"],
    lang: "id",
    dir: "ltr",
  };
}
