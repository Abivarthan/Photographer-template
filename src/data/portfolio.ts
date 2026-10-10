import coast from '@/assets/coast.jpg';
import wedding from '@/assets/wedding.jpg';
import portrait from '@/assets/portrait.jpg';
import destination from '@/assets/destination.jpg';
import fashion from '@/assets/fashion.jpg';
import artist from '@/assets/artist.jpg';
import coastSmall from '@/assets/coast-small.jpg';
import weddingSmall from '@/assets/wedding-small.jpg';
import portraitSmall from '@/assets/portrait-small.jpg';
import destinationSmall from '@/assets/destination-small.jpg';
import fashionSmall from '@/assets/fashion-small.jpg';

// Replace this content to make the template your own. All identities and stories are illustrative.
export const photographer = {
  name: 'MIRA SEN', firstName: 'Mira', location: 'Chennai • India',
  email: 'hello@example.com', whatsapp: '', instagramHandle: '@mirasen.studio',
  biography: 'Photographer, storyteller and visual artist based in Chennai, working across India and beyond. I’m drawn to the in-between — the unguarded glance, the quiet light, the feeling that words can’t quite hold.',
  portrait: artist,
  social: { Instagram: 'https://www.instagram.com/', Behance: 'https://www.behance.net/', Pinterest: 'https://www.pinterest.com/' },
};
export const images = { coast, wedding, portrait, destination, fashion, artist };
export const projects = [
  { id: 'a-love-unwritten', title: 'A love, unwritten', category: 'WEDDINGS', year: '2026', location: 'Udaipur, India', image: wedding, small: weddingSmall, shape: 'portrait', story: 'A celebration of quiet connection. Ancient courtyards, golden afternoon light, and the beautiful intimacy of two people choosing forever.', gallery: [wedding, coast, destination] },
  { id: 'between-earth-and-sea', title: 'Between earth & sea', category: 'EDITORIAL', year: '2026', location: 'The Atlantic coast', image: coast, small: coastSmall, shape: 'landscape', story: 'An exploration of movement, solitude and the natural world. Silk meets salt air in a story shaped by the wind.', gallery: [coast, fashion, portrait] },
  { id: 'quiet-architecture', title: 'The shape of silence', category: 'FASHION', year: '2025', location: 'Jaipur, India', image: fashion, small: fashionSmall, shape: 'landscape', story: 'A conversation between the body and the spaces we inhabit. A study in sculptural silhouettes, shadow and restraint.', gallery: [fashion, portrait, coast] },
  { id: 'unfiltered', title: 'Beautifully unfiltered', category: 'PORTRAITS', year: '2025', location: 'Chennai, India', image: portrait, small: portraitSmall, shape: 'portrait', story: 'Nothing to perform. Nothing to hide. An intimate portrait series about being seen exactly as you are.', gallery: [portrait, artist, wedding] },
  { id: 'elsewhere', title: 'A little further away', category: 'DESTINATIONS', year: '2025', location: 'Lake Como, Italy', image: destination, small: destinationSmall, shape: 'wide', story: 'Slow mornings beside the water. An ode to getting lost, following the light, and finding a little more of ourselves along the way.', gallery: [destination, coast, wedding] },
  { id: 'modern-muse', title: 'The modern muse', category: 'CAMPAIGNS', year: '2026', location: 'India', image: fashion, small: fashionSmall, shape: 'landscape', story: 'An understated campaign where light, form and individuality take the lead. Imagery for a new generation of independent voices.', gallery: [fashion, coast, portrait] },
] as const;
export type Project = (typeof projects)[number];
export const services = [
  { title: 'WEDDINGS', description: 'Authentic storytelling for unforgettable celebrations.', image: wedding },
  { title: 'EDITORIAL', description: 'Concept-driven imagery for modern brands and publications.', image: fashion },
  { title: 'PORTRAITS', description: 'Personal portraits with character, depth and emotion.', image: portrait },
  { title: 'DESTINATION', description: 'Visual stories created wherever your story takes you.', image: destination },
];
export const testimonials = [
  { quote: 'She didn’t just photograph our wedding. She captured everything we felt.', author: 'ANANYA & ARJUN', detail: 'A wedding in Udaipur' },
  { quote: 'Every image feels like a still from a film we never wanted to end.', author: 'ISHA & ROHAN', detail: 'A celebration in Goa' },
  { quote: 'A rare eye. An effortless process. A story that feels entirely our own.', author: 'THE FORM STUDIO', detail: 'An editorial collaboration' },
  { quote: 'For the first time, I saw myself the way I’ve always wanted to feel.', author: 'MEERA', detail: 'A portrait session in Chennai' },
] as const;
export const packages = [
  { name: 'ESSENTIAL', subtitle: 'For intimate sessions', description: 'Space to be yourself. Photographs to come back to.', includes: ['A personal creative consultation', 'A relaxed portrait session', 'A curated, edited online gallery'] },
  { name: 'SIGNATURE', subtitle: 'For weddings & major celebrations', description: 'Your whole story, told with care. Nothing important missed.', includes: ['A thoughtful pre-event consultation', 'Full celebration storytelling', 'A fine-art gallery & album consultation'] },
  { name: 'EDITORIAL', subtitle: 'For brands & creative campaigns', description: 'An original point of view. A lasting visual identity.', includes: ['Concept & creative direction', 'A tailored production plan', 'Campaign-ready imagery & licensing'] },
];
export function enquiryHref(packageName = 'a photography session') {
  return `mailto:${photographer.email}?subject=${encodeURIComponent(`Enquiry — ${packageName}`)}`;
}
