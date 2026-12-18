import { useEffect, useState } from 'react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [showingCompact, setShowingCompact] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedDetail) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDetail(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDetail]);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const visibleServices =
    activeCategory === 'all' && showingCompact
      ? filteredServices.slice(0, 6)
      : filteredServices;

  const getCardClasses = (variant: ServiceItem['variant']) => {
    if (variant === 'blue') {
      return {
        article:
          'bg-white border border-[#93BDF7] border-t-4 border-t-[#0B4A8B] hover:border-[#38BDF8] hover:-translate-y-0.5',
        iconBox: 'bg-gradient-to-br from-[#0B4A8B] to-[#1765B8] text-white shadow-sm',
        detailText: 'text-[#0B4A8B]',
      };
    }
    return {
      article:
        'bg-white border border-[#8AD67B] border-t-4 border-t-[#2D8D25] hover:border-[#5CE645] hover:-translate-y-0.5',
      iconBox: 'bg-gradient-to-br from-[#2D8D25] to-[#41A328] text-white shadow-sm',
      detailText: 'text-[#2D8D25]',
    };
  };

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-gradient-to-br from-[#083E78] via-[#0B4F96] to-[#073466] text-white py-section-sm md:py-section-lg border-b border-[#38BDF8]/30"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-md text-[#7CE86A]">
              OUR SERVICES
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              Comprehensive technology solutions for modern enterprises
            </h2>
            <p className="font-body text-body-md text-white/85 text-pretty">
              End-to-end engineering, digital transformation, and managed IT
              capabilities tailored to your organization&apos;s growth.
            </p>
          </div>

          {activeCategory === 'all' && (
            <button
              id="toggle-services-btn"
              type="button"
              onClick={() => setShowingCompact((prev) => !prev)}
              aria-expanded={!showingCompact}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-gradient-to-r from-[#2D8D25] to-[#41A328] text-white font-body font-semibold text-label-lg hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] transition-all duration-state-change shrink-0 self-start md:self-auto whitespace-nowrap shadow-md"
            >
              <span>
                {showingCompact
                  ? 'View All 14 Services'
                  : 'Show Featured 6 Services'}
              </span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                apps
              </span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by capability area"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-md bg-[#062B54]/85 border border-[#38BDF8]/30 shadow-sm self-start"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`px-gutter-md py-2 rounded font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2D8D25] to-[#41A328] text-white shadow-sm'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          id="services-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
        >
          {visibleServices.map((service) => {
            const styles = getCardClasses(service.variant);
            return (
              <article
                key={service.id}
                onClick={() => setSelectedDetail(service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDetail(service);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${service.title}`}
                className={`group service-card h-full flex flex-col gap-gutter-md p-gutter-lg rounded-md shadow-md hover:shadow-xl transition-all duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] ${styles.article}`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div
                    className={`w-11 h-11 rounded flex items-center justify-center ${styles.iconBox}`}
                  >
                    <span
                      className="material-symbols-outlined text-headline-md"
                      aria-hidden="true"
                    >
                      {service.icon}
                    </span>
                  </div>
                  <span
                    className={`font-body text-label-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change inline-flex items-center gap-1 ${styles.detailText}`}
                  >
                    <span>Details</span>
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  {service.title}
                </h3>
                <p className="font-body text-body-md text-[#475569] text-pretty">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-navy-deep/75"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="w-full max-w-xl rounded-lg bg-light-surface-container-lowest border border-green-border shadow-xl p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div
                  className={`w-12 h-12 rounded flex items-center justify-center shrink-0 ${
                    selectedDetail.variant === 'blue'
                      ? 'bg-brand-blue text-light-on-primary'
                      : 'bg-light-secondary text-light-on-secondary'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-headline-md"
                    aria-hidden="true"
                  >
                    {selectedDetail.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2 font-body text-label-md text-light-on-surface-variant">
                    <span>{selectedDetail.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedDetail.timeline}</span>
                  </div>
                  <h3
                    id="service-modal-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    {selectedDetail.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setSelectedDetail(null)}
                className="w-10 h-10 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {selectedDetail.description}
            </p>

            <div className="p-gutter-md rounded-md bg-green-card border border-green-border flex flex-col gap-1">
              <span className="font-body text-label-md text-light-secondary">
                Ideal For
              </span>
              <p className="font-body text-body-sm text-light-on-surface">
                {selectedDetail.idealFor}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md text-light-on-surface">
                Key Deliverables
              </span>
              <ul className="flex flex-col gap-2">
                {selectedDetail.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant"
                  >
                    <span
                      className="material-symbols-outlined material-symbols-filled text-title-md text-brand-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-surface-container">
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                className="px-gutter-lg py-2.5 rounded border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors whitespace-nowrap"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedDetail.title;
                  setSelectedDetail(null);
                  onSelectService(title);
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-label-lg hover:bg-[#23711D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors whitespace-nowrap"
              >
                <span>Inquire About This Service</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
