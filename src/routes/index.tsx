import { createFileRoute } from '@tanstack/react-router';
import { Portfolio } from '@/components/portfolio/Portfolio';
import { photographer } from '@/data/portfolio';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: `${photographer.name} — Capturing Moments That Stay` },
    { name: 'description', content: 'Honest, cinematic and timeless photography. Explore wedding, editorial, fashion and destination stories by Mira Sen, based in Chennai and available worldwide.' },
    { property: 'og:title', content: `${photographer.name} — Capturing Moments That Stay` },
    { property: 'og:description', content: 'A collection of feelings. Fine-art weddings, editorial photography and destination stories.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Portfolio,
});
