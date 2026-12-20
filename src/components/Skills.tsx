import { useState } from 'react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FlaskConical,
  GitBranch,
  Layers,
  LineChart,
  PieChart,
  Server,
  Sparkles,
  Table2,
  Terminal,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategoryId } from '../data/portfolio';
import { Reveal } from './Reveal';

const CATEGORY_ICON_MAP = {
  programming: Code2,
  'data-science': FlaskConical,
  'data-analytics': BarChart3,
  database: Database,
  'ai-development': BrainCircuit,
} as const;

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  Python: Terminal,
  C: Code2,
  'C++': Cpu,
  OOP: Layers,
  Pandas: Table2,
  NumPy: GitBranch,
  Matplotlib: LineChart,
  'Advanced Excel': FileSpreadsheet,
  'Power BI': BarChart3,
  Tableau: PieChart,
  'Data Visualization': LineChart,
  SQL: Database,
  MySQL: Server,
  'Machine Learning': BrainCircuit,
  'Generative AI': Sparkles,
  Flask: FlaskConical,
  FastAPI: Zap,
  React: Layers,
  TypeScript: Code2,
};

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'programming', label: 'Programming' },
  { id: 'data-science', label: 'Data Science' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'database', label: 'Database' },
  { id: 'ai-development', label: 'AI & Development' },
];

export function Skills() {
  const [selected, setSelected] = useState<SkillCategoryId>('all');

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
                02. Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F5F3FF]">
                My Technical Universe
              </h2>
            </div>

            {/* Interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#191426] border border-[#A78BFA]/14"
            >
              {FILTER_TABS.map((tab) => {
                const active = selected === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#A78BFA] text-[#100D19] font-semibold shadow-sm'
                        : 'text-[#B7AEC9] hover:text-[#F5F3FF] hover:bg-[#211B30]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-3xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id];
            const isWide = selected === 'all' && category.id === 'ai-development';

            return (
              <Reveal
                key={category.id}
                delay={idx * 60}
                className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <div className="surface-card h-full rounded-2xl p-6 sm:p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/16 border border-[#A78BFA]/22 flex items-center justify-center text-[#D8B4FE] shrink-0">
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F3FF]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#B7AEC9] tabular-nums shrink-0 pt-1">
                      {category.skills.length} tools
                    </span>
                  </div>

                  <p className="text-sm text-[#B7AEC9] leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Skill items grid — NO proficiency percentages */}
                  <div
                    className={`mt-auto grid gap-3 ${
                      isWide || visibleCategories.length === 1
                        ? 'grid-cols-2 sm:grid-cols-3'
                        : 'grid-cols-2'
                    }`}
                  >
                    {category.skills.map((skill) => {
                      const SkillIcon = SKILL_ICON_MAP[skill] || Code2;
                      return (
                        <div
                          key={skill}
                          className="group/item flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-[#191426]/85 border border-[#A78BFA]/10 hover:border-[#D8B4FE]/38 hover:bg-[#28203B] transition-all duration-200"
                        >
                          <SkillIcon className="w-4 h-4 text-[#A78BFA] group-hover/item:text-[#D8B4FE] shrink-0 transition-colors" />
                          <span className="text-[13px] sm:text-sm font-medium text-[#F5F3FF] truncate">
                            {skill}
                          </span>
                        </div>
                      );
                    })}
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
