import { useEffect, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OccasionType, VenuePhoto } from '../data/venueData';
import { VenueImage } from './VenueImage';

interface GalleryLightboxProps {
  photos: VenuePhoto[];
  currentIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
  onLockScroll: () => void;
  onUnlockScroll: () => void;
  onCheckDatesForPhoto: (occasion: OccasionType) => void;
}

const SLIDE_SPRING = {
  type: 'spring' as const,
  stiffness: 290,
  damping: 30,
  mass: 0.9,
};

export function GalleryLightbox({
  photos,
  currentIndex,
  onChangeIndex,
  onClose,
  onLockScroll,
  onUnlockScroll,
  onCheckDatesForPhoto,
}: GalleryLightboxProps) {
  const [direction, setDirection] = useState<number>(1);
  const total = photos.length;
  const activePhoto = photos[currentIndex] ?? photos[0];

  // Explicitly stop Lenis smooth scroll on open and restart on close/unmount
  useEffect(() => {
    onLockScroll();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      onUnlockScroll();
    };
  }, [onLockScroll, onUnlockScroll]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        event.preventDefault();
        setDirection(1);
        onChangeIndex((currentIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        event.preventDefault();
        setDirection(-1);
        onChangeIndex((currentIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, total, onChangeIndex, onClose]);

  if (!activePhoto) return null;

  const handlePrevious = () => {
    setDirection(-1);
    onChangeIndex((currentIndex - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    onChangeIndex((currentIndex + 1) % total);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${activePhoto.title}`}
      data-testid="gallery-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B15]/94 p-3 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={SLIDE_SPRING}
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#2C4639] bg-[#16271F] text-[#F7F4EC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#284034] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 text-xs text-[#D5CEC0]">
            <span className="tabular-nums font-semibold text-[#F7F4EC]">
              {currentIndex + 1} / {total}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activePhoto.lightingLabel}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{activePhoto.areaLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#304D3F] text-[#F7F4EC] transition-colors hover:bg-[#223B2F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Continuous directional sliding photo stage */}
        <div className="relative bg-[#0E1914] p-3 sm:p-5">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-md">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={activePhoto.id}
                custom={direction}
                initial={{ opacity: 0.3, x: direction * 64 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.3, x: direction * -64 }}
                transition={SLIDE_SPRING}
              >
                <VenueImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  title={activePhoto.title}
                  aspectRatio={activePhoto.aspectRatio}
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous photo"
                className="absolute top-1/2 left-4 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-[#375546] bg-[#16271F]/90 text-[#F7F4EC] transition-colors hover:bg-[#19382B] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute top-1/2 right-4 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-[#375546] bg-[#16271F]/90 text-[#F7F4EC] transition-colors hover:bg-[#19382B] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & inquiry shortcut */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#284034] px-4 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="max-w-xl overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={activePhoto.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -18 }}
                transition={SLIDE_SPRING}
              >
                <h3
                  data-testid="lightbox-title"
                  className="font-serif text-lg font-medium text-[#F7F4EC] sm:text-xl"
                >
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CFC8B9] sm:text-sm">
                  {activePhoto.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => onCheckDatesForPhoto(activePhoto.suggestedOccasion)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#B88A44] px-4 py-2.5 text-sm font-semibold text-[#13221A] transition-colors duration-150 hover:bg-[#C89B54]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Check Dates for This Space</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
