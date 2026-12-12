/**
 * The size switch of a component's preview: which sizes it offers, and its
 * registry example with every use of the component at one size. Shared by
 * scripts/sync.mjs (the previews) and the site (the code each size shows).
 */
/** Components whose size is not the reader's to try: it is spacing or a part's, not the component's. */
export const NO_SIZE_SWITCH = new Set(['hero', 'page-hero', 'prose', 'social-proof', 'dialog', 'sheet', 'alert-dialog']);

/**
 * The sizes a component's preview can be switched between: its size prop's
 * choices, when they are a plain list and its example uses the component.
 */
export function sizesOf(component) {
  const prop = component.props.find((p) => p.name === 'size');
  if (!prop || NO_SIZE_SWITCH.has(component.name) || !/^'[\w-]+'(\s*\|\s*'[\w-]+')+$/.test(prop.type)) return null;
  if (!new RegExp(`<${component.title}(?=[\\s/>])`).test(component.example)) return null;
  const sizes = prop.type.split('|').map((t) => t.trim().slice(1, -1));
  const named = String(prop.default ?? '').replace(/^'|'$/g, '');
  return { sizes, defaultSize: sizes.includes(named) ? named : sizes[Math.floor(sizes.length / 2)] };
}

/** The example with every use of the component at one size, so its parts match. */
export function withSize(example, tag, size) {
  return example.replace(new RegExp(`<${tag}(?=[\\s/>])([^>]*?)(/?)>`, 'g'), (_, attrs, slash) => {
    const rest = attrs.replace(/\s+size=(?:"[^"]*"|'[^']*'|\{[^}]*\})/g, '');
    return `<${tag} size="${size}"${rest}${slash}>`;
  });
}

