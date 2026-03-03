export function WelcomePage() {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .anim-up-0 { animation: fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.05s both; }
        .anim-up-1 { animation: fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.20s both; }
        .anim-up-2 { animation: fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s both; }
        .anim-up-3 { animation: fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.50s both; }
        .anim-in-4 { animation: fadeIn 1.2s cubic-bezier(0.16,1,0.3,1) 0.55s both; }
      `}</style>

      <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#080808] text-stone-100">

        {/* Ambient glow */}
        <div className="pointer-events-none absolute left-[35%] top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,240,58,0.06)_0%,transparent_65%)]" />

        {/* Subtle grid lines */}
        <div className="absolute bottom-0 left-1/2 top-0 w-px bg-white/[0.03]" />
        <div className="absolute left-0 right-0 top-2/3 h-px bg-white/[0.03]" />

        {/* Header */}
        <header className="anim-up-0 relative z-10 flex items-center justify-between px-14 py-8">
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9F03A] shadow-[0_0_16px_rgba(201,240,58,0.6)]" />
            <span className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#C9F03A]">
              Astro Template
            </span>
          </div>
          <nav className="flex gap-10">
            <a href="#" className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/30 transition-colors hover:text-white/70">
              Docs
            </a>
            <a href="#" className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/30 transition-colors hover:text-white/70">
              GitHub
            </a>
          </nav>
        </header>

        {/* Main — two columns */}
        <main className="relative z-10 grid flex-1 grid-cols-2 items-center gap-8 px-14 py-20 max-[680px]:grid-cols-1">

          {/* Left — content */}
          <div className="flex flex-col gap-10">

            <div className="anim-up-1">
              <div className="mb-10 flex items-center gap-4">
                <div className="h-px w-10 bg-white/25" />
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/30">
                  v1.0 — Ready to build
                </span>
              </div>
              <h1 className="m-0 font-serif text-[clamp(4.5rem,8.5vw,8rem)] font-normal leading-[0.92] tracking-[-0.025em]">
                Something
                <br />
                <em className="not-italic text-[#C9F03A] [font-style:italic]">great</em>
                <br />
                starts here.
              </h1>
            </div>

            <div className="anim-up-2 h-px w-full bg-white/10" />

            <div className="anim-up-3 flex flex-col gap-8">
              <p className="m-0 max-w-[36ch] text-sm leading-[1.75] text-white/40">
                A clean slate. Build exactly what you imagine — with Astro, React, and Tailwind CSS already wired up.
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <button className="inline-flex cursor-pointer items-center gap-3 rounded-none border-0 bg-[#C9F03A] px-7 py-3.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#080808] transition-all duration-200 hover:translate-x-1 hover:bg-[#d5f557]">
                  Get started
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M1 6h10M7 1.5 11.5 6 7 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/20">
                  astro · react · tailwind
                </span>
              </div>
            </div>
          </div>

          {/* Right — decorative geometry */}
          <div className="anim-in-4 relative flex min-h-[350px] items-center justify-center max-[680px]:hidden">

            {/* Ghost numeral */}
            <span className="pointer-events-none absolute right-[-1rem] top-1/2 -translate-y-1/2 select-none font-serif text-[clamp(9rem,18vw,17rem)] font-normal leading-none text-white/[0.025]">
              01
            </span>

            {/* Concentric rings */}
            <div className="absolute left-1/2 top-1/2 h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(201,240,58,0.13)]" />
            <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />

            {/* Center dot */}
            <div className="h-2 w-2 rounded-full bg-[#C9F03A] shadow-[0_0_22px_rgba(201,240,58,0.55)]" />

            {/* Vertical label */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[0.58rem] font-semibold uppercase tracking-[0.3em] text-white/20 [writing-mode:vertical-lr]">
              Build · Create · Launch
            </span>
          </div>
        </main>

        {/* Footer */}
        <footer className="anim-up-0 relative z-10 flex items-center justify-between border-t border-white/[0.06] px-14 py-5">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/15">© 2026</span>
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/15">Made with Astro</span>
        </footer>
      </div>
    </>
  );
}
