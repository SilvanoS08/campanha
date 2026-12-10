import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

interface PhotoLightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function PhotoLightboxModal({
  slides,
  activeIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % slides.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, slides.length, onClose, onSelectIndex]);

  if (activeIndex === null || !slides[activeIndex]) {
    return null;
  }

  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D0E]/92 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#14171A] border border-white/10 rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-semibold text-white truncate">
              {current.title}
            </p>
            <p className="text-xs sm:text-sm text-white/65 truncate">{current.caption}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-medium text-white/60 tabular-nums mr-2">
              {activeIndex + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative bg-black aspect-[16/10] w-full flex items-center justify-center">
          <ArchitecturalImage
            src={current.src}
            alt={current.alt}
            fallbackTitle={current.title}
            className="w-full h-full object-cover"
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + slides.length) % slides.length)}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0B0D0E]/75 text-white border border-white/15 hover:bg-[#0B0D0E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % slides.length)}
                aria-label="Próxima foto"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0B0D0E]/75 text-white border border-white/15 hover:bg-[#0B0D0E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
