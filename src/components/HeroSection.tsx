import { RefObject, useMemo, useState } from 'react';
import { Calendar, Check, Copy, MessageCircle, Phone, Star } from 'lucide-react';
import { buildWhatsAppUrl, VENUE_CONFIG } from '../config/venue';
import {
  GUEST_COUNT_OPTIONS,
  GuestCountBand,
  OCCASION_OPTIONS,
  OccasionType,
  VENUE_PHOTOS,
} from '../data/venueData';
import { EditorialDatePicker } from './EditorialDatePicker';
import { EditorialSelect } from './EditorialSelect';
import { VenueImage } from './VenueImage';

interface HeroSectionProps {
  eventDate: string;
  onEventDateChange: (value: string) => void;
  occasion: OccasionType;
  onOccasionChange: (value: OccasionType) => void;
  guestCount: GuestCountBand;
  onGuestCountChange: (value: GuestCountBand) => void;
  dateInputRef: RefObject<HTMLButtonElement | null>;
  onFocusInquiry: () => void;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function HeroSection({
  eventDate,
  onEventDateChange,
  occasion,
  onOccasionChange,
  guestCount,
  onGuestCountChange,
  dateInputRef,
  onFocusInquiry,
}: HeroSectionProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = useMemo(() => getTodayIso(), []);
  const readableDate = useMemo(() => formatReadableDate(eventDate), [eventDate]);

  const draftedMessage = useMemo(() => {
    const datePhrase = readableDate
      ? `on ${readableDate}`
      : 'on our preferred date (flexible)';
    return `Hello Ashish Garden team, I want to check venue availability for a ${occasion} ${datePhrase} for around ${guestCount}. Please share available slots, package details starting from ${VENUE_CONFIG.startingTariff}, and AC room options.`;
  }, [occasion, readableDate, guestCount]);

  const whatsappHref = useMemo(
    () => buildWhatsAppUrl(draftedMessage),
    [draftedMessage],
  );

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!eventDate.trim()) {
      event.preventDefault();
      setValidationError('Please select a preferred event date before sending on WhatsApp.');
      dateInputRef.current?.focus();
      return;
    }
    setValidationError(null);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(draftedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      aria-label="Venue overview and date check"
      className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14 lg:pb-16"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column */}
        <div className="lg:col-span-6 lg:pt-3">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#976E31]">
            {VENUE_CONFIG.shortLocation}
          </p>

          <h1 className="mt-3.5 font-serif text-[clamp(2.25rem,4.1vw,3.6rem)] font-medium leading-[1.16] tracking-[-0.015em] text-[#19382B]">
            Marriage lawn, banquet hall, and AC rooms in Chandausi
          </h1>

          <p className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#354039] sm:text-base">
            Host weddings, receptions, ring ceremonies, sangeet nights, and
            outstation family stays in one well-kept compound near Hero Agency,
            Ashok Nagar. Space for 700 seated or 800 floating guests, with
            dedicated parking for 100+ cars.
          </p>

          {/* Tariff and hours hairline callout (no pills, no thick left bars) */}
          <div className="mt-7 border-y border-[#E3DCCE] py-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 text-sm">
              <span className="tabular-nums font-semibold text-[#19382B]">
                {VENUE_CONFIG.startingTariffNote}
              </span>
              <span aria-hidden="true" className="text-[#B88A44]">
                ·
              </span>
              <span className="tabular-nums text-[#4D5851]">
                Open {VENUE_CONFIG.visitingHours}
              </span>
            </div>
          </div>

          {/* Primary CTA + direct phone link */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={onFocusInquiry}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#19382B] px-6 py-3 text-sm font-semibold text-[#F7F4EC] transition-colors duration-150 hover:bg-[#122920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44]"
            >
              <Calendar className="h-4 w-4 text-[#D9B675]" aria-hidden="true" />
              <span>Check Wedding &amp; Event Dates</span>
            </button>

            <a
              href={VENUE_CONFIG.telHref}
              className="tabular-nums inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap text-sm font-medium text-[#19382B] underline-offset-4 transition-colors hover:text-[#976E31] hover:underline sm:justify-start"
            >
              <Phone className="h-4 w-4 text-[#B88A44]" aria-hidden="true" />
              <span>Call {VENUE_CONFIG.phoneDisplay}</span>
            </a>
          </div>

          {/* Adjacent verified rating signal (no pill enclosure) */}
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4D5851]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#19382B]">
              <Star
                className="h-4 w-4 fill-[#B88A44] text-[#B88A44]"
                aria-hidden="true"
              />
              <span className="tabular-nums">{VENUE_CONFIG.ratingScore} / 5</span>
            </span>
            <span aria-hidden="true" className="text-[#C7BEB0]">
              ·
            </span>
            <span className="tabular-nums">
              Rated across {VENUE_CONFIG.reviewCount} verified guest reviews
            </span>
            <span aria-hidden="true" className="text-[#C7BEB0]">
              ·
            </span>
            <span>Near Hero Agency, Ashok Nagar</span>
          </div>
        </div>

        {/* Right column: Fixed-ratio architectural image + instant inquiry card */}
        <div className="lg:col-span-6">
          <div className="rounded-lg border border-[#E3DCCE] bg-[#FFFFFF]">
            <div className="overflow-hidden rounded-t-lg">
              <VenueImage
                src={VENUE_PHOTOS.heroLawn.src}
                alt={VENUE_PHOTOS.heroLawn.alt}
                title={VENUE_PHOTOS.heroLawn.title}
                aspectRatio="16/9"
                priority
              />
            </div>

            {/* Instant Date-Check & WhatsApp Inquiry Card */}
            <div
              id="date-inquiry"
              className="scroll-mt-24 p-5 sm:p-6"
              aria-labelledby="inquiry-heading"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFECE2] pb-3.5">
                <h2
                  id="inquiry-heading"
                  className="font-serif text-xl font-medium text-[#19382B]"
                >
                  Check date availability
                </h2>
                <span className="tabular-nums text-xs font-medium text-[#58625B]">
                  WhatsApp Desk · {VENUE_CONFIG.phoneDisplay}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <EditorialDatePicker
                  id="event-date"
                  label="Event Date"
                  value={eventDate}
                  minDate={todayIso}
                  triggerRef={dateInputRef}
                  onChange={(nextDate) => {
                    onEventDateChange(nextDate);
                    if (nextDate) setValidationError(null);
                  }}
                />

