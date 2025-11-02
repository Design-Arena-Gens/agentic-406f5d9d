export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-[var(--spacing-container)] pb-16 text-sm text-white/55">
      <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.02] px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-lg font-semibold text-white">Supergrow</span>
          <p className="max-w-md text-sm text-white/55">
            The modern growth engine for LinkedIn creators. Convert every
            impression into pipeline, revenue, and partnerships.
          </p>
        </div>
        <div className="flex gap-6 text-xs uppercase tracking-[0.3em] text-white/40">
          <a href="#platform" className="hover:text-white">
            Platform
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <a href="#testimonials" className="hover:text-white">
            Stories
          </a>
          <a href="#demo" className="hover:text-white">
            Demo
          </a>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/35 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} Supergrow Labs Inc.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">
            Privacy
          </a>
          <a href="#" className="hover:text-white">
            Terms
          </a>
          <a href="#" className="hover:text-white">
            Security
          </a>
        </div>
      </div>
    </footer>
  );
}

