import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OccasionType, SPACE_TABS, SpaceTabId } from '../data/venueData';
import { LiquidSegmentedControl } from './LiquidSegmentedControl';
import { VenueImage } from './VenueImage';

interface SpacesShowcaseProps {
  onSelectOccasionAndInquire: (occasion: OccasionType) => void;
}

const TRACK_SPRING = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 29,
  mass: 0.9,
};

export function SpacesShowcase({
  onSelectOccasionAndInquire,
}: SpacesShowcaseProps) {
  const [activeTab, setActiveTab] = useState<SpaceTabId>('lawn-banquet');
  const [direction, setDirection] = useState<number>(1);

  const activeIndex = Math.max(
    0,
    SPACE_TABS.findIndex((tab) => tab.id === activeTab),
  );
  const currentSpace = SPACE_TABS[activeIndex] ?? SPACE_TABS[0];

  const handleTabChange = (nextTab: SpaceTabId) => {
    const nextIndex = SPACE_TABS.findIndex((tab) => tab.id === nextTab);
    if (nextIndex !== -1 && nextIndex !== activeIndex) {
      setDirection(nextIndex > activeIndex ? 1 : -1);
    }
    setActiveTab(nextTab);
  };

  const handleInquiryShortcut = () => {
    const mappedOccasion: OccasionType =
      currentSpace.id === 'guest-rooms'
        ? 'Family Stay'
        : currentSpace.id === 'catering-decor'
          ? 'Reception'
          : 'Wedding';
    onSelectOccasionAndInquire(mappedOccasion);
  };

  return (
    <section
      id="spaces"
      aria-labelledby="spaces-heading"
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#976E31]">
            Spaces, Stays &amp; Hospitality
          </p>
          <h2
            id="spaces-heading"
            className="mt-3 font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#19382B]"
          >
            Built for weddings, family stays, and easy movement
          </h2>
        </div>

        {/* Continuous liquid/gel sliding segmented tab strip */}
        <LiquidSegmentedControl
          options={SPACE_TABS}
          value={activeTab}
          onChange={handleTabChange}
          layoutId="spaces-liquid-slider"
          ariaLabel="Venue space categories"
          mode="tabs"
          surface="stone"
          idPrefix="tab"
          controlsPrefix="panel"
        />
      </div>

      {/* Persistent steady container so switching tabs never flashes or collapses */}
      <div
        id={`panel-${currentSpace.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${currentSpace.id}`}
        className="mt-10 grid grid-cols-1 items-start gap-8 rounded-lg border border-[#E3DCCE] bg-[#FFFFFF] p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9"
      >
        {/* Continuous horizontal sliding image filmstrip locked to the gel slider */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-md border border-[#E9E3D6] bg-[#E9E3D5]">
            <motion.div
              className="flex w-full will-change-transform"
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={TRACK_SPRING}
            >
              {SPACE_TABS.map((space, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <motion.div
                    key={space.id}
                    className="w-full shrink-0"
                    animate={{
                      scale: isSelected ? 1 : 0.96,
                      opacity: isSelected ? 1 : 0.72,
                    }}
                    transition={TRACK_SPRING}
                  >
                    <VenueImage
                      src={space.photo.src}
                      alt={space.photo.alt}
                      title={space.photo.title}
                      aspectRatio="4/3"
                      priority
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Synchronized caption slide */}
          <div className="relative mt-3 min-h-[20px] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={currentSpace.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -20 }}
                transition={TRACK_SPRING}
                className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#58625B]"
              >
                <span className="font-medium text-[#19382B]">
                  {currentSpace.photo.title}
                </span>
                <span>
                  {currentSpace.photo.lightingLabel} ·{' '}
                  {currentSpace.photo.areaLabel}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Continuous directional text & specification glide */}
        <div className="relative overflow-hidden lg:col-span-6">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={currentSpace.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -28 }}
              transition={TRACK_SPRING}
            >
              <p className="text-xs font-semibold tracking-[0.1em] text-[#976E31]">
                {currentSpace.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium leading-[1.2] text-[#19382B] sm:text-[28px]">
                {currentSpace.heading}
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.68] text-[#354039]">
                {currentSpace.summary}
              </p>

              {/* Hairline specification list */}
              <dl className="mt-6 divide-y divide-[#EFECE2] border-y border-[#E3DCCE]">
                {currentSpace.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-semibold text-[#58625B] sm:col-span-4 sm:pt-0.5">
                      {spec.label}
                    </dt>
                    <dd className="tabular-nums text-sm font-medium text-[#19382B] sm:col-span-8">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-sm leading-relaxed text-[#4D5851]">
                {currentSpace.flowNote}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleInquiryShortcut}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md border border-[#19382B] px-4 py-2 text-sm font-semibold text-[#19382B] transition-colors duration-150 hover:bg-[#19382B] hover:text-[#F7F4EC]"
                >
                  <span>Check Dates for {currentSpace.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
