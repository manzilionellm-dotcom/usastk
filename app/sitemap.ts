import type { MetadataRoute } from "next";
import { CITIES } from "@/lib/cities";
import { DEVICES } from "@/lib/devices";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://iptvforfirestickusa.com";

  const staticPaths = [
    "",
    "/firestick",
    "/free-trial",
    "/faq",
    "/faq/playback-stability",
    "/faq/buffering",
    "/faq/fire-tv-iphone-remote-second-stick",
    "/blog",
    "/blog/fire-tv-iptv-data-usage",
    "/blog/iptv-app-fire-tv-stick-4k-select",
    "/blog/firestick-setup-usa",
    "/blog/iptv-buffering-firestick",
    "/blog/iptv-smart-tv-usa",
    "/blog/firestick-24h-trial",
    "/blog/best-legal-iptv-firestick-usa",
    "/blog/is-iptv-legal-in-the-us",
    "/devices",
    "/cities",
    "/refer",
  ];

  const devicePaths = DEVICES.filter((d) => d.slug !== "firestick").map((d) => d.path);
  const cityPaths = CITIES.map((c) => `/cities/${c.slug}`);

  return [...staticPaths, ...devicePaths, ...cityPaths].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : path === "/refer" ? 0.7 : 0.85,
  }));
}
