import { BadgeCheck, BookOpen } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-28 bg-[#191426]/65 border-y border-[#A78BFA]/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
                05. Credentials
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F5F3FF]">
                Learning Never Stops
              </h2>
            </div>
            <p className="text-sm text-[#B7AEC9] font-mono tabular-nums">
              {CERTIFICATIONS.length} completed programs &amp; workshops
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = cert.type === 'Workshop' ? BookOpen : BadgeCheck;
            return (
              <Reveal key={`${cert.title}-${cert.issuer}`} delay={(idx % 6) * 50}>
                <div className="surface-card h-full rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 border border-[#A78BFA]/20 text-[#D8B4FE] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] sm:text-base font-semibold leading-snug text-[#F5F3FF] mb-1.5">
                      {cert.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#B7AEC9]">
                      <span>{cert.issuer}</span>
                      <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
                      <span className="text-[#A78BFA]">{cert.type}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
