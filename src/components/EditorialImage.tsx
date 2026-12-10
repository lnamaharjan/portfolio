import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  figureNumber,
  className = '',
  imgClassName = '',
  fallbackTitle = 'Archival Visual',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div className="relative w-full overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#EAE5DA]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`block w-full object-cover ${imgClassName}`}
          />
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F2EFE8] via-[#EAE5DA] to-[#DED8CA] p-8 text-center ${imgClassName}`}
          >
            <BookOpen className="h-8 w-8 text-[#1B3B6F]/75" strokeWidth={1.5} />
            <p className="font-serif text-base font-medium text-[#13294B]">{fallbackTitle}</p>
            <p className="max-w-xs text-xs text-[#545963]">{alt}</p>
          </div>
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 text-xs leading-relaxed text-[#545963]">
          {figureNumber && (
            <span className="font-mono text-[11px] font-semibold tracking-wide text-[#A62639]">
              {figureNumber}
            </span>
          )}
          {caption && <span className="font-serif italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
