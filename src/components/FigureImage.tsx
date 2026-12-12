import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface FigureImageProps {
  src?: string;
  alt: string;
  caption?: string;
  title: string;
  aspectClass?: string;
  className?: string;
}

export function FigureImage({
  src,
  alt,
  caption,
  title,
  aspectClass = 'aspect-[16/9]',
  className = '',
}: FigureImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`w-full ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-paper-tint border border-rule ${aspectClass}`}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-paper-soft to-paper-tint">
            <BookOpen className="w-7 h-7 text-ink-subtle mb-3" strokeWidth={1.5} />
            <p className="font-serif text-sm text-ink-muted max-w-xs leading-snug">
              {title}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-ink-muted leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
