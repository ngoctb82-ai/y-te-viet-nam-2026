import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialMediaProps {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  aspectClass?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialMedia({
  src,
  alt,
  figureNumber,
  caption,
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  priority = false,
}: EditorialMediaProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden bg-[#F4F7F8] border border-[#DCE4E8] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover object-center ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4F7F8]">
            <ImageOff className="w-6 h-6 text-[#5E6D7B] mb-2" aria-hidden="true" />
            <p className="text-sm font-medium text-[#465563]">{figureNumber}</p>
            <p className="text-xs text-[#5E6D7B] mt-1 max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] leading-relaxed text-[#5E6D7B]">
        <span className="font-mono text-[11px] text-[#0F726C] shrink-0">{figureNumber}</span>
        <span aria-hidden="true">·</span>
        <span className="font-serif italic">{caption}</span>
      </figcaption>
    </figure>
  );
}
