import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { FooterSection } from './components/FooterSection';
import { GalleryLightbox } from './components/GalleryLightbox';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PoliciesTrustSection } from './components/PoliciesTrustSection';
import { SpacesShowcase } from './components/SpacesShowcase';
import { SpecBar } from './components/SpecBar';
import { GuestCountBand, OccasionType, VenuePhoto } from './data/venueData';
import { useLenisScroll } from './hooks/useLenisScroll';

function getSuggestedDateIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const scroll = useLenisScroll();
  const dateInputRef = useRef<HTMLButtonElement | null>(null);

  const [eventDate, setEventDate] = useState<string>(() => getSuggestedDateIso());
  const [occasion, setOccasion] = useState<OccasionType>('Wedding');
  const [guestCount, setGuestCount] = useState<GuestCountBand>(
    '350 to 550 guests',
  );

  const [lightboxState, setLightboxState] = useState<{
    photos: VenuePhoto[];
    index: number;
  } | null>(null);

  const handleNavigate = useCallback(
    (targetId: string) => {
      scroll.scrollTo(targetId, { offset: -76 });
    },
    [scroll],
  );

  const handleFocusInquiry = useCallback(() => {
    scroll.scrollTo('#date-inquiry', { offset: -88 });
    window.setTimeout(() => {
      dateInputRef.current?.focus({ preventScroll: true });
    }, 320);
  }, [scroll]);

  const handleSelectOccasionAndInquire = useCallback(
    (nextOccasion: OccasionType) => {
      setOccasion(nextOccasion);
      setLightboxState(null);
      window.setTimeout(() => {
        scroll.scrollTo('#date-inquiry', { offset: -88 });
        window.setTimeout(() => {
          dateInputRef.current?.focus({ preventScroll: true });
        }, 320);
      }, 40);
    },
    [scroll],
  );

  const handleOpenLightbox = useCallback(
    (photos: VenuePhoto[], startIndex: number) => {
      setLightboxState({ photos, index: startIndex });
    },
    [],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handleChangeLightboxIndex = useCallback((nextIndex: number) => {
    setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F4EC] text-[#222B26]">
        <Navbar
          onNavigate={handleNavigate}
          onCheckDate={handleFocusInquiry}
        />

        <main>
          <HeroSection
            eventDate={eventDate}
            onEventDateChange={setEventDate}
            occasion={occasion}
            onOccasionChange={setOccasion}
            guestCount={guestCount}
            onGuestCountChange={setGuestCount}
            dateInputRef={dateInputRef}
            onFocusInquiry={handleFocusInquiry}
          />

          <SpecBar />

          <SpacesShowcase
            onSelectOccasionAndInquire={handleSelectOccasionAndInquire}
          />

          <GallerySection onOpenLightbox={handleOpenLightbox} />

          <PoliciesTrustSection onCheckDate={handleFocusInquiry} />
        </main>

        <FooterSection onNavigate={handleNavigate} />

        {lightboxState && (
          <GalleryLightbox
            photos={lightboxState.photos}
            currentIndex={lightboxState.index}
            onChangeIndex={handleChangeLightboxIndex}
            onClose={handleCloseLightbox}
            onLockScroll={scroll.stop}
            onUnlockScroll={scroll.start}
            onCheckDatesForPhoto={handleSelectOccasionAndInquire}
          />
        )}
      </div>
    </MotionConfig>
  );
}
