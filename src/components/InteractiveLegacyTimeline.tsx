import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getCivicData } from '../data/getCivicData';
import { getUiStrings } from '../data/uiStrings';
import { EditorialImage } from './EditorialImage';

export function InteractiveLegacyTimeline() {
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);

  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(civic.careerMilestones[0].id);
  const activeTabRef = useRef<HTMLButtonElement | null>(null);
  const hasInteractedRef = useRef(false);

  const milestones = civic.careerMilestones;
  const activeIndex = Math.max(
    0,
    milestones.findIndex((m) => m.id === activeMilestoneId)
  );
  const activeMilestone = milestones[activeIndex] ?? milestones[0];

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    activeTabRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeMilestoneId]);

  const selectMilestone = (id: string) => {
    hasInteractedRef.current = true;
    setActiveMilestoneId(id);
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      selectMilestone(milestones[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIndex < milestones.length - 1) {
      selectMilestone(milestones[activeIndex + 1].id);
    }
  };

  const handleRailKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const progressPercentage =
    milestones.length > 1
      ? Math.round((activeIndex / (milestones.length - 1)) * 100)
      : 100;

  return (
    <div className="mt-10 rounded-2xl border border-[#E2DDD2] bg-[#FAF8F3] p-6 sm:p-8">
      <div className="border-b border-[#E2DDD2] pb-5">
        <p className="font-mono text-xs font-semibold text-[#A62639]">
          {t.timeline.kicker}
        </p>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#13294B]">
          {t.timeline.heading}
        </h3>
        <p className="mt-1 text-sm text-[#545963]">{t.timeline.subtitle}</p>
      </div>

      {/* Interactive 6-Milestone Year Node Rail */}
      <div className="mt-6 overflow-x-auto pb-2" onKeyDown={handleRailKeyDown}>
        <div
          role="tablist"
          aria-label={t.timeline.heading}
          className="relative flex min-w-max items-center justify-between gap-3 px-1 py-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 left-6 top-1/2 h-px -translate-y-1/2 bg-[#E2DDD2]"
          />

          {milestones.map((milestone, idx) => {
            const isCurrent = milestone.id === activeMilestone.id;
            const isPast = idx < activeIndex;
            return (
              <button
                key={milestone.id}
                ref={isCurrent ? activeTabRef : undefined}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`${milestone.year}: ${milestone.title}`}
                onClick={() => selectMilestone(milestone.id)}
                className={`relative z-10 flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-lg px-4 py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                  isCurrent
                    ? 'bg-[#1B3B6F] text-white shadow-xs'
                    : isPast
                      ? 'border border-[#D5CEBE] bg-[#F2EFE8] text-[#13294B] hover:border-[#A62639]/60'
                      : 'border border-[#E2DDD2] bg-white text-[#464B54] hover:border-[#1B3B6F]/50 hover:text-[#13294B]'
                }`}
              >
                <span className="font-mono text-xs font-semibold tabular-nums">
                  {milestone.year}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Progress Indicator Bar */}
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#EFECE5]" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#1B3B6F] to-[#A62639] transition-transform duration-200"
          style={{ transform: `scaleX(${Math.max(0.08, progressPercentage / 100)})` }}
        />
      </div>

      {/* Active Milestone Stage */}
      <div
        key={activeMilestone.id}
        role="tabpanel"
        aria-live="polite"
        className="mt-7 grid gap-8 border-t border-[#E2DDD2] pt-7 lg:grid-cols-12 animate-panel-in"
      >
        <div className="lg:col-span-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#545963]">
            <span className="font-mono font-semibold tabular-nums text-[#A62639]">
              {t.timeline.milestoneLabel} {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(milestones.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{activeMilestone.eraLabel}</span>
          </div>

          <p className="mt-3 font-mono text-4xl font-semibold tracking-tight tabular-nums text-[#13294B]">
            {activeMilestone.year}
          </p>

          <p className="mt-2 text-sm font-semibold text-[#1B3B6F]">{activeMilestone.role}</p>
          <p className="mt-1 text-xs font-medium text-[#85580A]">
            {t.timeline.focusPrefix} {activeMilestone.focusArea}
          </p>

          <div className="mt-6 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2DDD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#13294B] transition-colors hover:bg-[#F2EFE8] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              {t.timeline.prevBtn}
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex >= milestones.length - 1}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1B3B6F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#13294B] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
            >
              {t.timeline.nextBtn}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-8">
          <div className="grid gap-6 md:grid-cols-12">
            <div className={activeMilestone.imageSrc ? 'md:col-span-7' : 'md:col-span-12'}>
              <h4 className="font-serif text-2xl font-semibold leading-snug text-[#13294B] sm:text-[1.65rem] text-balance">
                {activeMilestone.title}
              </h4>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#2C3038]">
                {activeMilestone.narrative}
              </p>
            </div>

            {activeMilestone.imageSrc && (
              <div className="md:col-span-5">
                <EditorialImage
                  src={activeMilestone.imageSrc}
                  alt={activeMilestone.imageAlt ?? activeMilestone.title}
                  caption={activeMilestone.imageAlt}
                  fallbackTitle={activeMilestone.year}
                  imgClassName="aspect-[4/3] object-top"
                />
              </div>
            )}
          </div>

          <dl className="mt-7 grid gap-4 rounded-xl border border-[#E2DDD2] bg-white p-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                {t.timeline.outcomeHeading}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#15181C]">
                {activeMilestone.outcome}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                {t.timeline.scopeHeading}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#15181C]">
                {activeMilestone.institutionScope}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
