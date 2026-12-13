/**
 * The components this site documents, from src/data/registry.json (written by
 * scripts/sync.mjs from the Velocity UI registry).
 */
import data from '@/data/registry.json';
import { withSize } from '../../../scripts/sizes.mjs';

export interface Prop {
  name: string;
  type: string;
  required: boolean;
  doc: string;
  default?: string;
}

export interface Component {
  name: string;
  title: string;
  description: string;
  group: string;
  react: boolean;
  example: string;
  props: Prop[];
  /** Each type its props name, as source (an interface or a type alias). */
  types: string[];
  tips: string[];
  files: string[];
  dependencies: string[];
  uses: string[];
  /** The sizes its preview switches between, when it comes in sizes. */
  sizes?: string[];
  defaultSize?: string;
}

/** The registry example with every use of the component at one size. */
export const exampleAt = (component: Component, size: string) => withSize(component.example, component.title, size);

/** Where the registry is served; the install commands point here. */
export const REGISTRY = 'https://deployvelocity.com/ui/r';
/** The command that installs components. */
export const CLI = 'npx @velocity-astro/ui';
/** Where each component's source lives (the starter), for its "View source" link. */
export const GITHUB = 'https://github.com/southwellmedia/velocity';
/** Velocity UI's own repository (this site and the command): where the header's and the footer's GitHub links lead. */
export const UI_REPO = 'https://github.com/southwellmedia/velocity-ui';

/** Groups of the side column, in order. */
export const GROUPS = [
  { id: 'form', label: 'Forms' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'overlay', label: 'Overlays' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'data-display', label: 'Data display' },
  { id: 'content', label: 'Content' },
  { id: 'layout', label: 'Layout' },
  { id: 'primitives', label: 'Primitives' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'sections', label: 'Sections' },
  { id: 'patterns', label: 'Patterns' },
  { id: 'hero', label: 'Hero' },
] as const;

const order = (group: string) => {
  const i = GROUPS.findIndex((g) => g.id === group);
  return i === -1 ? GROUPS.length : i;
};

/** Every component, by group then by title. */
export const components: Component[] = (data.components as Component[])
  .slice()
  .sort((a, b) => order(a.group) - order(b.group) || a.title.localeCompare(b.title));

export const groupLabel = (group: string) => GROUPS.find((g) => g.id === group)?.label ?? group;

/** The groups that have components, each with its components. */
export const grouped = GROUPS.map((group) => ({ ...group, components: components.filter((c) => c.group === group.id) })).filter(
  (group) => group.components.length > 0,
);

export const installCommand = (name: string) => `${CLI} add ${name}`;

/** Sections, heroes and bars fill the width; everything else is centred. */
export const isWide = (c: Pick<Component, 'name' | 'group'>) =>
  (['sections', 'hero'].includes(c.group) && c.name !== 'hours') || ['announcement-bar', 'page-header', 'section'].includes(c.name);

/** Words for a page's head: `<h1>` and the like as plain words. */
export const plainText = (text: string) => text.replace(/<\/?([a-z][\w-]*)\s*\/?>/gi, '$1');

/** Words with `code` in backticks, as parts. */
export const parts = (text: string) =>
  text.split(/(`[^`]+`)/).filter(Boolean).map((part) => ({ code: part.startsWith('`'), text: part.replace(/^`|`$/g, '') }));
