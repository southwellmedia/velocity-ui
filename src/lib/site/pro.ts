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

/**
 * The looks of the Backdrops block (its `backdrops.ts` in velocity-ui-pro, the same names in the
 * same order), so the shader backdrops are counted from a list, never typed as a number.
 */
export const proBackdrops = ['silk', 'topography', 'dots', 'nebula', 'embers', 'rays', 'pearl', 'eclipse'] as const;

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
    name: 'hero-pearl',
    title: 'Hero: Pearl',
    description: "A centred opening on soft folds of pearl light (the Eclipse sky in dark mode), with a window below that settles flat as it arrives and shows a live editor typing your headlines. Swap the editor for your own picture with the media slot.",
    motion: "Folds of light (WebGL), the window settles, words type",
    usage: `---
import HeroPearl from '@/components/pro/HeroPearl/HeroPearl.astro';
---

<HeroPearl
  badge={{ tag: 'New', label: 'Edit any section right on the page', href: '/changelog' }}
  title="Sites your clients edit without calling you"
  highlight="edit"
  lead="Hand over a site that is finished, fast and theirs to change."
  actions={[{ label: 'Start building', href: '/start' }, { label: 'See it live', href: '/demo' }]}
  demo={{
    address: 'northline.studio/admin',
    site: 'Northline studio',
    titles: ['Brand and web for teams who sweat the details', 'Websites your customers remember'],
    editor: 'Dana is editing',
  }}
/>

<!-- or your own picture in the window -->
<HeroPearl title="…">
  <img slot="media" src="/editor.png" alt="The editor" />
</HeroPearl>`,
  },
  {
    name: 'hero-canvas',
    title: 'Hero: Canvas',
    description: "A split opening that shows editing as it happens: a section bar in glass with your palette as swatches, a card that recolours itself, a cursor at work and a row of faces as proof.",
    motion: "The card recolours, the cursor drifts",
    usage: `---
import HeroCanvas from '@/components/pro/HeroCanvas/HeroCanvas.astro';
---

<HeroCanvas
  badge={{ tag: 'Live', label: 'Changes appear as they are typed' }}
  title="Change the page by touching the page."
  lead="Click a heading and type. Pick a colour from your palette."
  actions={[{ label: 'Try the editor', href: '/demo' }, { label: 'Watch 60s', href: '#video', icon: 'play' }]}
  proof={{ people: ['AM', 'JK', 'RS', 'LT'], text: 'Used by small studios and their clients' }}
  site={{ name: 'Copperleaf Dental', title: 'Gentle care for the whole family', button: 'Book a visit', points: ['Same-week visits', 'Kids welcome', 'Open Saturdays'] }}
  palette={['#ea580c', '#2563eb', '#0f766e', '#be185d']}
  cursor="Maya"
/>`,
  },
  {
    name: 'hero-eclipse',
    title: 'Hero: Eclipse',
    description: "The edge of a planet at sunrise, lit in your brand colour under slow stars. The title sits above the horizon and your logos stand on the planet. A dark scene by design: it stays dark on a light site, like a night photograph.",
    motion: "Breathing atmosphere and stars (WebGL)",
    usage: `---
import HeroEclipse from '@/components/pro/HeroEclipse/HeroEclipse.astro';
---

<HeroEclipse
  badge={{ tag: '2.0', label: 'Out of beta', href: '/changelog' }}
  title="Launch the site the night before. Sleep anyway."
  lead="Pages that load before the click lands, on any host."
  actions={[{ label: 'Start the trial', href: '/start' }, { label: 'Read the docs', href: '/docs' }]}
  logos={[{ name: 'Northline', src: '/logos/northline.svg' }, { name: 'Oakhaven', wordmark: 'serif' }]}
  horizon="low"
/>`,
  },
  {
    name: 'hero-devices',
    title: 'Hero: Devices',
    description: "The site on a laptop and a phone side by side, the phone stepping through a booking. Use your own screenshots or let the brand-coloured art stand in, with points ticked beside the title.",
    motion: "The phone steps through its slots, the laptop settles",
    usage: `---
import HeroDevices from '@/components/pro/HeroDevices/HeroDevices.astro';
import menu from '@/assets/menu.jpg';
---

<HeroDevices
  title="A table by the fire, two taps away."
  lead="Seasonal plates, a short wine list and a room that stays warm all winter."
  points={['Tables held for 15 minutes', 'Menus change every Thursday']}
  actions={[{ label: 'Book a table', href: '/book', variant: 'primary' }, { label: 'See the menu', href: '/menu' }]}
  laptop={{ address: 'oakhaven.kitchen', image: menu, alt: 'The winter menu' }}
  phone={{ title: 'Tonight', label: 'Party of 2 · Friday', slots: ['6:00', '7:30', '8:15', '9:00'], cta: 'Reserve' }}
/>`,
  },
  {
    name: 'hero-command',
    title: 'Hero: Command',
    description: "One command, typed out in a field lit by a turning ring of light, with a copy button that works and the results it gives ticked off underneath. For a developer tool, a CLI or an install step.",
    motion: "Typing commands, turning ring",
    usage: `---
import HeroCommand from '@/components/pro/HeroCommand/HeroCommand.astro';
---

<HeroCommand
  badge={{ tag: 'v4', label: 'Now with a diff before every change', href: '/changelog' }}
  title="One command. A finished section."
  lead="Copies the component into your project, styled with your tokens."
  commands={[
    { command: 'npx kestrel add hero-pearl', results: ['Copied hero-pearl.astro', 'Uses your tokens'] },
    { command: 'npx kestrel add auth-passkey', results: ['Copied auth-passkey.astro', 'No new packages'] },
  ]}
  actions={[{ label: 'Read the docs', href: '/docs' }, { label: 'View on GitHub', href: 'https://github.com/…', icon: 'github' }]}
/>`,
  },
  {
    name: 'hero-booking',
    title: 'Hero: Book now',
    description: "An opening with a booking card that really works: choose a day and a time (taken times are crossed out), see the appointment in the ticket line and send it. A rating sits above the title.",
    motion: "Days and times answer at once, the ticket updates",
    usage: `---
import HeroBooking from '@/components/pro/HeroBooking/HeroBooking.astro';
---

<HeroBooking
  rating={{ value: 4.9, label: '4.9 out of 5', count: '310 reviews' }}
  title="Gentle care. Booked in a minute."
  lead="Check-ups, cleaning and emergency visits for the whole family."
  actions={[{ label: 'See treatments', href: '/treatments', variant: 'outline' }]}
  booking={{
    title: 'Choose a time',
    month: 'December',
    service: 'Check-up',
    action: '/api/book',
    days: [
      { label: 'Mon', date: '14', value: '2026-12-14', taken: ['9:00'] },
      { label: 'Tue', date: '15', value: '2026-12-15' },
    ],
    times: ['9:00', '9:45', '10:30', '11:15', '1:30', '2:15'],
    submit: 'Book',
  }}
/>`,
  },
  {
    name: 'hero-horizon',
    title: 'Hero: Horizon',
    description: "A centred title over a glowing line chart that climbs to a marked point, with the numbers that matter counting up beside it. For a report, a launch or a result worth showing.",
    motion: "The line draws, the numbers count up",
    usage: `---
import HeroHorizon from '@/components/pro/HeroHorizon/HeroHorizon.astro';
---

<HeroHorizon
  badge={{ tag: 'Report', label: 'What a faster site did for 40 shops', href: '/report' }}
  title="Every second you cut shows up here."
  lead="Week by week, what visitors do with the time they get back."
  actions={[{ label: 'See your numbers', href: '/report' }]}
  points={[18, 20, 19, 23, 27, 26, 31, 36, 42, 47, 55, 62, 70, 83, 90]}
  marker={{ label: 'Bookings', value: '+38%' }}
  stats={[{ value: 1.2, decimals: 1, suffix: 's', label: 'Median load' }, { value: 38, prefix: '+', suffix: '%', label: 'Bookings' }]}
/>`,
  },
  {
    name: 'hero-orbit',
    title: 'Hero: Orbit',
    description: "A waitlist opening: rings of light turn slowly around the title with the initials of people already on the list, and one field signs a visitor up. Says thank you in place when it has nowhere to post.",
    motion: "Turning rings and travelling arcs of light",
    usage: `---
import HeroOrbit from '@/components/pro/HeroOrbit/HeroOrbit.astro';
---

<HeroOrbit
  badge={{ tag: 'Soon', label: 'Brightwater opens in March' }}
  title="Be first in the water."
  lead="Members on the list choose their hours first."
  form={{ action: '/api/waitlist', label: 'Email', placeholder: 'you@example.com', submit: 'Join the list', done: 'You’re on the list.' }}
  people={['RS', 'AM', 'OP', 'MV', 'LT', 'JK', 'HW']}
  count="1,240 people waiting"
/>`,
  },
  {
    name: 'hero-search',
    title: "Hero: Search",
    description: "An opening section whose main action is a search: tabs that each bring their own fields and send to their own page, a large photo, and a card for the newest thing found. For homes, rentals, cars, jobs and stays.",
    motion: "Words rise, tab panels fade in",
    usage: `---
import HeroSearch from '@/components/pro/HeroSearch/HeroSearch.astro';
---

<HeroSearch
  pill="Real estate and property management"
  title="Find a place you'll love coming home to."
  highlight="coming home to."
  lead="…"
  tabs={[
    { label: 'Buy', action: '/homes-for-sale/', submit: 'Search homes', fields: [
      { name: 'q', label: 'Location', placeholder: 'City, neighborhood or ZIP', icon: 'map-pin', wide: true },
      { name: 'type', label: 'Property type', options: ['Any type', 'House', 'Condo'] },
    ] },
    …
  ]}
  photo={{ src: '/photos/living.jpg', alt: '…' }}
  spotlight={{ eyebrow: 'Just listed · Lakeshore', title: '$1,185,000', text: '6214 Lakeshore Drive', image: {…}, href: '/homes/6214' }}
  points={['Licensed brokerage', 'Local and independent']}
  backdrop="photo"
/>`,
  },
  {
    name: 'hero-reserve',
    title: "Hero: Reserve bar",
    description: "A photo across the whole width, a large line over it, and one bar to book from: guests, date and time, then the button. The answers arrive on your booking page. For restaurants, salons, studios and tours.",
    motion: "Photo settles, words rise",
    usage: `---
import HeroReserve from '@/components/pro/HeroReserve/HeroReserve.astro';
---

<HeroReserve
  eyebrow="18 Calloway Row, Portland / Dinner Tuesday to Sunday"
  title="Dinner by candle, and by coal."
  lead="A 40-seat dining room built around one oak fire."
  photo={{ src: '/photos/room.jpg', alt: '' }}
  form={{
    action: '/reserve/', submit: 'Find a table', label: 'Book a table',
    fields: [
      { name: 'guests', label: 'Guests', options: ['1 guest', '2 guests', …], value: '2 guests' },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'time', label: 'Time', options: ['5:30 PM', '7:30 PM'] },
    ],
    daysAhead: 60,
  }}
/>`,
  },
  {
    name: 'hero-quote',
    title: "Hero: Instant quote",
    description: "A large headline beside the pitch, then a wide photo with a price builder docked on it: choose a size, a package and extras, and the price rolls to its new value. The choices go to your booking page. For any service with a price list.",
    motion: "Words rise, the price rolls",
    usage: `---
import HeroQuote from '@/components/pro/HeroQuote/HeroQuote.astro';
---

<HeroQuote
  eyebrow="Detailing studio and mobile service · Denver"
  title="Showroom finish," muted="kept that way."
  lead="…"
  actions={[{ label: 'Build your detail', href: '/book/' }, { label: 'See results', href: '/results/' }]}
  photo={{ src: '/photos/car.jpg', alt: '…' }}
  caption={{ label: 'In the bay', text: 'Two-stage correction and a ceramic coat' }}
  quote={{
    title: 'Price your detail', tag: 'Sample', currency: 'USD',
    sizes: { label: 'Vehicle', options: [{ value: 'coupe', label: 'Coupe or hatch', factor: 1 }, …] },
    packages: { label: 'Package', options: [{ value: 'signature', label: 'Signature', meta: '1 day · studio', price: 449 }, …] },
    extras: { label: 'Extras', options: [{ value: 'glass', label: 'Glass coating', price: 120 }] },
    total: 'Estimate', action: '/book/', submit: 'Book this',
  }}
  points={['One car per bay', 'Paint depth measured before we polish']}
/>`,
  },
  {
    name: 'hero-intake',
    title: "Hero: Intake",
    description: "A dark photo with the pitch beside an intake card. Two questions show who the visitor would speak with, how fees work, the first step and how fast you reply, before they send anything. For firms, clinics and advisers.",
    motion: "Words rise, the answer changes in place",
    usage: `---
import HeroIntake from '@/components/pro/HeroIntake/HeroIntake.astro';
---

<HeroIntake
  eyebrow="Attorneys at law · Boston"
  title="When it matters, you want a lawyer who picks up." highlight="who picks up."
  lead="…"
  actions={[{ label: 'Request a consultation', href: '/consultation/' }, { label: 'Call (617) 555-0128', href: 'tel:+16175550128' }]}
  photo={{ src: '/photos/office.jpg', alt: '' }}
  intake={{
    title: 'Free case evaluation', lead: 'Two questions. See who you would speak with.',
    about: { label: 'It concerns', options: [{ value: 'business', label: 'A business', person: 'marian', fee: 'Fixed fee, quoted before we start' }, …] },
    stage: { label: 'Right now', options: [{ value: 'question', label: 'I have a question first', step: 'A 30-minute call, at no charge', reply: 'Within one business day' }, …] },
    people: [{ id: 'marian', name: 'Marian Ashcombe', photo: { src: '/people/marian.jpg', alt: '' } }],
    speak: 'You would speak with', fee: 'Fees', step: 'First step', reply: 'Reply',
    action: '/consultation/', submit: 'Request this consultation',
  }}
/>`,
  },
  {
    name: 'hero-appointment',
    title: "Hero: Appointment",
    description: "A rounded photo stage with the pitch beside a booking card, and fact tiles across its bottom edge. Name, reason, who and when, with a choice of the best time of day, sent to your booking page. For clinics, studios and salons.",
    motion: "Words rise, tiles follow",
    usage: `---
import HeroAppointment from '@/components/pro/HeroAppointment/HeroAppointment.astro';
---

<HeroAppointment
  pill="Accepting new patients"
  title="Care for the whole family, close to home." highlight="close to home."
  lead="…"
  actions={[{ label: 'Book an appointment', href: '/book/', icon: 'calendar' }, { label: 'Call (555) 010-2040', href: 'tel:…', icon: 'phone' }]}
  photo={{ src: '/photos/visit.jpg', alt: 'A doctor talking with a patient' }}
  booking={{
    title: 'Book a visit', lead: 'No account needed. We confirm by text within the hour.',
    action: '/book/', submit: 'Find a time',
    fields: [{ name: 'name', label: 'Full name', autocomplete: 'name', wide: true }, { name: 'reason', label: 'Reason', options: ['Sick visit', 'Check-up'] }, …],
    times: { label: 'Best time', options: ['Morning', 'Afternoon', 'Evening'] },
    note: 'For emergencies, call 911.',
  }}
  facts={[{ icon: 'calendar', title: 'Open 7 days', text: 'Weekdays to 7 PM' }, …]}
/>`,
  },
  {
    name: 'hero-live',
    title: "Hero: Live product",
    description: "A big two-tone headline beside the pitch and an install line, then the product itself, playing: a window whose step track, chart, numbers, status and activity log move together as a control bar plays or jumps between steps. For software and apps.",
    motion: "Plays once in view; still for reduced motion",
    usage: `---
import HeroLive from '@/components/pro/HeroLive/HeroLive.astro';
---

<HeroLive
  pill="v4.2 · Scheduled rollouts" pillHref="/changelog/"
  title="Release is a dial," muted="not a switch."
  lead="…"
  actions={[{ label: 'Start free', href: '/signup/' }, { label: 'Book a demo', href: '/demo/' }]}
  install="npm i @acme/sdk" note="Free for up to five seats."
  product={{
    app: 'Acme', nav: [{ label: 'Flags', count: 24 }, …],
    path: 'flags / checkout-v2', name: 'New checkout',
    stats: ['Audience', 'Error rate', 'Conversion'],
    steps: [{ label: '1%', value: 12, status: 'Rolling out · 1%', stats: ['1% of users', '0.18%', '+1.1%'], log: { time: 'Tue 09:00', text: 'Step team → 1%' } }, …],
    play: 'Play', pause: 'Pause', activity: 'Activity',
  }}
/>`,
  },
  {
    name: 'hero-spotlight',
    title: "Hero: Spotlight",
    description: "Poster type on a blurred photo beside a tall product panel. A card spotlights one product with colours and Add to bag, thumbnails swap the panel to another product, and stars with a review count sit under the buttons. For shops and drops.",
    motion: "Words rise, products swap in place",
    usage: `---
import HeroSpotlight from '@/components/pro/HeroSpotlight/HeroSpotlight.astro';
---

<HeroSpotlight
  pill="New drop · AW26"
  title="Built for bad weather" highlight="bad weather"
  lead="…"
  actions={[{ label: 'Shop outerwear', href: '/outerwear/' }, { label: 'Shop new in', href: '/new/' }]}
  backdrop={{ src: '/photos/forest.jpg', alt: '' }}
  rating={{ value: 4.5, text: '4.5 from 22 reviews', href: '/reviews/' }}
  spotlight="Spotlight" add="Add to bag" added="Added" colour="Colour"
  products={[{ id: 'shell', name: 'Glen Shell', price: '$340', href: '/p/glen-shell/', image: { src: '/p/shell.jpg', alt: 'An olive rain shell' }, colours: [{ name: 'Olive', value: '#5b5e3c' }] }, …]}
  action="/cart/add"
/>`,
  },
  {
    name: 'hero-slides',
    title: "Hero: Slides",
    description: "Full-bleed photos that change on their own under a large headline, with one numbered tab per slide along the bottom whose line fills while it shows. Tabs, arrow keys and a pause button steer it. For travel, property and portfolios.",
    motion: "Photos cross-fade and drift; still for reduced motion",
    usage: `---
import HeroSlides from '@/components/pro/HeroSlides/HeroSlides.astro';
---

<HeroSlides
  title="Go where the map runs out."
  lead="…"
  actions={[{ label: 'Start planning', href: '/plan/' }, { label: 'Browse journeys', href: '/journeys/' }]}
  slides={[{ title: 'Dolomites', text: 'Italy', meta: '46.41° N, 11.84° E', href: '/dolomites/', photo: { src: '/photos/dolomites.jpg', alt: '…' } }, …]}
  label="Destinations" pause="Pause" play="Play"
/>`,
  },
  {
    name: 'hero-collage',
    title: "Hero: Collage",
    description: "A centred title with a second line in a flowing italic, the pitch and two buttons, then three photos fanned below that open up and settle as the page scrolls, with a note on the middle one. For weddings, events and studios.",
    motion: "The italic line writes itself in; the photos open on scroll",
    usage: `---
import HeroCollage from '@/components/pro/HeroCollage/HeroCollage.astro';
---

<HeroCollage
  eyebrow="Wedding planning and design in the hill country"
  title="Your day," script="beautifully planned"
  lead="…"
  actions={[{ label: 'Check your date', href: '/date/' }, { label: 'See our weddings', href: '/weddings/' }]}
  photos={[{ src: '/p/bouquet.jpg', alt: '…' }, { src: '/p/sunset.jpg', alt: '…' }, { src: '/p/gazebo.jpg', alt: '…' }]}
  note={{ label: 'Now booking', text: '2027 · six Saturdays left' }}
/>`,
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
  cta={{ title: 'Ship the next site finished', actions: [{ label: 'Get started', href: '/start' }] }}
/>`,
  },
  {
    name: 'stacking-cards',
    title: "Stacking cards",
    description: "One large card per case study or project, each in its own colours, with a photo, the story, a headline number and who said so. On wide screens the cards stick a little lower each time and pile up as the page scrolls, the one beneath stepping back.",
    motion: "Cards stack and step back on scroll; still for reduced motion",
    usage: `---
import StackingCards from '@/components/pro/StackingCards/StackingCards.astro';
---

<StackingCards
  eyebrow="Selected work" title="Work that moved a number." lead="…"
  action={{ label: 'All work', href: '/work/' }}
  cards={[{
    title: 'Northwind', year: '2025', summary: '…', tags: ['Brand system', 'Website'],
    photo: { src: '/work/northwind.jpg', alt: '…' },
    result: { value: '£2.1m', label: 'raised from 1,900 new members' },
    person: { name: 'Rhian Owen', role: 'Chair, Northwind' },
    href: '/work/northwind/', tone: 'navy',
  }, …]}
  cta="View case study"
/>`,
  },
  {
    name: 'before-after',
    title: "Before and after",
    description: "Two photos of the same thing, one over the other, with a line to drag between them and thumbnails for more pairs, beside the pitch and a lettered list. The line is a range input, so keys work too. For detailing, renovation and retouching.",
    motion: "The line nudges once to show it moves",
    usage: `---
import BeforeAfter from '@/components/pro/BeforeAfter/BeforeAfter.astro';
---

<BeforeAfter
  eyebrow="Results" title="Drag the line." muted="That is the work."
  lead="…" points={['Swirl marks removed', 'Depth and gloss brought back']}
  before="Before" after="After" label="Compare before and after"
  pairs={[{ title: 'Paint', text: 'Two-stage correction', before: { src: '/r/paint-before.jpg', alt: '…' }, after: { src: '/r/paint.jpg', alt: '…' } }, …]}
/>`,
  },
  {
    name: 'case-viewer',
    title: "Case viewer",
    description: "Case studies you can play: a tab per project, the old site and the new in a browser frame with a line to drag between them, and beside it the client, the scope, three results and a week-by-week timeline. Tabs switch with no script.",
    motion: "Panels rise in, the timeline fills week by week",
    usage: `---
import CaseViewer from '@/components/pro/CaseViewer/CaseViewer.astro';
---

<CaseViewer
  hint="Drag to compare before and after" before="Before" after="After" compare="Compare the old site and the new"
  timeline="Timeline" weeks="weeks" cta="Read the full case study"
  cases={[{
    name: 'Halden Coffee Co.', meta: 'Speciality coffee, Bristol', address: 'haldencoffee.example',
    tags: ['Identity', 'Packaging', 'Shop'],
    before: { src: '/work/halden-old.png', alt: 'The old site: a beige page of placeholders' },
    after: { src: '/work/halden.jpg', alt: '…' }, nav: ['Coffee', 'Subscriptions', 'Bag (2)'],
    stats: [{ value: '+38%', label: 'online orders, Q1' }, …],
    phases: [{ label: 'Workshop', start: 0, length: 2 }, …], total: 12,
    href: '/work/halden/',
  }, …]}
/>`,
  },
  {
    name: 'shop-the-look',
    title: "Shop the look",
    description: "A photo with numbered dots on what is worn or used, beside the list of those things with a size to pick and a switch to leave one out, and one button that adds the whole look for its total. A dot and its row light up together.",
    motion: "Dots pulse; rows light with their dot",
    usage: `---
import ShopTheLook from '@/components/pro/ShopTheLook/ShopTheLook.astro';
---

<ShopTheLook
  eyebrow="Shop the look" title="First frost, low sun" lead="…"
  photo={{ src: '/looks/frost.jpg', alt: '…' }}
  currency="USD" size="Size" include="In the look" total="The whole look"
  submit="Add the look" action="/cart/add"
  items={[{ id: 'beanie', name: 'Ribbed Wool Beanie', price: 65, x: 38, y: 12, image: { src: '/p/beanie.jpg', alt: '' }, href: '/p/beanie/' },
          { id: 'trucker', name: 'Sherpa Trucker', price: 340, x: 49, y: 55, sizes: ['S', 'M', 'L', 'XL'] }, …]}
/>`,
  },
  {
    name: 'expanding-panels',
    title: "Expanding panels",
    description: "A row of tall photo panels where the chosen one opens wide. Two looks: places, with names running up the narrow panels and a link on the open one, and chapters, with a step over each name and what the open chapter holds laid out below. No script needed.",
    motion: "Panels open and close smoothly",
    usage: `---
import ExpandingPanels from '@/components/pro/ExpandingPanels/ExpandingPanels.astro';
---

<ExpandingPanels
  look="places" title="5 places we keep going back to." action={{ label: 'All destinations', href: '/destinations/' }}
  label="Destinations" explore="Explore"
  panels={[{ title: 'Dolomites', text: 'Italy. Limestone towers, long lunches.', href: '/dolomites/', photo: { src: '…', alt: '…' } }, …]}
/>`,
  },
  {
    name: 'stage-timeline',
    title: "Stage timeline",
    description: "How working with you goes, a stage at a time: when it happens, what happens, who is involved, what you need and what the client leaves with. Two layouts: numbered dots on a line that fills, or a list of stages beside a photo. No script needed.",
    motion: "The line fills; stages rise in",
    usage: `---
import StageTimeline from '@/components/pro/StageTimeline/StageTimeline.astro';
---

<StageTimeline
  layout="line" eyebrow="What to expect" title="From first call to closed file," highlight="in five stages."
  lead="…" label="Stages" back="Back" next="Next" of="of" stageWord="Stage"
  stages={[{ title: 'Consultation', when: 'Within one business day', text: '…', photo: { src: '…', alt: '' },
             columns: [{ label: 'Who is involved', text: '…', icon: 'users' }, { label: 'What we need from you', text: '…', icon: 'file-text' }],
             outcome: { label: 'You leave with', text: '…' } }, …]}
/>`,
  },
  {
    name: 'menu-photos',
    title: "Menu with photos",
    description: "A menu as rows of dishes with a tall plate photo that follows the pointer, several menus switched by tabs, a small photo on each row on a phone.",
    motion: "Plate crossfade",
    usage: `---
import MenuPhotos from '@/components/pro/MenuPhotos/MenuPhotos.astro';
---

<MenuPhotos
  eyebrow="Tonight" title="The menu," titleEm="written this morning."
  hint="Point at a dish to see the plate." label="Menus"
  action={{ label: 'The full menu', href: '/menu/' }} note="Dishes change with the day."
  menus={[
    { label: 'Dinner', note: 'From 5.30pm', items: [
      { name: 'Hearth bread', description: 'Cultured butter, smoked salt', price: '9', tags: ['V'], photo: { src: '…', alt: '…' }, href: '/menu/#bread' },
    ] },
    { label: 'Tasting', note: 'Six courses, 95 per guest', items: [ … ] },
  ]}
/>`,
  },
  {
    name: 'service-explorer',
    title: "Service explorer",
    description: "Your services as a list beside a board of sample work for the chosen one: brand marks, swatches, type, a small website with scores, numbers and photos, then what the client gets, how long it takes and where pricing starts. No script needed.",
    motion: "Tiles rise in",
    usage: `---
import ServiceExplorer from '@/components/pro/ServiceExplorer/ServiceExplorer.astro';
---

<ServiceExplorer
  title="One team, sketch" titleEm="to launch day." lead="Pick a discipline…" label="Services"
  timeline="Typical timeline" from="Projects from"
  services={[{
    name: 'Brand identity', summary: 'Strategy, naming and a complete identity system.',
    deliverables: ['Positioning', 'Logo', 'Guidelines'], weeks: '6–10 wks', price: '$35K',
    href: '/services/brand/', more: 'More about Brand identity',
    tiles: [
      { kind: 'mark', text: 'halden', bg: '#203a2e', fg: '#f3ead8', accent: '#e8b84a', size: 'l', tall: true },
      { kind: 'photo', photo: { src: '…', alt: '…' }, size: 's', tall: true },
      { kind: 'swatches', colours: ['#203a2e', '#a0441d', '#e8b84a', '#f3ead8'], size: 'm' },
      { kind: 'type', sample: 'Aa', name: 'Halden Grotesk', note: 'Display and text, 6 weights', size: 'm' },
    ],
  }, …]}
/>`,
  },
  {
    name: 'edge-globe',
    title: "Globe",
    description: "A globe of dots that turns slowly, with arcs from a home base to each of your places and a pulse along every arc. Drag to spin it; pick a place from the list to turn to it. Drawn as SVG from the theme, no library.",
    motion: "Turns; pulses run along the arcs",
    usage: `---
import EdgeGlobe from '@/components/pro/EdgeGlobe/EdgeGlobe.astro';
---

<EdgeGlobe
  title="Decided at the edge, next to your users" lead="Rules sync to…"
  facts={[{ label: 'Evaluated in your app', value: 'server · client · edge' }]}
  badge={{ value: '18 ms', label: 'Median flag check' }}
  origin={{ code: 'iad', name: 'Virginia', lat: 38.9, lon: -77.4 }}
  places={[{ code: 'fra', name: 'Frankfurt', lat: 50.1, lon: 8.7, note: '14 ms' }, …]}
  label="Edge locations"
/>`,
  },
  {
    name: 'code-tour',
    title: "Code tour",
    description: "How your product is used, a step at a time: each step with its words and what you get, beside an editor showing that step's file with the lines that matter lit and what running it prints. Highlighted at build, copy button.",
    motion: "Lines light; output types in",
    usage: `---
import CodeTour from '@/components/pro/CodeTour/CodeTour.astro';
---

<CodeTour
  title="Three lines to your first rollout" label="Steps"
  languages={['TypeScript', 'React', 'Go']} copy="Copy" copied="Copied"
  steps={[{
    label: 'Wrap', title: 'Wrap the change', text: 'Put new code behind a flag…',
    points: ['Typed flag keys', 'Safe defaults'],
    file: 'checkout.tsx', lang: 'tsx', marks: [2, 4],
    code: "// Ship the code dark\\nconst on = await flags.isEnabled('checkout-v2', { user });\\n\\nreturn on ? <NewCheckout /> : <Checkout />;",
    output: ['✓ checkout-v2 created, off everywhere'],
  }, …]}
/>`,
  },
  {
    name: 'product-drop',
    title: "Product drop",
    description: "One product, launched: poster type on your colour, the facts in big figures and a photo with a buying card on it. Before the drop the card counts down and takes emails; once live it offers sizes (sold out struck through) and Add to bag, with a bar of how many are left.",
    motion: "Counts down; the stock bar fills",
    usage: `---
import ProductDrop from '@/components/pro/ProductDrop/ProductDrop.astro';
---

<ProductDrop
  eyebrow="The drop" title="Denim work jacket" text="14 oz Japanese selvedge…"
  specs={[{ label: 'Fabric', value: '14 oz denim' }, { label: 'Made in', value: 'Portugal' }]}
  pill="Small run · Made in Portugal" badges={['New', 'Best seller']}
  photo={{ src: '/p/jacket.jpg', alt: 'A denim jacket with a corduroy collar' }}
  colour="#0d5c32" product="denim-work-jacket" price="$285"
  sizes={[{ label: 'S' }, { label: 'M' }, { label: 'L', soldOut: true }, { label: 'XL' }]}
  stock={{ left: 38, total: 120 }}
  at="2026-12-19T10:00:00Z" action="/cart/add" notifyAction="/notify"
/>`,
  },
  {
    name: 'header',
    title: "Header",
    description: "A site header in five layouts: an announcement with search and its shortcut, a floating bar, a centred name with today's hours, a strip of hours and contacts, and large menus with a featured card. Sticky, tightens on scroll, phone drawer.",
    motion: "Tightens on scroll; menus drop",
    usage: `---
import ProHeader from '@/components/pro/ProHeader/ProHeader.astro';
---

<ProHeader
  layout="mega"
  brand={{ name: 'Oakhaven', mark: '<path …/>', href: '/' }}
  nav={[
    { label: 'Buy', menu: { columns: [{ title: 'Search', links: [{ label: 'All homes', href: '/homes/' }] }],
                            feature: { eyebrow: 'Featured home', title: '$1,185,000', text: '6214 Lakeshore Drive', href: '/homes/6214/', photo: { src: '…', alt: '…' } } } },
    { label: 'Agents', href: '/agents/' },
  ]}
  cta={{ label: 'Schedule a tour', href: '/tour/', icon: 'calendar' }}
  icons={[{ icon: 'heart', label: 'Saved homes', href: '/saved/', count: 2 }]}
  hours={{ timeZone: 'America/Chicago', week: [null, ['09:00', '18:00'], …] }}
/>`,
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
    name: 'auth-scene',
    title: 'Sign in: Split with a scene',
    description: "The form on one side and a lit panel on the other, with a quote in glass and a toast that arrives a moment later. Pearl light in light mode, the Eclipse sky in dark.",
    motion: "Drifting light (WebGL), arriving toast",
    usage: `---
import AuthScene from '@/components/pro/AuthScene/AuthScene.astro';
---

<AuthScene
  title="Welcome back"
  lead="Sign in to keep working on your sites."
  action="/api/auth/sign-in"
  forgotHref="/forgot"
  providers={[{ label: 'Google', href: '/api/auth/google', icon: 'google' }, { label: 'GitHub', href: '/api/auth/github', icon: 'github' }]}
  footer={{ text: 'New here?', link: 'Create an account', href: '/sign-up' }}
  toast={{ title: 'Home page published', text: 'Live a second later' }}
  quote={{ text: 'Support calls went from weekly to almost never.', name: 'Ana Moreno', role: 'Studio lead' }}
  fullscreen
/>`,
  },
  {
    name: 'auth-passkey',
    title: 'Sign in: Passkey',
    description: "A glowing key tile with a fingerprint being read and rings going out from it, the device used last time, one button and a link by email for any device without a passkey.",
    motion: "Rings go out, the fingerprint is read",
    usage: `---
import AuthPasskey from '@/components/pro/AuthPasskey/AuthPasskey.astro';
---

<AuthPasskey
  title="Sign in with your passkey"
  lead="Use Face ID, Touch ID or your device's lock. Nothing to remember."
  device="Dana's MacBook · used today"
  emailHref="/sign-in/email"
/>

<script>
  // With no href, the button sends pro:passkey: ask the browser here
  document.addEventListener('pro:passkey', () => signIn.passkey());
</script>`,
  },
  {
    name: 'auth-code',
    title: 'Sign in: Code from your inbox',
    description: "Six boxes for a one-time code that take a pasted code at once, move on by themselves and fill from the phone’s suggestion, with a timer before a new code can be asked for. One real input underneath, so password managers fill it like any other, and the form sends itself when the last digit is in.",
    motion: "The box in use glows, resend counts down",
    usage: `---
import AuthCode from '@/components/pro/AuthCode/AuthCode.astro';
---

<AuthCode
  title="Check your inbox"
  lead="We sent a 6-digit code to"
  email="dana@northline.studio"
  action="/api/auth/verify"
  resendHref="/api/auth/resend"
  resendAfter={30}
/>`,
  },
  {
    name: 'auth-glass',
    title: 'Sign in: Glass on Eclipse',
    description: "A frosted card over the Eclipse sky, lit at its lower edge by the sunrise. Sign in with another service or a link by email. A dark scene in both themes.",
    motion: "Breathing atmosphere and stars (WebGL)",
    usage: `---
import AuthGlass from '@/components/pro/AuthGlass/AuthGlass.astro';
---

<AuthGlass
  title="Sign in to Halcyon"
  lead="Pick up where your team left off."
  action="/api/auth/email-link"
  emailLabel="Work email"
  placeholder="you@company.com"
  providers={[{ label: 'Google', href: '/api/auth/google', icon: 'google' }, { label: 'GitHub', href: '/api/auth/github', icon: 'github' }]}
  fullscreen
/>`,
  },
  {
    name: 'auth-workspaces',
    title: 'Sign in: Choose a site',
    description: "After signing in, for someone with several sites or workspaces: each with its mark, its address, a live dot and their role, and a way to start a new one.",
    motion: "Rows light up on hover and focus",
    usage: `---
import AuthWorkspaces from '@/components/pro/AuthWorkspaces/AuthWorkspaces.astro';
---

<AuthWorkspaces
  title="Which site today?"
  lead="You have access to four sites."
  sites={[
    { name: 'Northline studio', address: 'northline.studio', href: '/s/northline', role: 'Owner', live: true, color: '#c2410c' },
    { name: 'Copperleaf Dental', address: 'copperleafdental.com', href: '/s/copperleaf', role: 'Editor', live: true },
  ]}
  newSite={{ href: '/new' }}
/>`,
  },
  {
    name: 'auth-signup-plan',
    title: 'Sign up with the plan',
    description: "Create the account and see exactly what it costs on one screen: a monthly / yearly switch changes the price, the saving and the total. The switch is two radio buttons sent with the form and needs no JavaScript.",
    motion: "Prices follow the switch",
    usage: `---
import AuthSignupPlan from '@/components/pro/AuthSignupPlan/AuthSignupPlan.astro';
---

<AuthSignupPlan
  title="Create your account"
  lead="Free for 14 days, then the plan beside it."
  action="/api/auth/sign-up"
  plan={{ name: 'Studio', monthly: 30, yearly: 24, features: ['10 sites and unlimited editors', 'Forms, contacts and deals'] }}
  consent="Send me the monthly product notes"
  footer={{ text: 'Already have an account?', link: 'Sign in', href: '/sign-in' }}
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
];
