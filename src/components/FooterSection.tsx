import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, VENUE_CONFIG } from '../config/venue';

interface FooterSectionProps {
  onNavigate: (targetId: string) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const footerWhatsAppHref = buildWhatsAppUrl(
    `Hello Ashish Garden team, I would like to schedule a venue visit or check event availability at Pragati Vihar Colony, Chandausi.`,
  );

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-[#E3DCCE] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Location & address block */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#976E31]">
              Visit Ashish Garden in Chandausi
            </p>
            <h2 className="mt-2.5 font-serif text-2xl font-medium text-[#19382B] sm:text-3xl">
              Walk the lawn, banquet hall, and AC rooms in person
            </h2>

            <dl className="mt-6 grid grid-cols-1 gap-6 border-t border-[#EFECE2] pt-6 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#58625B]">
                  <MapPin className="h-4 w-4 text-[#B88A44]" aria-hidden="true" />
                  <span>Exact Address</span>
                </dt>
                <dd className="mt-2 text-sm leading-[1.65] text-[#222B26]">
                  Ashish Garden, Pragati Vihar Colony, Near Hero Agency, Ashok
                  Nagar, Chandausi, 244412, Uttar Pradesh
                </dd>
                <dd className="mt-3">
                  <a
                    href={VENUE_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#19382B] underline decoration-[#B88A44] underline-offset-4 transition-colors hover:text-[#976E31]"
                  >
                    <span>Open Directions in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#58625B]">
                  <Clock className="h-4 w-4 text-[#B88A44]" aria-hidden="true" />
                  <span>Visiting Hours &amp; Tariff</span>
                </dt>
                <dd className="tabular-nums mt-2 text-sm leading-[1.65] text-[#222B26]">
                  Open {VENUE_CONFIG.visitingHours}
                </dd>
                <dd className="tabular-nums mt-1 text-sm text-[#58625B]">
                  {VENUE_CONFIG.startingTariffNote} · {VENUE_CONFIG.parkingCapacity} parking
                </dd>
                <dd className="tabular-nums mt-2 text-sm font-semibold text-[#19382B]">
                  Phone &amp; WhatsApp: {VENUE_CONFIG.phoneDisplay}
                </dd>
              </div>
            </dl>
          </div>

          {/* Direct contact action box */}
          <div className="flex flex-col justify-between rounded-lg border border-[#E3DCCE] bg-[#F7F4EC] p-6 lg:col-span-5">
            <div>
              <p className="font-serif text-xl font-medium text-[#19382B]">
                Speak with the booking desk
              </p>
              <p className="mt-2 text-sm leading-[1.65] text-[#455049]">
                Message us directly on WhatsApp for available wedding dates or
                call before visiting Pragati Vihar Colony so we can show you the
                hall and AC rooms.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                data-testid="footer-whatsapp-link"
                href={footerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#19382B] px-5 py-3 text-sm font-semibold text-[#F7F4EC] transition-colors duration-150 hover:bg-[#122920]"
              >
                <MessageCircle className="h-4 w-4 text-[#D8B472]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={VENUE_CONFIG.telHref}
                className="tabular-nums inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#CFC6B4] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#19382B] transition-colors duration-150 hover:bg-[#EFECE2]"
              >
                <Phone className="h-4 w-4 text-[#B88A44]" aria-hidden="true" />
                <span>Call {VENUE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet bottom navigation and copyright bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#EFECE2] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#58625B]">
            <span className="font-serif text-sm font-semibold tracking-[0.1em] text-[#19382B]">
              {VENUE_CONFIG.wordmark}
            </span>
            <span aria-hidden="true">·</span>
            <span>Chandausi, Uttar Pradesh</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#455049]">
            <a
              href="#spaces"
              onClick={(e) => handleAnchor(e, '#spaces')}
              className="hover:text-[#19382B]"
            >
              Spaces &amp; Stays
            </a>
            <a
              href="#gallery"
              onClick={(e) => handleAnchor(e, '#gallery')}
              className="hover:text-[#19382B]"
            >
              Gallery
            </a>
            <a
              href="#policies"
              onClick={(e) => handleAnchor(e, '#policies')}
              className="hover:text-[#19382B]"
            >
              Policies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
