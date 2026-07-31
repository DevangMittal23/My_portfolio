/**
 * One cohesive, fixed background for the whole site. Replaces the previous
 * per-section stack of gradients/blobs so everything shares a single calm
 * backdrop:
 *   1. deep base colour
 *   2. a faint dot grid that fades out toward the edges (radial vignette mask)
 *   3. one soft, slow "breathing" glow near the top
 *   4. a subtle bottom vignette to seat content
 *
 * Rendered once in the root layout, behind all content.
 */
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-[var(--color-bg)]" />

      {/* Dot grid, masked to fade at the edges */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 78%)",
        }}
      />

      {/* Primary top glow — slow breathe */}
      <div className="site-glow absolute left-1/2 top-[-14rem] h-[42rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_65%)] blur-[40px]" />

      {/* Secondary, dimmer accent to add depth without clutter */}
      <div className="site-glow-2 absolute right-[-10rem] top-[26rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.10),transparent_65%)] blur-[30px]" />

      {/* Bottom vignette */}
      <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </div>
  );
}
