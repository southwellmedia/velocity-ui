// A preview page tells the page framing it how tall it is, so the frame fits,
// and follows that page's light or dark theme.
if (window.parent !== window) {
  let last = 0;
  const tell = () => {
    const height = Math.ceil(document.documentElement.getBoundingClientRect().height);
    if (height === last) return;
    last = height;
    window.parent.postMessage({ type: 'velocity-ui:height', height }, '*');
  };
  new ResizeObserver(tell).observe(document.documentElement);
  window.addEventListener('load', tell);
  window.addEventListener('message', (event) => {
    if (event.source !== window.parent || event.data?.type !== 'velocity-ui:theme') return;
    document.documentElement.classList.toggle('dark', event.data.theme === 'dark');
  });
}

export {};
