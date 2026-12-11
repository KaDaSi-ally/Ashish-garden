import { useState } from 'react';
import { Calendar, ChevronDown, Star } from 'lucide-react';
import { VENUE_CONFIG } from '../config/venue';
import { FACTUAL_TRUST_STRENGTHS, VENUE_POLICIES } from '../data/venueData';

interface PoliciesTrustSectionProps {
  onCheckDate: () => void;
}

export function PoliciesTrustSection({
  onCheckDate,
}: PoliciesTrustSectionProps) {
  const [openPolicyId, setOpenPolicyId] = useState<string>(
    VENUE_POLICIES[0].id,
  );

  const togglePolicy = (id: string) => {
    setOpenPolicyId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="policies"
      aria-labelledby="policies-heading"
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Policies column */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#976E31]">
            Booking &amp; Venue Policies
          </p>
          <h2
            id="policies-heading"
            className="mt-3 font-serif text-[clamp(1.85rem,3.2vw,2.7rem)] font-medium leading-[1.15] text-[#19382B]"
          >
            Straight answers before you plan a site visit
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.65] text-[#455049]">
            Clear details on how bookings work, catering and stage setup,
            parking for 100+ cars, and daily visiting timings in Chandausi.
          </p>

          <div className="mt-8 divide-y divide-[#E3DCCE] border-y border-[#E3DCCE]">
            {VENUE_POLICIES.map((policy) => {
              const isOpen = openPolicyId === policy.id;
              return (
                <div key={policy.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`policy-panel-${policy.id}`}
                    onClick={() => togglePolicy(policy.id)}
                    className="flex min-h-[52px] w-full items-start justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A44]"
                  >
                    <div>
                      <span className="block font-serif text-lg font-medium leading-snug text-[#19382B] sm:text-xl">
                        {policy.question}
                      </span>
                      <span className="mt-1 block text-xs text-[#58625B] sm:text-sm">
                        {policy.summary}
                      </span>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 text-[#B88A44] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`policy-panel-${policy.id}`}
                      className="animate-panel-fade pb-5 pr-6 text-[15px] leading-[1.68] text-[#354039]"
                    >
                      {policy.details}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Verified Rating & Factual Venue Strengths column */}
        <aside
          aria-labelledby="trust-summary-heading"
          className="rounded-lg bg-[#19382B] p-6 text-[#F7F4EC] sm:p-8 lg:col-span-5"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D8B472]">
            Verified Guest Summary
          </p>

          <div className="mt-4 flex items-baseline gap-3 border-b border-[#2D5040] pb-6">
            <span
              id="trust-summary-heading"
              className="tabular-nums font-serif text-5xl font-medium tracking-tight text-[#F7F4EC]"
            >
              {VENUE_CONFIG.ratingScore}
            </span>
            <div>
              <div className="flex items-center gap-1 text-[#D8B472]">
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <span className="tabular-nums text-sm font-semibold text-[#F7F4EC]">
                  out of 5
                </span>
              </div>
              <p className="tabular-nums mt-0.5 text-xs text-[#D0CEC5]">
                Across {VENUE_CONFIG.reviewCount} verified guest reviews
              </p>
            </div>
          </div>

          <h3 className="mt-6 font-serif text-xl font-medium text-[#F7F4EC]">
            Key venue facts families verify
          </h3>

          <dl className="mt-4 divide-y divide-[#2B4B3C]">
            {FACTUAL_TRUST_STRENGTHS.map((item) => (
              <div key={item.label} className="py-3.5 first:pt-1">
                <dt className="text-sm font-semibold text-[#F7F4EC]">
                  {item.label}
                </dt>
                <dd className="tabular-nums mt-1 text-xs leading-relaxed text-[#D2D6D0]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border-t border-[#2D5040] pt-6">
            <button
              type="button"
              onClick={onCheckDate}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#B88A44] px-5 py-3 text-sm font-semibold text-[#13221A] transition-colors duration-150 hover:bg-[#C99B53]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Check Available Wedding Dates</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
