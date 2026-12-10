import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { InitiativeCategory, WelfareInitiative } from '../data/civicProfile';
import { getCivicData } from '../data/getCivicData';
import { getUiStrings } from '../data/uiStrings';

interface WelfareResearchSectionProps {
  onSelectInitiative: (initiative: WelfareInitiative) => void;
}

export function WelfareResearchSection({ onSelectInitiative }: WelfareResearchSectionProps) {
  const [activeFilter, setActiveFilter] = useState<InitiativeCategory>('all');
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);

  const filterOptions: { id: InitiativeCategory; label: string }[] = [
    { id: 'all', label: t.welfare.filters.all },
    { id: 'schools', label: t.welfare.filters.schools },
    { id: 'philanthropy', label: t.welfare.filters.philanthropy },
    { id: 'research', label: t.welfare.filters.research },
  ];

  const filteredInitiatives = useMemo(() => {
    if (activeFilter === 'all') return civic.welfareInitiatives;
    return civic.welfareInitiatives.filter((item) => item.category === activeFilter);
  }, [activeFilter, civic.welfareInitiatives]);

  return (
    <section
      id="work"
      className="border-t border-[#E2DDD2] bg-[#F2EFE8] py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DED8CA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#A62639]">
              {t.welfare.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#13294B] sm:text-4xl text-balance">
              {t.welfare.heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#373D47]">
              {t.welfare.summary}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div
              role="group"
              aria-label={t.welfare.kicker}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E2DDD2] bg-white p-1"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                      isActive
                        ? 'bg-[#1B3B6F] text-white'
                        : 'text-[#464B54] hover:bg-[#F2EFE8] hover:text-[#13294B]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs tabular-nums text-[#545963]">
              {t.welfare.showingCount(
                filteredInitiatives.length,
                civic.welfareInitiatives.length
              )}
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredInitiatives.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectInitiative(item)}
              className="group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#E2DDD2] bg-white text-left transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#1B3B6F]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2DDD2] bg-[#EAE5DA]">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 pb-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#545963]">
                    <span className="font-mono font-semibold text-[#A62639]">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.timeframe}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#13294B] group-hover:text-[#1B3B6F]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#464B54]">{item.summary}</p>
                </div>
              </div>

              <div className="mx-6 mb-6 mt-6 flex items-center justify-between border-t border-[#E2DDD2] pt-4 text-xs font-semibold text-[#1B3B6F]">
                <span className="text-[#85580A]">{item.wardsCovered}</span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  {t.welfare.readDossier}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
