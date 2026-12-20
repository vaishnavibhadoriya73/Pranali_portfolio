import { GraduationCap, Building2, Calendar, Award, Compass } from 'lucide-react';
import { ABOUT_INFO_CARDS, PROFILE } from '../data/portfolio';
import { CuriosityVisual } from './CuriosityVisual';
import { Reveal } from './Reveal';

const CARD_ICONS = [GraduationCap, Building2, Calendar, Award, Compass];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 bg-[#191426]/65 border-y border-[#A78BFA]/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
            01. Profile
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F5F3FF] mb-12">
            A Little About Me
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Bio + 5 structured info cards */}
          <div className="lg:col-span-7 flex flex-col gap-9">
            <Reveal delay={60}>
              <p className="text-base sm:text-lg leading-[1.78] text-[#D8D0E6] max-w-[62ch]">
                {PROFILE.aboutBio}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.72] text-[#B7AEC9] max-w-[62ch]">
                {PROFILE.objective}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_INFO_CARDS.map((card, idx) => {
                  const Icon = CARD_ICONS[idx] || Compass;
                  const isWide = idx === ABOUT_INFO_CARDS.length - 1 || idx === 1;
                  return (
                    <div
                      key={card.label}
                      className={`surface-card rounded-2xl p-5 flex items-start gap-4 ${
                        isWide && idx === ABOUT_INFO_CARDS.length - 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/16 border border-[#A78BFA]/20 flex items-center justify-center shrink-0 text-[#D8B4FE]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono tracking-[0.12em] text-[#A78BFA] mb-1">
                          {card.label}
                        </p>
                        <p className="text-[15px] sm:text-base font-medium text-[#F5F3FF] leading-snug tabular-nums">
                          {card.value}
                        </p>
                        {card.detail && (
                          <p className="text-xs text-[#B7AEC9] mt-0.5">{card.detail}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right: Creative visual element */}
          <div className="lg:col-span-5">
            <Reveal delay={160}>
              <CuriosityVisual />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
