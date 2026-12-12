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
    description: 'Logos that scroll endlessly and fade at the edges, stopping for the pointer and keyboard. Each logo is an image or a mark beside a wordmark, eight demo brands included, and the pause button at the row’s edge can be hidden.',
    motion: 'Endless scroll, edge fade, pause on hover',
    usage: `---
import LogoMarquee from '@/components/pro/LogoMarquee/LogoMarquee.astro';
---

<LogoMarquee
  title="Trusted by teams at"
  logos={[
    { name: 'Northline', src: '/logos/northline.svg' },  // your client's logo
    { name: 'Oakhaven', mark: '<path d="…" />', wordmark: 'serif' },
    { name: 'Plinth', wordmark: 'caps' },
  ]}
  pauseButton={false}
/>`,
  },
  {
    name: 'pricing-toggle',
    title: 'Pricing toggle',
    description: 'Plans side by side with a Monthly / Yearly switch: prices roll to their new value and the featured plan wears a turning border of light. No JavaScript.',
    motion: 'Rolling prices, turning border light',
    usage: `---
import PricingToggle from '@/components/pro/PricingToggle/PricingToggle.astro';
---

<PricingToggle
  title="One price per site, no surprises"
  save="Save 20%"
  plans={[
    { name: 'Starter', monthly: 0, yearly: 0, features: ['1 site'], cta: { label: 'Start free', href: '/start' } },
    { name: 'Studio', monthly: 29, yearly: 23, features: ['10 sites', 'Every Pro block'], cta: { label: 'Try Studio', href: '/studio' }, featured: true },
    { name: 'Agency', monthly: 79, yearly: 63, features: ['Unlimited sites'], cta: { label: 'Talk to us', href: '/contact' } },
  ]}
/>`,
  },
  {
    name: 'testimonial-wall',
    title: 'Testimonial wall',
    description: 'A wall of quotes in columns drifting up and down, fading at the edges, stopping for the pointer and keyboard, with a small pause button in the corner you can hide (pauseButton={false}).',
    motion: 'Drifting columns, edge fade, pause',
    usage: `---
import TestimonialWall from '@/components/pro/TestimonialWall/TestimonialWall.astro';
---

<TestimonialWall
  title="Agencies ship it to clients"
  quotes={[
    { quote: 'The editors haven’t called us since.', name: 'Priya Raman', role: 'Founder, Halden Studio', rating: 5 },
    { quote: 'It looks like we hired a motion designer.', name: 'Tom Ellis', role: 'Developer' },
    // nine or more fill three columns best
  ]}
/>`,
  },
  {
    name: 'stats-count-up',
    title: 'Stats count-up',
    description: 'Big numbers that count up the first time they are seen, each over a line that draws itself. The real numbers stay on the page for search engines and screen readers.',
    motion: 'Counting numbers, drawing lines',
    usage: `---
import StatsCountUp from '@/components/pro/StatsCountUp/StatsCountUp.astro';
---

<StatsCountUp
  title="Fast sites, shipped faster"
  stats={[
    { value: 2400, prefix: '+', label: 'Sites shipped' },
    { value: 99.9, decimals: 1, suffix: '%', label: 'Uptime', detail: 'Over the last 12 months' },
    { value: 0, suffix: ' KB', label: 'JavaScript', detail: 'Shipped by default' },
  ]}
/>`,
  },
  {
    name: 'feature-tabs',
    title: 'Feature tabs',
    description: 'Features beside one large picture that cross-fades as the tabs change; the chosen tab fills with progress and moves on by itself until someone takes over.',
    motion: 'Cross-fade, progress line, auto-advance',
    usage: `---
import FeatureTabs from '@/components/pro/FeatureTabs/FeatureTabs.astro';
import editor from '@/assets/editor.png';
---

<FeatureTabs
  title="Your client runs the site. You keep the code."
  features={[
    { title: 'Edit on the page', text: 'Click a heading and type.', icon: 'mouse-pointer-click', image: { src: editor, alt: 'The visual editor' } },
    { title: 'Forms that land somewhere', text: 'Every submission becomes a contact.', icon: 'inbox' },
  ]}
>
  <div slot="panel-2">Anything for the second feature’s picture</div>
</FeatureTabs>`,
  },
  {
    name: 'faq-cta',
    title: 'FAQ + call to action',
    description: 'Questions that open smoothly one at a time beside a way to ask your own, and a closing call to action on a panel with drifting light.',
    motion: 'Smooth open, drifting light',
    usage: `---
import FaqCta from '@/components/pro/FaqCta/FaqCta.astro';
---

<FaqCta
  title="Questions, answered"
  faqs={[{ question: 'Can I use it on client sites?', answer: 'Yes, on as many as you like.' }]}
  contact={{ title: 'Still deciding?', label: 'Ask a question', href: '/contact' }}
  cta={{ title: 'Make the next site feel expensive', actions: [{ label: 'Get started', href: '/start' }] }}
/>`,
  },
  {
    name: 'backdrops',
    title: 'Backdrops',
    description: 'Six living surfaces drawn on the GPU behind any section: silk, topography, halftone, nebula, embers and light rays. Each takes the theme’s colours, leans toward the pointer and ripples on a click, runs only on screen, and holds still for anyone who asks for less motion. One prop picks the look, so a client can choose it in the CMS.',
    motion: 'WebGL surfaces that follow the pointer and ripple on a click',
    usage: `---
import Band from '@/components/blocks/Band.astro';
import Backdrop from '@/components/pro/Backdrop/Backdrop.astro';
---

<!-- nebula, embers and rays are dark: use them on tone="invert" -->
<Band tone="invert" title="Launch night" centered>
  <Backdrop slot="background" name="nebula" />
</Band>

<Band title="Built on solid ground" centered>
  <Backdrop slot="background" name="topography" strength={0.9} />
</Band>`,
  },
  {
    name: 'auth-split',
    title: 'Auth split',
    description: 'Sign in and create account on one side, a dark panel with a moving backdrop and a quote on the other. The switch between forms needs no JavaScript; each form posts to your auth provider.',
    motion: 'Sliding switch, form fade, moving backdrop',
    usage: `---
import AuthSplit from '@/components/pro/AuthSplit/AuthSplit.astro';
---

<AuthSplit
  title="Welcome back"
  action={{ signin: '/api/auth/sign-in', signup: '/api/auth/sign-up' }}
  providers={[{ label: 'Continue with GitHub', href: '/api/auth/github', icon: 'github' }]}
  forgotHref="/reset-password"
  backdrop="nebula"
  panel={{ quote: 'Nobody has asked us how to edit a page since.', name: 'Maya Chen', role: 'Founder' }}
  fullscreen
/>`,
  },
  {
    name: 'booking-flow',
    title: 'Booking flow',
    description: 'A booking asked one question at a time beside a ticket that fills in as it is answered and is stamped when it is sent. The steps are data, so it books a viewing, a table, a call or a visit; it posts to a CMS form or your own endpoint.',
    motion: 'Step transitions, ticket fill, stamp, moving backdrop',
    usage: `---
import BookingFlow from '@/components/pro/BookingFlow/BookingFlow.astro';
---

<BookingFlow
  title="Book a table"
  action="/api/cms/submit/reservation"
  ticketTitle="Your table"
  steps={[
    { kind: 'choice', name: 'guests', title: 'How many of you?', ticket: 'Guests', icon: 'users',
      options: [{ value: '2', label: 'Two' }, { value: '4', label: 'Four' }, { value: '6', label: 'Six or more' }] },
    { kind: 'when', title: 'When?', times: ['18:00', '19:30', '21:00'] },
    { kind: 'details', title: 'Whose name?', phone: true },
  ]}
/>`,
  },
  {
    name: 'estimate-calculator',
    title: 'Estimate calculator',
    description: 'A live budget beside your pitch: pick a type, slide the size, choose a finish and extras, and the range rolls to its new value. The rates are props, so it prices a build, a clean, a site or a shoot, and it hands the choices to your quote form.',
    motion: 'Rolling range, filling meter, slider fill, moving backdrop',
    usage: `---
import EstimateCalculator from '@/components/pro/EstimateCalculator/EstimateCalculator.astro';
---

<EstimateCalculator
  title="What will it cost?"
  currency="USD"
  unit={{ label: 'sq ft', min: 100, max: 3000, step: 50, start: 650 }}
  types={[{ value: 'kitchen', label: 'Kitchen', rate: 190 }, { value: 'bathroom', label: 'Bathroom', rate: 240 }]}
  finishes={[{ value: 'essential', label: 'Essential', factor: 1 }, { value: 'crafted', label: 'Crafted', factor: 1.3 }]}
  extras={[{ value: 'permits', label: 'Permits handled', price: 1200 }]}
  action="/quote"
/>`,
  },
  {
    name: 'marquee',
    title: 'Marquee',
    description: 'A row of anything that scrolls on its own: tickers, ribbons, review cards. It stops for the pointer and keyboard, has a pause button where you want it, and wears any look: gap, fade, speed and a class for each part.',
    motion: 'Endless scroll, edge fade, pause',
    usage: `---
import Marquee from '@/components/pro/Marquee/Marquee.astro';
---

<Marquee label="This week" duration={45} gap="1.5rem" fade="5%" toggle="below">
  <li>Free shipping over $80</li>
  <li>New: the Glen rain shell</li>
  <li>Repairs for life</li>
</Marquee>`,
  },
  {
    name: 'step-form',
    title: 'Step form',
    description: 'A form asked one step at a time, in your own design: the steps are your markup, and it moves on, checks each step, jumps back, sends in place and works without JavaScript. The Premium templates\' booking flows are built on it.',
    motion: 'Steps slide in, progress fills',
    usage: `---
import StepForm from '@/components/pro/StepForm/StepForm.astro';
---

<StepForm action="/api/cms/submit/booking" steps={['Visit', 'Day', 'Details']}
  progress="Step {current} of {total}" back="Back" next="Continue" submit="Book it"
  required="Choose one to continue." sending="Sending…">
  <fieldset class="pro-step" data-step>
    <legend class="pro-step-title" data-step-title tabindex="-1">What is it for?</legend>
    <!-- your own fields -->
  </fieldset>
  <!-- one fieldset per step -->
</StepForm>`,
  },
  {
    name: 'pricing-seats',
    title: 'Pricing with seats',
    description: 'Plans with a monthly / annual switch and a seat calculator: each card shows the price per seat and what your team would pay. It wears your design through a class for each part, and reads right without JavaScript.',
    motion: 'Prices and totals follow the switch and the slider',
    usage: `---
import PricingSeats from '@/components/pro/PricingSeats/PricingSeats.astro';
---

<PricingSeats
  plans={plans}
  currency="USD"
  numberLocale="en-US"
  annualMonthsFree={2}
  seats={{ min: 1, max: 100, start: 12 }}
  labels={labels}
  cardClass="my-card"
  featuredButtonClass="my-button-primary"
/>`,
  },
  {
    name: 'bento-demos',
    title: 'Bento with live demos',
    description: 'A bento grid of feature cards whose demos play themselves: words type out, rows step in, numbers count up, lines draw and a real switch flips, on scroll and again on hover or focus. The demos are your own markup, marked with a data attribute.',
    motion: 'Typing, stepping, counting, drawing, pressing',
    usage: `---
import BentoDemos from '@/components/pro/BentoDemos/BentoDemos.astro';
import BentoCard from '@/components/pro/BentoDemos/BentoCard.astro';
---

<BentoDemos>
  <BentoCard span={4} title="Targeting" body="Serve a change to the right people.">
    <p data-bento-type>plan = team</p>
    <span data-bento-step>country = NL</span>
  </BentoCard>
  <BentoCard span={2} title="Growth" body="Visits this month.">
    <p data-bento-count>12,480 visits</p>
  </BentoCard>
</BentoDemos>`,
  },
  {
    name: 'testimonials',
    title: 'Testimonials',
    description: 'Testimonials in five layouts for any theme: a spotlight with the people as tabs, cards with the photo the review is about, a wall with a rating summary and filters, tall portraits with a quote over each, and a scrolling row.',
    motion: 'Spotlight slides, wall filters, scrolling row',
    usage: `---
import Testimonials from '@/components/pro/Testimonials/Testimonials.astro';
---

<Testimonials
  variant="wall"
  items={reviews}
  summary={{ value: 4.9, count: 8, countLabel: 'from 8 client reviews' }}
  filters={[{ id: 'buying', label: 'Buying' }]}
  labels={{ region: 'Client reviews', stars: '{value} out of 5 stars', all: 'All' }}
>
  <h2 slot="intro">What our clients say</h2>
</Testimonials>`,
  },
  {
    name: 'rating',
    title: 'Rating',
    description: 'Five stars with the value filled, half stars included, read as one image ("4.6 out of 5, 23 reviews"), in four sizes, with the value and count beside it if you like.',
    motion: 'None: it is still',
    usage: `---
import Rating from '@/components/pro/Rating/Rating.astro';
---

<Rating value={4.6} count={23} label="4.6 out of 5" countLabel="23 reviews" size="sm" showValue />`,
  },
];
