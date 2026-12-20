import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { PROFILE, RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from '../data/portfolio';
import { NeuralOrbCanvas } from './NeuralOrbCanvas';

interface HeroProps {
  onResumeDownloaded: () => void;
}

export function Hero({ onResumeDownloaded }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 overflow-x-clip"
    >
      {/* Subtle layered ambient violet lighting + crisp grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-backdrop opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-8%] w-[460px] h-[460px] rounded-full bg-[#8B5CF6]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[-6%] w-[520px] h-[520px] rounded-full bg-[#A78BFA]/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center py-8 lg:py-4">
          {/* Left column: Editorial typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="font-mono text-xs sm:text-[13px] tracking-[0.26em] text-[#D8B4FE] mb-4">
              {PROFILE.greeting}
            </p>

            <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(2.6rem,6vw,4.9rem)] text-[#F5F3FF] mb-5">
              {PROFILE.fullName}
            </h1>

            <p className="font-display text-xl sm:text-2xl lg:text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.015em] text-gradient-lavender mb-5 max-w-[26ch]">
              {PROFILE.headline}
            </p>

            <p className="text-base sm:text-[17px] leading-[1.68] text-[#B7AEC9] max-w-[54ch] mb-9">
              {PROFILE.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#A78BFA] text-[#100D19] text-sm font-semibold hover:bg-[#D8B4FE] active:scale-[0.98] transition-all duration-200 shadow-[0_10px_34px_-10px_rgba(167,139,250,0.75)] whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={RESUME_PDF_URL}
                download={RESUME_DOWNLOAD_NAME}
                onClick={onResumeDownloaded}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#211B30]/75 border border-[#A78BFA]/30 text-[#F5F3FF] text-sm font-semibold hover:border-[#D8B4FE]/60 hover:bg-[#2A223D] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-[#D8B4FE]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Subtle unboxed academic & identity metadata line */}
            <div className="mt-10 pt-6 border-t border-[#A78BFA]/12 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[13px] text-[#B7AEC9]">
              <span>B.Tech Data Science</span>
              <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
              <span>J D College of Engineering &amp; Management, Nagpur</span>
              <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
              <span className="font-mono tabular-nums text-[#D8B4FE]">Class of 2028</span>
            </div>
          </div>

          {/* Right column: Abstract 3D-inspired lavender glass orb with neural particles */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[430px] lg:min-h-[520px]">
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center animate-float-slow">
              <NeuralOrbCanvas />

              {/* Subtle floating data coordinates around the orb */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col gap-0.5 absolute top-[12%] left-[2%] surface-glass rounded-xl px-3.5 py-2.5 shadow-lg pointer-events-none"
              >
                <span className="text-[10px] font-mono tracking-[0.14em] text-[#A78BFA]">
                  FOCUS
                </span>
                <span className="text-xs font-medium text-[#F5F3FF]">AI / ML &amp; GenAI</span>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col gap-0.5 absolute bottom-[14%] right-[0%] surface-glass rounded-xl px-3.5 py-2.5 shadow-lg pointer-events-none"
              >
                <span className="text-[10px] font-mono tracking-[0.14em] text-[#A78BFA]">
                  FOUNDATION
                </span>
                <span className="text-xs font-medium text-[#F5F3FF]">Data Science · B.Tech</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="relative z-10 flex justify-center pt-2">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="group inline-flex flex-col items-center gap-2 text-[#B7AEC9] hover:text-[#D8B4FE] transition-colors"
        >
          <span className="font-mono text-[10px] tracking-[0.22em]">SCROLL</span>
          <ArrowDown className="w-4 h-4 animate-scroll-bounce text-[#A78BFA]" />
        </a>
      </div>
    </section>
  );
}
