// A preview page tells the page framing it how tall it is, so the frame fits,
// and follows that page's light or dark theme.
if (window.parent !== window) {
  // The frame is sized to the page, so the page never needs its own scrollbar,
  // not even for the moment an accordion opens before the frame catches up.
  document.documentElement.style.overflowY = 'hidden';
  let last = 0;
  // The page fills the window (min-h-screen), so measure what it shows, or a
  // frame could grow and never shrink back.
  const shown = () => document.querySelector('main') ?? document.documentElement;
  const tell = () => {
    const height = Math.ceil(shown().getBoundingClientRect().height);
    if (height === last) return;
    last = height;
    window.parent.postMessage({ type: 'velocity-ui:height', height }, '*');
  };
  new ResizeObserver(tell).observe(shown());
  window.addEventListener('load', tell);
  window.addEventListener('message', (event) => {
    if (event.source !== window.parent || event.data?.type !== 'velocity-ui:theme') return;
    document.documentElement.classList.toggle('dark', event.data.theme === 'dark');
  });
}

export {};
