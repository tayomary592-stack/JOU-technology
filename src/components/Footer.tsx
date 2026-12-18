import { CONTACT_EMAIL, FOOTER_SERVICES_LINKS, NAV_LINKS } from '../data/siteData';
import BrandLogo from './BrandLogo';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="bg-navy-deep text-light-on-primary border-t border-navy-card py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest px-3 py-1.5 rounded self-start">
              <BrandLogo size="footer" />
            </div>
            <p className="font-headline text-title-md text-light-on-primary">
              J.O.U Technologies International Ltd.
            </p>
            <p className="font-body text-body-sm text-light-inverse-primary max-w-sm">
              Innovative Technology. Intelligent Solutions. Global Impact.
            </p>
            {/* Social Media Icons */}
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded bg-navy-card flex items-center justify-center text-light-on-primary hover:bg-light-secondary transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="X"
                className="w-9 h-9 rounded bg-navy-card flex items-center justify-center text-light-on-primary hover:bg-light-secondary transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Website"
                className="w-9 h-9 rounded bg-navy-card flex items-center justify-center text-light-on-primary hover:bg-light-secondary transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  public
                </span>
              </a>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md text-brand-green-bright">
                Navigation
              </span>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-body-sm text-light-inverse-primary hover:text-light-on-primary"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md text-brand-green-bright">
                Services
              </span>
              {FOOTER_SERVICES_LINKS.map((item) => (
                <a
                  key={item.label}
                  href="#contact"
                  onClick={() => onSelectService(item.serviceTitle)}
                  className="font-body text-body-sm text-light-inverse-primary hover:text-light-on-primary"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md text-brand-green-bright">
                Contact Details
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-body text-body-sm text-light-inverse-primary hover:text-light-on-primary break-all"
              >
                {CONTACT_EMAIL}
              </a>
              <span className="font-body text-body-sm text-light-inverse-primary tabular-nums">
                +000 000 000 0000 (placeholder)
              </span>
              <span className="font-body text-body-sm text-light-inverse-primary">
                Office Address Placeholder
              </span>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-navy-card flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-light-inverse-primary">
            © 2026 J.O.U Technologies International Ltd. All rights reserved.
          </span>
          <span className="font-body text-body-sm text-light-inverse-primary">
            Global Reach · Innovative Solutions · A Smarter Tomorrow
          </span>
        </div>
      </div>
    </footer>
  );
}
