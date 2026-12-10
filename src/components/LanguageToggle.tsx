import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'light' | 'dark';
}

export function LanguageToggle({ variant = 'light' }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label="Language selection / भाषा छनोट"
      className={`inline-flex items-center gap-1 rounded-lg border p-1 ${
        isDark
          ? 'border-[#254474] bg-[#0E1F3A]'
          : 'border-[#E2DDD2] bg-white'
      }`}
    >
      <span
        className={`inline-flex items-center gap-1.5 px-2 text-xs font-medium ${
          isDark ? 'text-[#CBD5E1]' : 'text-[#545963]'
        }`}
        aria-hidden="true"
      >
        <Languages className="h-3.5 w-3.5" />
      </span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
          lang === 'en'
            ? isDark
              ? 'bg-[#E5B85B] text-[#13294B]'
              : 'bg-[#1B3B6F] text-white'
            : isDark
              ? 'text-[#CBD5E1] hover:text-white'
              : 'text-[#464B54] hover:text-[#13294B]'
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLang('ne')}
        aria-pressed={lang === 'ne'}
        className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
          lang === 'ne'
            ? isDark
              ? 'bg-[#E5B85B] text-[#13294B]'
              : 'bg-[#1B3B6F] text-white'
            : isDark
              ? 'text-[#CBD5E1] hover:text-white'
              : 'text-[#464B54] hover:text-[#13294B]'
        }`}
      >
        नेपाली
      </button>
    </div>
  );
}
