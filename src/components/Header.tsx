import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiStrings } from '../data/uiStrings';
import { LanguageToggle } from './LanguageToggle';

interface HeaderProps {
  onOpenConsultation: () => void;
}

const SECTION_IDS = ['about', 'impact', 'work', 'gallery', 'contact'] as const;

export function Header({ onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { lang } = useLanguage();
  const t = getUiStrings(lang);

  const navLinks = [
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'impact', label: t.nav.impact, href: '#impact' },
    { id: 'work', label: t.nav.work, href: '#work' },
    { id: 'gallery', label: t.nav.gallery, href: '#gallery' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setScrollProgress(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD2] bg-[#FAF8F3]/95 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#13294B] via-[#1B3B6F] to-[#A62639]"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-[#13294B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F]"
        >
          {t.brandName}
        </a>

        {/* Zone 2: 5 clean single-line text navigation links with ScrollSpy indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F] ${
                  isActive
                    ? 'font-semibold text-[#13294B]'
                    : 'text-[#464B54] hover:text-[#13294B]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#A62639] transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden min-h-[40px] cursor-pointer items-center justify-center rounded-lg bg-[#1B3B6F] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#13294B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] sm:inline-flex"
          >
            {t.nav.contactCta}
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#E2DDD2] bg-white text-[#13294B] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress indicator */}
      <div className="h-[2px] w-full overflow-hidden bg-transparent" aria-hidden="true">
        <div
          className="h-full w-full origin-left bg-[#A62639]/75 transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2DDD2] bg-[#FAF8F3] px-4 py-4 md:hidden animate-panel-in">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium transition-colors hover:bg-[#F2EFE8] ${
                    isActive ? 'bg-[#F2EFE8] font-semibold text-[#13294B]' : 'text-[#15181C]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A62639]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="mt-2 flex items-center justify-between border-t border-[#E2DDD2] pt-3">
              <span className="text-xs font-medium text-[#545963]">{t.nav.languageLabel}</span>
              <LanguageToggle />
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#1B3B6F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#13294B]"
            >
              {t.nav.contactCta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
