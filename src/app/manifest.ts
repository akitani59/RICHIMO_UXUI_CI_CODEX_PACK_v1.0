import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RICHIMO Mobile",
    short_name: "RICHIMO",
    description: "RICHIMO customer mobile PWA prototype",
    start_url: "/mobile",
    display: "standalone",
    background_color: "#FFF8E7",
    theme_color: "#0D7377",
    lang: "th",
    orientation: "portrait",
  };
}
