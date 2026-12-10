import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { EditorialImage } from './components/EditorialImage';
import { LegacyChronicle } from './components/LegacyChronicle';
import { AchievementsSection } from './components/AchievementsSection';
import { WelfareResearchSection } from './components/WelfareResearchSection';
import { GalleryTestimonialsSection } from './components/GalleryTestimonialsSection';
import { TownHallSection } from './components/TownHallSection';
import { InitiativeModal } from './components/InitiativeModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageToggle } from './components/LanguageToggle';
import { useLanguage } from './context/LanguageContext';
import { HERO_ASSETS, type WelfareInitiative } from './data/civicProfile';
import { getCivicData } from './data/getCivicData';
import { getUiStrings } from './data/uiStrings';

const METRIC_ANCHORS = ['#about', '#impact', '#impact', '#impact'] as const;

export default function App() {
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);
  const [selectedInitiativeId, setSelectedInitiativeId] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const selectedIndex =
    selectedInitiativeId !== null
      ? civic.welfareInitiatives.findIndex((item) => item.id === selectedInitiativeId)
      : -1;
  const selectedInitiative = selectedIndex >= 0 ? civic.welfareInitiatives[selectedIndex] : null;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 640);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectInitiative = (initiative: WelfareInitiative) => {
    setSelectedInitiativeId(initiative.id);
  };

  const handlePrevInitiative = () => {
    if (selectedIndex > 0) {
      setSelectedInitiativeId(civic.welfareInitiatives[selectedIndex - 1].id);
    }
  };

  const handleNextInitiative = () => {
    if (selectedIndex >= 0 && selectedIndex < civic.welfareInitiatives.length - 1) {
      setSelectedInitiativeId(civic.welfareInitiatives[selectedIndex + 1].id);
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const input = document.getElementById('resident-name');
      if (input) {
        window.setTimeout(() => input.focus({ preventScroll: true }), 450);
      }
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F3] text-[#15181C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#13294B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {t.a11y.skipToContent}
      </a>

      <Header onOpenConsultation={scrollToContact} />

      <ErrorBoundary>
        <main id="main-content">
          {/* Hero Split */}
          <section className="bg-gradient-to-b from-[#F2EEE4] via-[#FAF8F3] to-[#FAF8F3]">
            <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12">
              {/* Hero Utility Row with Language Switcher */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DED8CA]/70 pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#545963]">
                  <span>{t.hero.eyebrowLeft}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#A62639]">
                    {t.hero.eyebrowRight}
                  </span>
                </div>
                <LanguageToggle />
              </div>

              <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Portfolio Identity, Bio & Actions */}
                <div className="flex flex-col justify-center lg:col-span-7">
                  <h1 className="font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-[#13294B] sm:text-5xl lg:text-[3.35rem] text-balance">
                    {t.hero.name}
                  </h1>

                  <p className="mt-3 font-serif text-xl font-medium leading-snug text-[#1B3B6F] sm:text-2xl text-balance">
                    {t.hero.tagline}
                  </p>

                  <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-[#373D47]">
                    {t.hero.summary}
                  </p>

                  {/* Roles Summary */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#DED8CA] pt-5 text-xs font-medium text-[#464B54]">
                    {t.hero.roles.map((role, index) => (
                      <span key={role} className="inline-flex items-center gap-2.5">
                        {index > 0 && (
                          <span aria-hidden="true" className="text-[#A62639]">
                            ·
                          </span>
                        )}
                        <span>{role}</span>
                      </span>
                    ))}
                  </div>

                  {/* Primary + Secondary Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <a
                      href="#work"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1B3B6F] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#13294B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
                    >
                      {t.hero.ctaPrimary}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#about"
                      className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#13294B] underline decoration-[#A62639]/55 underline-offset-4 transition-colors hover:text-[#A62639] hover:decoration-[#A62639] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F]"
                    >
                      {t.hero.ctaSecondary}
                    </a>
                  </div>
                </div>

                {/* Right Column: Portrait */}
                <div className="flex flex-col lg:col-span-5">
                  <EditorialImage
                    src={HERO_ASSETS.portrait}
                    alt={t.hero.portraitAlt}
                    figureNumber={t.hero.portraitFig}
                    caption={t.hero.portraitCaption}
                    fallbackTitle={t.hero.name}
                    className="h-full"
                    imgClassName="aspect-[4/5] object-top lg:h-full lg:min-h-[460px]"
                  />
                </div>
              </div>

              {/* 4-Column Career Snapshot Band */}
              <div className="mt-14 grid grid-cols-1 divide-y divide-[#254474] overflow-hidden rounded-2xl border border-[#254474] bg-[#13294B] text-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {civic.keyMetrics.map((item, idx) => (
                  <a
                    key={item.figure}
                    href={METRIC_ANCHORS[idx] ?? '#impact'}
                    className={`group block p-6 transition-colors duration-150 hover:bg-[#193560] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E5B85B] ${
                      idx < 2 ? 'sm:border-b sm:border-[#254474] lg:border-b-0' : ''
                    } ${idx % 2 === 0 ? 'sm:border-r sm:border-[#254474] lg:border-r-0' : ''}`}
                  >
                    <p className="font-mono text-2xl font-semibold tabular-nums text-[#E5B85B]">
                      {item.figure}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white group-hover:underline group-hover:decoration-[#E5B85B]/70 group-hover:underline-offset-4">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">{item.context}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 01. About & Curriculum Vitae */}
          <LegacyChronicle />

          {/* 02. Career Impact, Timeline, Growth & Honors */}
          <AchievementsSection />

          {/* 03. Selected Work & Case Studies */}
          <WelfareResearchSection onSelectInitiative={handleSelectInitiative} />

          {/* 04. Visual Archive & Endorsements */}
          <GalleryTestimonialsSection />

          {/* 05. Contact & Direct Inquiries */}
          <TownHallSection />
        </main>

        {/* Footer */}
        <footer className="border-t border-[#254474] bg-[#13294B] py-12 text-white">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div>
              <p className="font-serif text-lg font-semibold text-white">
                {t.footer.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                {t.footer.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <nav
                aria-label="Footer Navigation"
                className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#CBD5E1]"
              >
                <a href="#about" className="hover:text-[#E5B85B] whitespace-nowrap">
                  {t.nav.about}
                </a>
                <a href="#impact" className="hover:text-[#E5B85B] whitespace-nowrap">
                  {t.nav.impact}
                </a>
                <a href="#work" className="hover:text-[#E5B85B] whitespace-nowrap">
                  {t.nav.work}
                </a>
                <a href="#gallery" className="hover:text-[#E5B85B] whitespace-nowrap">
                  {t.nav.gallery}
                </a>
                <a href="#contact" className="hover:text-[#E5B85B] whitespace-nowrap">
                  {t.nav.contact}
                </a>
              </nav>

              <LanguageToggle variant="dark" />
            </div>
          </div>
        </footer>

        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t.a11y.backToTop}
            className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#254474] bg-[#13294B] text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1B3B6F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B85B]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <InitiativeModal
          initiative={selectedInitiative}
          onClose={() => setSelectedInitiativeId(null)}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex >= 0 && selectedIndex < civic.welfareInitiatives.length - 1}
          onPrev={handlePrevInitiative}
          onNext={handleNextInitiative}
        />
      </ErrorBoundary>
    </div>
  );
}
