// The Plotted palette as static values for the hand-set chart engines.
//
// The engines resolve tokens from this map, NOT getComputedStyle: their module
// scripts are deferred, and on WebKit/Safari they can run before the stylesheet
// has applied, so getComputedStyle(...).getPropertyValue('--accent') returned ''
// at draw time (invisible lines and black labels on mobile Safari, never on
// Chromium). Keep every value in step with src/styles/plotted-tokens.css, which
// is the source of truth and records the contrast ratio each one holds.
export const TOKENS: Record<string, string> = {
  '--paper': '#f6f3ec', '--paper-2': '#efeae0', '--paper-3': '#e8e2d5',
  '--ink': '#1b1a17', '--ink-soft': '#55514a', '--ink-faint': '#6b665e',
  '--axis': '#8a857c', '--rule': '#d8d2c6',
  '--accent': '#b53c0b', '--accent-2': '#0f766e', '--accent-3': '#8f5606',
  '--accent-4': '#7c3aed', '--accent-warm': '#9a5204',
  '--font-display': "'Fraunces','Iowan Old Style',Georgia,'Times New Roman',serif",
  '--font-sans': "'Inter',system-ui,-apple-system,'Segoe UI',sans-serif",
  '--font-mono': "ui-monospace,'SF Mono','Cascadia Mono',Menlo,monospace",
};

// Responsive frame shared by every hand-set chart. The viewBox is 680 wide on
// roomy screens (the charts were drawn for that) and shrinks to the real pixel
// width below it, so a 390px phone gets a chart laid out for 358px instead of a
// 680px chart scaled to half size. `fs` lifts any font size to the value that
// renders at 11 CSS px or more at the current scale. `key` changes only when the
// layout would, so a resize redraws no more than it has to.
export function chartFrame(svg: Element) {
  // getBoundingClientRect, not clientWidth: Firefox reports 0 for an svg's clientWidth.
  const cw = svg.getBoundingClientRect().width || 680;
  const W = Math.max(300, Math.min(680, Math.round(cw)));
  const k = cw / W;
  const floor = Math.max(8.5, Math.ceil((11 / k) * 2) / 2);
  return { W, narrow: W < 560, fs: (n: number) => Math.max(n, floor), key: W + ':' + floor };
}

// Draw now, then again whenever the chart's box changes enough to change the
// layout. The first draw animates. So does a redraw in the first moments after
// it: on WebKit the module can run before the stylesheet has applied, so the
// first measure is wrong and the observer corrects it straight away, and that
// corrected draw is the one the reader actually sees. Redraws wait for the next
// frame because a redraw changes the chart's height, and resizing an observed
// box inside its own ResizeObserver callback raises a loop error.
export function drawResponsive(svg: Element, draw: (frame: ReturnType<typeof chartFrame>, first: boolean) => void) {
  let last = '';
  const t0 = performance.now();
  const run = () => {
    const frame = chartFrame(svg);
    if (frame.key === last) return;
    const first = last === '' || performance.now() - t0 < 400;
    last = frame.key;
    draw(frame, first);
  };
  run();
  let raf = 0;
  const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); };
  if ('ResizeObserver' in window) new ResizeObserver(later).observe(svg.parentElement || svg);
  else addEventListener('resize', later);
}

// Left margin wide enough for the longest y tick label (mono, about 0.6em a glyph).
export const tickMargin = (labels: unknown[], size: number, min: number) =>
  Math.max(min, Math.ceil(Math.max(...labels.map((l) => String(l).length)) * size * 0.6 + 8));
