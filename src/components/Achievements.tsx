import { Code2, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
              06. Leadership &amp; Participation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F5F3FF]">
              Milestones &amp; Recognition
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.kind === 'Leadership' ? Users : Code2;
            return (
              <Reveal key={`${item.title}-${item.organization}`} delay={idx * 65}>
                <div className="surface-card h-full rounded-2xl p-6 sm:p-7 flex items-start gap-5">
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/18 border border-[#D8B4FE]/28 text-[#D8B4FE] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-[0.14em] text-[#A78BFA] mb-2">
                      {item.kind}
                    </p>
                    <h3 className="font-display text-lg font-semibold leading-snug text-[#F5F3FF] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-[#D8B4FE]/85 mb-3">
                      {item.organization}
                    </p>
                    <p className="text-sm leading-relaxed text-[#B7AEC9]">
                      {item.description}
                    </p>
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