                <EditorialSelect
                  id="event-occasion"
                  label="Occasion"
                  value={occasion}
                  options={OCCASION_OPTIONS}
                  onChange={onOccasionChange}
                />

                <div className="sm:col-span-2">
                  <EditorialSelect
                    id="guest-count"
                    label="Expected Guests"
                    value={guestCount}
                    options={GUEST_COUNT_OPTIONS}
                    onChange={onGuestCountChange}
                    tabular
                  />
                </div>
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="mt-3 rounded-md border border-[#D9B8A3] bg-[#FDF6F2] px-3 py-2 text-xs font-medium text-[#8B3A1E]"
                >
                  {validationError}
                </p>
              )}

              {/* Live drafted WhatsApp message preview */}
              <div className="mt-4 rounded-md border border-[#E7E0D2] bg-[#F7F4EC] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#58625B]">
                    Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#19382B] transition-colors hover:text-[#976E31]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#19382B]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#B88A44]" aria-hidden="true" />
                        <span>Copy text</span>
                      </>
                    )}
                  </button>
                </div>
                <p
                  data-testid="whatsapp-preview"
                  className="mt-1.5 text-[13px] leading-[1.55] text-[#2F3A34]"
                >
                  {draftedMessage}
                </p>
              </div>

              {/* Action links */}
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <a
                  data-testid="whatsapp-submit-link"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#19382B] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC] transition-colors duration-150 hover:bg-[#122920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9B675]" aria-hidden="true" />
                  <span>Send Date Inquiry on WhatsApp</span>
                </a>

                <a
                  href={VENUE_CONFIG.telHref}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#D4CCB9] bg-white px-4 py-2.5 text-sm font-medium text-[#19382B] transition-colors duration-150 hover:bg-[#F7F4EC]"
                >
                  <Phone className="h-4 w-4 text-[#B88A44]" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
