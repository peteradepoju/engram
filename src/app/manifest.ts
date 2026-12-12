import type { MetadataRoute } from "next";

import { BASE } from "@/lib/base";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Engram: learn NeuroAI from scratch",
    short_name: "Engram",
    description: "A free, day-by-day course from mathematics to independent NeuroAI research.",
    id: `${BASE}/today`,
    start_url: `${BASE}/today?source=app`,
    scope: `${BASE}/`,
    display: "standalone",
    background_color: "#111018",
    theme_color: "#111018",
    categories: ["education", "science"],
    lang: "en-GB",
    icons: [
      { src: `${BASE}/icons/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${BASE}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${BASE}/icons/maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Today", url: `${BASE}/today?source=shortcut`, icons: [{ src: `${BASE}/icons/icon-192.png`, sizes: "192x192" }] },
      { name: "Spaced review", url: `${BASE}/review?source=shortcut`, icons: [{ src: `${BASE}/icons/icon-192.png`, sizes: "192x192" }] },
      { name: "Curriculum", url: `${BASE}/curriculum?source=shortcut`, icons: [{ src: `${BASE}/icons/icon-192.png`, sizes: "192x192" }] },
    ],
  };
}
