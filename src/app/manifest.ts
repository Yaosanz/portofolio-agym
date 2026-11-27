import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rizki Gymnastiar | IT Support",
    short_name: "Rizki Gymnastiar",
    description: "Portfolio of Rizki Gymnastiar, IT Support.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0f15",
    theme_color: "#0b0f15",
    icons: [{ src: "/icon.png", sizes: "120x120", type: "image/png" }],
  };
}
