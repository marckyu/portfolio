/**
 * Quiet backdrop layer. Replaces the old blurred, cursor-following colour
 * blobs with the same circular radial gradient used by the page background,
 * so loading states fade the page in smoothly without any neon glow.
 */
export default function BackgroundShapes({ isLoading = false }: { isLoading?: boolean }) {
  return (
    <div
      aria-hidden
      className="app-bg pointer-events-none fixed inset-0 -z-10 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.33,1,0.68,1)]"
      style={{ opacity: isLoading ? 0.6 : 1 }}
    />
  );
}
