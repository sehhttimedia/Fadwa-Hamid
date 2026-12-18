import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface StudioProductFrameProps {
  src: string;
  alt: string;
  className?: string;
  compact?: boolean;
}

export const StudioProductFrame: React.FC<StudioProductFrameProps> = ({
  src,
  alt,
  className = '',
  compact = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8F3EC] via-[#F3ECE1] to-[#EBE1D2] ${
        compact ? 'p-1.5' : 'p-4'
      } ${className}`}
    >
      {/* Soft top-down studio softbox vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0)_72%)]"
      />

      {/* Uniform white museum-gallery pedestal mat */}
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center overflow-hidden bg-white ${
          compact
            ? 'rounded-lg p-1.5 ring-1 ring-[#C89B4B]/20'
            : 'rounded-xl p-3 shadow-[0_10px_28px_rgba(61,14,64,0.08)] ring-1 ring-[#C89B4B]/25'
        }`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-center text-[#5A425D]">
            <Package className="h-8 w-8 text-[#C89B4B]" />
            <span className="px-2 text-xs font-medium">{alt}</span>
          </div>
        )}
      </div>
    </div>
  );
};
