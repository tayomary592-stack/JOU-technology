import { APPROACH_STEPS } from '../data/siteData';

export default function ApproachSection() {
  return (
    <section
      id="approach"
      className="scroll-mt-16 bg-green-surface py-section-sm md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-md text-light-secondary">
            OUR APPROACH
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            A clear, four-step delivery process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {APPROACH_STEPS.map((item) => {
            const isBlue = item.variant === 'blue';
            return (
              <div
                key={item.step}
                className={`relative p-gutter-lg rounded-md flex flex-col gap-gutter-md ${
                  isBlue
                    ? 'bg-light-surface-variant border border-brand-blue/35'
                    : 'bg-green-card border border-green-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center ${
                      isBlue
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-secondary text-light-on-secondary'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-title-lg"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-label-md tabular-nums ${
                      isBlue ? 'text-light-primary' : 'text-light-secondary'
                    }`}
                  >
                    {item.step}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
