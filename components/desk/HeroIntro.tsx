/**
 * Centered editorial hero intro rendered cleanly ABOVE the interactive desk
 * (zero overlap with the 3D scene on desktop or the 2D desk on mobile).
 */
export function HeroIntro() {
  return (
    <div className="w-full border-b border-border-subtle/70 bg-void/70">
      <div className="studio-container flex flex-col items-center text-center pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
        {/* Small location & discipline badge */}
        <p className="inline-flex items-center rounded-lg border border-border-subtle bg-surface/90 px-4 py-1.5 font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-ink-secondary shadow-sm">
          AI and Data Science Student, Bangalore
        </p>

        {/* Big centered 3-line intro headline */}
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(1.55rem,4.3vw,3.75rem)] font-semibold leading-[1.14] tracking-[-0.03em] text-ink-primary">
          <span className="block">Welcome to JHANVERSE</span>
          <span className="block mt-1">
            My name is <span className="text-lamp">Niranjhan</span>
          </span>
          <span className="block mt-1">I convert ideas into real products</span>
        </h1>

        {/* Focus subtitle */}
        <p className="mt-5 font-sans text-sm sm:text-base md:text-lg font-medium tracking-[0.01em] text-ink-secondary">
          Workflow &amp; Frontend Focused Developer
        </p>
      </div>
    </div>
  );
}
