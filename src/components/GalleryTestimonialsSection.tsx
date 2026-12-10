import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { GalleryCategory } from '../data/civicProfile';
import { getCivicData } from '../data/getCivicData';
import { getUiStrings } from '../data/uiStrings';
import { EditorialImage } from './EditorialImage';

export function GalleryTestimonialsSection() {
  const { lang } = useLanguage();
  const t = getUiStrings(lang);
  const civic = getCivicData(lang);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);

  const galleryFilters: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'history', label: t.gallery.filters.history },
    { id: 'campus', label: t.gallery.filters.campus },
    { id: 'welfare', label: t.gallery.filters.welfare },
    { id: 'recognition', label: t.gallery.filters.recognition },
  ];

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return civic.galleryPhotos;
    return civic.galleryPhotos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, civic.galleryPhotos]);

  const activePhotoIndex = activePhotoId
    ? filteredPhotos.findIndex((p) => p.id === activePhotoId)
    : -1;
  const activePhoto = activePhotoIndex >= 0 ? filteredPhotos[activePhotoIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhotoId(null);
      } else if (e.key === 'ArrowRight' && activePhotoIndex < filteredPhotos.length - 1) {
        setActivePhotoId(filteredPhotos[activePhotoIndex + 1].id);
      } else if (e.key === 'ArrowLeft' && activePhotoIndex > 0) {
        setActivePhotoId(filteredPhotos[activePhotoIndex - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhoto, activePhotoIndex, filteredPhotos]);

  return (
    <section
      id="gallery"
      className="border-t border-[#E2DDD2] bg-white py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Curated Category Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DDD2] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#A62639]">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#13294B] sm:text-4xl text-balance">
              {t.gallery.heading}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              role="group"
              aria-label={t.gallery.kicker}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E2DDD2] bg-[#FAF8F3] p-1"
            >
              {galleryFilters.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveCategory(filter.id)}
                    className={`min-h-[38px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                      isSelected
                        ? 'bg-[#1B3B6F] text-white'
                        : 'text-[#464B54] hover:bg-[#F2EFE8] hover:text-[#13294B]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs tabular-nums text-[#545963]">
              {t.gallery.showingSummary(filteredPhotos.length, civic.galleryPhotos.length)}
            </span>
          </div>
        </div>

        {/* Balanced 4-Column Portfolio Archive Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhotoId(photo.id)}
              className="group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F]"
            >
              <div className="relative w-full overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#EAE5DA]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#13294B]/80 text-white opacity-90 transition-opacity group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-[#545963]">
                <span className="font-mono font-semibold text-[#A62639]">
                  {photo.figureNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{photo.categoryLabel}</span>
              </div>
              <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-[#13294B] group-hover:text-[#1B3B6F]">
                {photo.title}
              </h3>
            </button>
          ))}
        </div>

        {/* Testimonials from Alumni, Fellow Educators & Community Leaders */}
        <div className="mt-16 border-t border-[#E2DDD2] pt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-serif text-2xl font-semibold text-[#13294B]">
              {t.gallery.testimonialsHeading}
            </h3>
            <p className="text-xs text-[#545963]">{t.gallery.testimonialsNote}</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {civic.communityPerspectives.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2DDD2] border-t-2 border-t-[#1B3B6F] bg-[#FAF8F3] p-6"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#85580A]">
                    {civic.formatRelation(item.relation)}
                  </p>
                  <blockquote className="mt-3 font-serif text-[16px] italic leading-relaxed text-[#13294B]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#E2DDD2] pt-4 text-xs leading-relaxed text-[#545963]">
                  <p className="font-semibold text-[#13294B]">{item.person}</p>
                  <p>{item.role}</p>
                  <p className="mt-0.5 text-[#464B54]">{item.wardOrInstitution}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-photo-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#13294B]/80 p-4 backdrop-blur-[2px]"
          onClick={() => setActivePhotoId(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2DDD2] bg-[#FAF8F3] p-4 shadow-2xl sm:p-6 animate-panel-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#545963]">
                  <span className="font-mono font-semibold text-[#A62639]">
                    {activePhoto.figureNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhoto.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhoto.eventContext}</span>
                </div>
                <h3
                  id="lightbox-photo-title"
                  className="mt-1 font-serif text-xl font-semibold text-[#13294B]"
                >
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoId(null)}
                aria-label={t.gallery.closeLightbox}
                className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#E2DDD2] bg-white text-[#13294B] transition-colors hover:bg-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <EditorialImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              caption={activePhoto.caption}
              fallbackTitle={activePhoto.title}
              imgClassName="max-h-[60vh] object-contain bg-[#13294B]/5"
            />

            <div className="mt-5 flex items-center justify-between border-t border-[#E2DDD2] pt-4">
              <button
                type="button"
                disabled={activePhotoIndex <= 0}
                onClick={() =>
                  activePhotoIndex > 0 && setActivePhotoId(filteredPhotos[activePhotoIndex - 1].id)
                }
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2DDD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#13294B] transition-colors hover:bg-[#F2EFE8] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {t.gallery.prevPhoto}
              </button>

              <span className="font-mono text-xs tabular-nums text-[#545963]">
                {activePhotoIndex + 1} / {filteredPhotos.length}
              </span>

              <button
                type="button"
                disabled={activePhotoIndex >= filteredPhotos.length - 1}
                onClick={() =>
                  activePhotoIndex < filteredPhotos.length - 1 &&
                  setActivePhotoId(filteredPhotos[activePhotoIndex + 1].id)
                }
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1B3B6F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#13294B] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
              >
                {t.gallery.nextPhoto}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
