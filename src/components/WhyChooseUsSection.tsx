import { WHY_CHOOSE_US } from '../data/siteData';

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-16 bg-gradient-to-br from-[#134D12] via-[#1C6B19] to-[#114410] text-white py-section-sm md:py-section-lg border-y border-[#3B9A34]/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-md text-[#8CF078]">
            WHY CHOOSE US
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
            Built on reliability, expertise, and measurable outcomes
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {WHY_CHOOSE_US.map((item) => {
            const isGreen = item.variant === 'green';
            return (
              <div
                key={item.title}
                className={`p-gutter-lg rounded-md bg-white shadow-md flex items-start gap-gutter-md transition-shadow duration-state-change hover:shadow-lg ${
                  isGreen
                    ? 'border-2 border-[#7EDB6D]'
                    : 'border-2 border-[#93BDF7]'
                }`}
              >
                <span
                  className={`material-symbols-outlined material-symbols-filled text-headline-md shrink-0 ${
                    isGreen ? 'text-[#2D8D25]' : 'text-[#0B4A8B]'
                  }`}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
