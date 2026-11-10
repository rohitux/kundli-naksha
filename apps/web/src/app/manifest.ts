import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Naksha: your Kundli, better understood",
    short_name: "Naksha",
    description: "Accurate Vedic Kundli, explained simply.",
    start_url: "/today",
    display: "standalone",
    background_color: "#121a3a",
    theme_color: "#121a3a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
