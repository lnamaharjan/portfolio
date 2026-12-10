import { useState, type KeyboardEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HERO_ASSETS } from '../data/civicProfile';
import { getCivicData } from '../data/getCivicData';
import { getUiStrings } from '../data/uiStrings';
import { EditorialImage } from './EditorialImage';

type CvTabId = 'academic' | 'leadership';

const TAB_ORDER: CvTabId[] = ['academic', 'leadership'];

export function LegacyChronicle() {
  const [activeCvTab, setActiveCvTab] = useState<CvTabId>('academic');
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ORDER.indexOf(activeCvTab);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveCvTab(TAB_ORDER[(idx + 1) % TAB_ORDER.length]);
    }
  };

  return (
    <section id="about" className="border-t border-[#E2DDD2] bg-[#FAF8F3] py-20 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#A62639]">
            {t.legacy.kicker}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#13294B] sm:text-4xl text-balance">
            {t.legacy.heading}
          </h2>
        </div>

        {/* Editorial Biography & Campus Photograph */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p
              className={`text-[15.5px] leading-[1.78] text-[#2C3038] ${
                lang === 'en'
                  ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#A62639]'
                  : ''
              }`}
            >
              {t.legacy.intro1}
            </p>
            <p className="mt-5 text-[15.5px] leading-[1.78] text-[#373D47]">
              {t.legacy.intro2}
            </p>

            {/* Hairline-separated Pull Quote */}
            <blockquote className="mt-8 border-y border-[#CFC7B6] py-6">
              <p className="font-serif text-xl italic leading-relaxed text-[#13294B]">
                {t.legacy.quote}
              </p>
              <footer className="mt-3 text-xs font-medium text-[#85580A]">
                {t.legacy.quoteBy}
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <EditorialImage
              src={HERO_ASSETS.campus}
              alt={t.legacy.campusAlt}
              figureNumber={t.legacy.campusFig}
              caption={t.legacy.campusCaption}
              fallbackTitle={t.legacy.campusFallback}
              imgClassName="aspect-[4/3]"
            />
          </div>
        </div>

        {/* Streamlined 2-Tab Curriculum Vitae */}
        <div className="mt-14 rounded-2xl border border-[#E2DDD2] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold text-[#A62639]">
                {t.legacy.cvKicker}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#13294B]">
                {t.legacy.cvHeading}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label={t.legacy.cvHeading}
              onKeyDown={handleTabKeyDown}
              className="inline-flex flex-wrap gap-1.5 rounded-lg bg-[#F2EFE8] p-1 self-start lg:self-auto"
            >
              {[
                { id: 'academic', label: t.legacy.cvTabs.academic },
                { id: 'leadership', label: t.legacy.cvTabs.leadership },
              ].map((tab) => {
                const isSelected = activeCvTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`cv-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`cv-panel-${tab.id}`}
                    onClick={() => setActiveCvTab(tab.id as CvTabId)}
                    className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                      isSelected
                        ? 'bg-[#1B3B6F] text-white shadow-xs'
                        : 'text-[#464B54] hover:text-[#13294B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeCvTab === 'academic' && (
            <div
              id="cv-panel-academic"
              role="tabpanel"
              aria-labelledby="cv-tab-academic"
              className="mt-6 grid gap-8 lg:grid-cols-12 animate-panel-in"
            >
              <div className="overflow-x-auto lg:col-span-8">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                  {t.legacy.degreesHeading}
                </h4>
                <table className="mt-3 w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2DDD2] text-xs font-semibold uppercase tracking-wider text-[#545963]">
                      <th className="py-2.5 pr-4">{t.legacy.colYear}</th>
                      <th className="py-2.5 pr-4">{t.legacy.colDegree}</th>
                      <th className="py-2.5 pr-4">{t.legacy.colInstitution}</th>
                      <th className="py-2.5">{t.legacy.colMajor}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD2]">
                    {civic.academicQualifications.map((item) => (
                      <tr key={item.sn} className="align-top transition-colors hover:bg-[#FAF8F3]">
                        <td className="py-3 pr-4 font-mono text-xs font-semibold tabular-nums text-[#A62639] whitespace-nowrap">
                          {item.year}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-[#13294B]">{item.degree}</td>
                        <td className="py-3 pr-4 text-[#373D47]">{item.institution}</td>
                        <td className="py-3 text-[#464B54]">{item.major}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                  {t.legacy.trainingsHeading}
                </h4>
                <ul className="mt-3 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2]">
                  {civic.trainingsAttended.map((training) => (
                    <li key={training.sn} className="py-3">
                      <p className="text-sm font-semibold text-[#13294B]">{training.title}</p>
                      <p className="mt-0.5 text-xs text-[#464B54]">{training.organizer}</p>
                      <p className="mt-0.5 font-mono text-xs font-medium text-[#85580A]">
                        {training.duration}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeCvTab === 'leadership' && (
            <div
              id="cv-panel-leadership"
              role="tabpanel"
              aria-labelledby="cv-tab-leadership"
              className="mt-6 grid gap-8 md:grid-cols-2 animate-panel-in"
            >
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1B3B6F]">
                  {t.legacy.eduRolesHeading}
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#373D47]">
                  {civic.experienceRoles.educationLeadership.map((role) => (
                    <li
                      key={role}
                      className="flex items-start gap-2.5 border-b border-[#F2EFE8] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B6F]"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A62639]">
                  {t.legacy.civicRolesHeading}
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#373D47]">
                  {civic.experienceRoles.civicAndHumanitarian.map((role) => (
                    <li
                      key={role}
                      className="flex items-start gap-2.5 border-b border-[#F2EFE8] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A62639]"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
