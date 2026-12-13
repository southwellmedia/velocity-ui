/**
 * What a page says to search engines: its title, its description cut to what a result shows,
 * its share image and its breadcrumbs as structured data. The words on the page stay as they are.
 */

const SITE = 'https://deployvelocity.com';
/** Google shows about this many characters of a title, and of a description. */
export const TITLE_LIMIT = 60;
export const DESCRIPTION_LIMIT = 160;

/** The share images, made once (public/og/). */
export const SHARE_IMAGE = { free: '/ui/og/velocity-ui.jpg', pro: '/ui/og/velocity-ui-pro.jpg' } as const;

/** "AlertDialog" as words: "Alert Dialog". */
export const spaced = (name: string) =>
  name
    .replace(/^Npm/, 'npm ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();

/** The first of the titles that fits a result, or the shortest. */
const fitting = (titles: string[]) => titles.find((t) => t.length <= TITLE_LIMIT) ?? titles[titles.length - 1]!;

/** A free component's title: "Alert Dialog Component for Astro · Velocity UI". */
export const componentTitle = (name: string) => {
  const words = spaced(name);
  return fitting([`${words} Component for Astro · Velocity UI`, `${words} for Astro · Velocity UI`, `${words} · Velocity UI`]);
};

/** What a Pro block is, in the words people search with. */
const proKind = (title: string) => {
  const hero = /^Hero:\s*(.+)$/i.exec(title);
  if (hero) return `${hero[1]} Hero Section for Astro`;
  if (/^Hero showcase$/i.test(title)) return 'Showcase Hero Section for Astro';
  const signIn = /^Sign in:\s*(.+)$/i.exec(title);
  if (signIn) return `Sign-in Page for Astro: ${signIn[1]}`;
  return `${title}: Astro Block`;
};

/** A Pro block's title: "Eclipse Hero Section for Astro · Velocity UI Pro". */
export const proTitle = (title: string) => {
  const kind = proKind(title);
  return fitting([`${kind} · Velocity UI Pro`, `${kind} · Velocity UI`, kind, `${title} · Velocity UI Pro`]);
};

/** Where a sentence or a clause may end, outside brackets and quotes. */
const breaks = (text: string, marks: RegExp) => {
  const at: number[] = [];
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (c === '(' || c === '[') depth++;
    else if ((c === ')' || c === ']') && depth > 0) depth--;
    else if (depth === 0 && marks.test(c) && (i + 1 === text.length || text[i + 1] === ' ')) at.push(i);
  }
  return at;
};

/**
 * A description that fits a search result and ends on a whole sentence: the sentences that fit, or
 * the first sentence up to a clause that fits, closed with a full stop; never cut inside brackets.
 */
export const searchDescription = (text: string, limit = DESCRIPTION_LIMIT) => {
  const words = text.replace(/\s+/g, ' ').trim();
  if (words.length <= limit) return words;
  const sentenceEnds = breaks(words, /[.!?]/).filter((i) => i + 1 <= limit);
  if (sentenceEnds.length) return words.slice(0, sentenceEnds[sentenceEnds.length - 1]! + 1);
  const clauseEnds = breaks(words, /[,;:]/).filter((i) => i + 1 <= limit && i > limit / 3);
  if (clauseEnds.length) return `${words.slice(0, clauseEnds[clauseEnds.length - 1]!)}.`;
  const lastSpace = words.lastIndexOf(' ', limit - 1);
  return `${words.slice(0, lastSpace > 0 ? lastSpace : limit - 1)}…`;
};

/** Breadcrumbs as schema.org BreadcrumbList, from paths on this site. */
export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: new URL(item.path, SITE).toString(),
  })),
});
