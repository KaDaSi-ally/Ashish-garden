import { SPEC_BAR_ITEMS } from '../data/venueData';

export function SpecBar() {
  return (
    <section
      aria-label="At-a-glance venue specifications"
      className="border-y border-[#E3DCCE] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 divide-y divide-[#EFECE2] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {SPEC_BAR_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 sm:py-6 ${
                idx % 2 === 1 ? 'pl-4 sm:pl-6 lg:pl-7' : 'pr-4 sm:pr-6 lg:pr-7'
              } ${idx === 0 ? 'lg:pl-0' : ''} ${idx === 3 ? 'lg:pr-0' : ''} ${
                idx === 2 ? 'lg:pl-7' : ''
              }`}
            >
              <dt className="text-xs font-semibold tracking-[0.1em] uppercase text-[#58625B]">
                {item.label}
              </dt>
              <dd className="tabular-nums mt-1.5 font-serif text-lg font-medium text-[#19382B] sm:text-xl">
                {item.value}
              </dd>
              <dd className="mt-1 text-xs leading-relaxed text-[#626C65]">
                {item.note}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
