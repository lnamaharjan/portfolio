import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { WelfareInitiative } from '../data/civicProfile';
import { getUiStrings } from '../data/uiStrings';
import { EditorialImage } from './EditorialImage';

interface InitiativeModalProps {
  initiative: WelfareInitiative | null;
  onClose: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
}

export function InitiativeModal({
  initiative,
  onClose,
  hasPrev = false,
  hasNext = false,
  onPrev,
  onNext,
}: InitiativeModalProps) {
  const { lang } = useLanguage();
  const t = getUiStrings(lang);

  useEffect(() => {
    if (!initiative) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [initiative, onClose, hasPrev, hasNext, onPrev, onNext]);

  if (!initiative) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#13294B]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="initiative-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2DDD2] bg-[#FAF8F3] p-6 shadow-xl sm:p-8 animate-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2DDD2] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#545963]">
              <span className="font-mono font-semibold text-[#A62639]">
                {t.modal.dossierLabel} {initiative.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{initiative.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{initiative.timeframe}</span>
            </div>
            <h3
              id="initiative-modal-title"
              className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#13294B] text-balance"
            >
              {initiative.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.closeAria}
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#E2DDD2] bg-white text-[#464B54] transition-colors hover:text-[#13294B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          <EditorialImage
            src={initiative.imageSrc}
            alt={initiative.imageAlt}
            caption={initiative.imageAlt}
            fallbackTitle={initiative.title}
            imgClassName="aspect-[16/10] object-top"
          />
        </div>

        <div className="mt-6 space-y-6 text-[15px] leading-relaxed text-[#2C3038]">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
              {t.modal.overview}
            </h4>
            <p className="mt-2">{initiative.summary}</p>
          </div>

          <div className="grid gap-6 border-t border-[#E2DDD2] pt-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                {t.modal.method}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#373D47]">
                {initiative.methodology}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#545963]">
                {t.modal.outcome}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#373D47]">
                {initiative.communityImpact}
              </p>
            </div>
          </div>

          <dl className="grid gap-4 rounded-xl border border-[#E2DDD2] bg-[#F2EFE8] p-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-[#545963]">{t.modal.scope}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#13294B]">{initiative.scope}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#545963]">{t.modal.coverage}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#13294B]">
                {initiative.wardsCovered}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DDD2] pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={onPrev}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-[#E2DDD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#13294B] transition-colors hover:bg-[#F2EFE8] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {t.modal.prevDossier}
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={onNext}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-[#E2DDD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#13294B] transition-colors hover:bg-[#F2EFE8] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
            >
              {t.modal.nextDossier}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] cursor-pointer rounded-lg bg-[#1B3B6F] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#13294B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
          >
            {t.modal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
