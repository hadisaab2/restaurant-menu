/**
 * Publishes the screen area the customer can actually see as CSS variables on <html>:
 *
 * - `--app-vh`: 1% of the visible height. `100vh` on many phone browsers (older
 *   Samsung Internet, Chrome with its toolbars showing) is taller than the screen,
 *   so popups sized with it get their top and bottom cut off.
 * - `--browser-bottom`: how much of the page a browser toolbar covers at the
 *   bottom (Samsung Internet draws its toolbar over the page), so bottom-pinned
 *   buttons can stay above it.
 *
 * Styles use them with fallbacks, e.g. `calc(var(--app-vh, 1vh) * 100)` and
 * `var(--browser-bottom, 0px)`, so nothing changes where this hasn't run.
 */
export function installViewportVars() {
  if (typeof window === "undefined" || !document?.documentElement) return;
  const root = document.documentElement;
  let frame = 0;

  const update = () => {
    frame = 0;
    const vv = window.visualViewport;
    // A pinch-zoomed viewport isn't the screen size; keep the last good values.
    if (vv && vv.scale && Math.abs(vv.scale - 1) > 0.01) return;
    const visible = vv ? Math.min(vv.height, window.innerHeight) : window.innerHeight;
    if (!visible) return;
    const covered = vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0;
    root.style.setProperty("--app-vh", `${visible / 100}px`);
    root.style.setProperty("--browser-bottom", `${covered}px`);
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener("resize", schedule);
  window.addEventListener("orientationchange", schedule);
  window.visualViewport?.addEventListener("resize", schedule);
}
