/**
 * Velocity UI Pro: animated blocks sold with a license key. Their source lives
 * in a private repository (Velocity-Astro/velocity-ui-pro), which serves the
 * previews this site frames and the registry buyers install from. This site
 * holds only what each block is called and how it is used.
 */
export interface ProBlock {
  name: string;
  title: string;
  description: string;
  /** What moves, in a few words */
  motion: string;
  /** How a page uses it once installed */
  usage: string;
}

export const PRO_PRICE = '$79';
export const PRO_CHECKOUT = 'https://buy.polar.sh/polar_cl_KMn6InnNZcXeUov1nGYdDu3e0UV34QbtwnvKU0eQYse';
/** Where the Pro previews are served. */
export const PRO_ORIGIN = (import.meta.env.PUBLIC_PRO_ORIGIN as string | undefined) || 'https://pro.ui.deployvelocity.com';

export const proBlocks: ProBlock[] = [
  {
    name: 'hero-showcase',
    title: 'Hero showcase',
    description: 'An opening section whose product shot tilts up flat as the page scrolls, framed by a slowly turning glow.',
    motion: 'Scroll tilt, turning glow, staggered words',
    usage: `---
import HeroShowcase from '@/components/pro/HeroShowcase/HeroShowcase.astro';
import { Image } from 'astro:assets';
import shot from '@/assets/dashboard.png';
---

<HeroShowcase
  title="Ship sites your clients can edit themselves"
  lead="Components, pages and a visual editor, so a launch takes days."
  badge={{ label: 'New: Velocity CMS 1.0', href: '/cms' }}
  actions={[
    { label: 'Start free', href: '/start' },
    { label: 'See pricing', href: '/pricing', variant: 'outline' },
  ]}
  address="app.example.com/analytics"
>
  <Image slot="media" src={shot} alt="The analytics dashboard" />
</HeroShowcase>`,
  },
  {
    name: 'bento-features',
    title: 'Bento features',
    description: 'Features in a bento grid, each tile with a small live picture of what it says: a score that counts, words that change language, a theme that sweeps from light to dark.',
    motion: 'Counting ring, rolling words, light/dark sweep, fanned cards',
    usage: `---
import BentoFeatures from '@/components/pro/BentoFeatures/BentoFeatures.astro';
---

<BentoFeatures
  eyebrow="Why Velocity"
  title="Everything a site needs, already done"
  tiles={[
    { title: 'Fast by default', text: 'Every page scores 100.', visual: 'score', score: 100, span: 2 },
    { title: 'Every language', text: 'Translated URLs and labels.', visual: 'words', words: ['Hello', 'Hola', 'Bonjour'] },
    { title: 'Light and dark', text: 'Two themes from one set of tokens.', visual: 'theme' },
    { title: 'Reusable sections', text: 'Built from the same parts.', visual: 'stack', span: 2 },
  ]}
/>`,
  },
  {
    name: 'logo-marquee',
    title: 'Logo marquee',
    description: 'Logos that scroll endlessly and fade at the edges, stopping for the pointer and keyboard, with a pause button for anyone who needs it.',
    motion: 'Endless scroll, edge fade, pause on hover',
    usage: `---
import LogoMarquee from '@/components/pro/LogoMarquee/LogoMarquee.astro';
---

<LogoMarquee
  title="Trusted by teams at"
  logos={[
    { name: 'Northline', src: '/logos/northline.svg' },
    { name: 'Oakhaven', src: '/logos/oakhaven.svg' },
    { name: 'Plinth' },
  ]}
/>`,
  },
];
