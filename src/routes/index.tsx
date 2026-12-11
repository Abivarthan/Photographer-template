import { createFileRoute } from '@tanstack/react-router';
import { Portfolio } from '@/components/portfolio/Portfolio';
import { photographer } from '@/data/portfolio';
const siteUrl =
  typeof import.meta.env["VITE_SITE_URL"] === "string"
    ? import.meta.env["VITE_SITE_URL"].replace(/\/+$/, "")
    : "";
const ogImageUrl = siteUrl ? `${siteUrl}/og-image.jpg` : "/og-image.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${photographer.name} — Capturing Moments That Stay` },
      {
        name: "description",
        content:
          "Honest, cinematic and timeless photography. Explore wedding, editorial, fashion and destination stories by Mira Sen, based in Chennai and available worldwide.",
      },
      { property: "og:site_name", content: "Mira Sen" },
      { property: "og:title", content: `${photographer.name} — Capturing Moments That Stay` },
      {
        property: "og:description",
        content:
          "A collection of feelings. Fine-art weddings, editorial photography and destination stories.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: ogImageUrl },
      {
        property: "og:image:alt",
        content: "Between earth and sea — editorial photography by Mira Sen",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${photographer.name} — Capturing Moments That Stay` },
      {
        name: "twitter:description",
        content:
          "A collection of feelings. Fine-art weddings, editorial photography and destination stories.",
      },
      { name: "twitter:image", content: ogImageUrl },
      {
        name: "twitter:image:alt",
        content: "Between earth and sea — editorial photography by Mira Sen",
      },
    ],
  }),
  component: Portfolio,
});
