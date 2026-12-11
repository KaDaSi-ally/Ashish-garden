import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GALLERY_FILTERS,
  GALLERY_LIST,
  GalleryCategoryId,
  VenuePhoto,
} from '../data/venueData';
import { LiquidSegmentedControl } from './LiquidSegmentedControl';
import { VenueImage } from './VenueImage';

interface GallerySectionProps {
  onOpenLightbox: (photos: VenuePhoto[], startIndex: number) => void;
}

const CARD_SPRING = {
  type: 'spring' as const,
  stiffness: 290,
  damping: 29,
  mass: 0.9,
};

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryId>('all');

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_LIST;
    return GALLERY_LIST.filter((photo) =>
      photo.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-[#E3DCCE] bg-[#EFECE2]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#976E31]">
              Day vs. Night Venue Inspection
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#19382B]"
            >
              See the lighting, stage framing, and guest rooms before calling
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#455049]">
              Tap any photograph to open a full-screen view and inspect seating
              space, warm evening lighting, and AC room comfort up close.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <LiquidSegmentedControl
              options={GALLERY_FILTERS}
              value={activeFilter}
              onChange={setActiveFilter}
              layoutId="gallery-liquid-slider"
              ariaLabel="Filter gallery photos"
              mode="filters"
              surface="white"
            />
            <p className="tabular-nums text-xs text-[#58625B]">
              Showing {filteredPhotos.length}{' '}
              {filteredPhotos.length === 1 ? 'view' : 'views'}
            </p>
          </div>
        </div>

        {/* Fixed-ratio photo grid (zero CLS, continuous spring glide on filter change) */}
        <motion.div
          layout
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredPhotos.map((photo, index) => (
              <motion.article
                layout
                key={photo.id}
                data-testid={`gallery-card-${photo.id}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  layout: CARD_SPRING,
                  opacity: { duration: 0.2 },
                  scale: CARD_SPRING,
                }}
                className="group overflow-hidden rounded-lg border border-[#E3DCCE] bg-[#FFFFFF] transition-colors duration-150 hover:border-[#B88A44]"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(filteredPhotos, index)}
                  aria-label={`Inspect ${photo.title}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44]"
                >
                  <div className="relative overflow-hidden">
                    <VenueImage
                      src={photo.src}
                      alt={photo.alt}
                      title={photo.title}
                      aspectRatio="4/3"
                      imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#19382B]/85 text-[#F7F4EC] opacity-90 transition-opacity duration-150 group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs text-[#58625B]">
                      <span>{photo.lightingLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.areaLabel}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug text-[#19382B]">
                      {photo.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4D5851]">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
