import { BarChart3, GraduationCap, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { Reveal } from './Reveal';

const EXPERIENCE_ICONS = {
  analytics: BarChart3,
  prompt: Sparkles,
  college: GraduationCap,
} as const;

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
              04. Internships &amp; Training
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F5F3FF]">
              My Learning Journey
            </h2>
          </div>
        </Reveal>

        <div className="relative max-w-4xl">
          {/* Vertical lavender gradient timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#D8B4FE]/65 via-[#A78BFA]/35 to-[#8B5CF6]/10"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((item, idx) => {
              const Icon = EXPERIENCE_ICONS[item.icon];
              return (
                <Reveal key={item.id} delay={idx * 90}>
                  <div className="relative pl-14 sm:pl-20">
                    {/* Timeline icon node */}
                    <div className="absolute left-0 sm:left-1 top-1 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#211B30] border border-[#A78BFA]/45 text-[#D8B4FE] flex items-center justify-center shadow-[0_0_24px_-8px_rgba(167,139,250,0.75)]">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="surface-card rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#D8B4FE] mb-2">
                        <span>{item.organization}</span>
                        <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
                        <span className="text-[#B7AEC9]">{item.mode}</span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F3FF] mb-3">
                        {item.role}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#D8D0E6] mb-4">
                        {item.summary}
                      </p>

                      <ul className="space-y-2">
                        {item.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-sm text-[#B7AEC9] leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A78BFA] shrink-0"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
