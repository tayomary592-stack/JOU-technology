export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-navy-mid text-light-on-primary py-section-sm md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-md text-brand-green-bright">
              ABOUT US
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              Engineering dependable digital foundations for ambitious
              organizations
            </h2>
            <p className="font-body text-body-md text-light-inverse-primary text-pretty">
              J.O.U Technologies International Ltd. is a full-spectrum
              technology partner delivering software engineering, cloud
              infrastructure, cybersecurity, and digital advisory. We combine
              deep technical expertise with disciplined execution to help
              businesses operate securely and scale globally.
            </p>
            <p className="font-body text-body-md text-light-inverse-primary text-pretty">
              From startups launching their first digital product to established
              enterprises modernizing mission-critical networks, our teams build
              systems that stand up to real-world demand.
            </p>
          </div>

          {/* Original Abstract Technology Illustration (Inline SVG) */}
          <div className="lg:col-span-6">
            <div className="rounded-lg bg-navy-deep border border-navy-card p-gutter-lg">
              <svg
                viewBox="0 0 560 340"
                className="w-full h-auto"
                role="img"
                aria-label="Abstract interconnected technology architecture illustration"
              >
                <defs>
                  <linearGradient
                    id="tech-panel-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0F2B57" />
                    <stop offset="100%" stopColor="#061428" />
                  </linearGradient>
                </defs>
                <rect
                  width="560"
                  height="340"
                  rx="12"
                  fill="url(#tech-panel-grad)"
                />
                {/* Grid lines */}
                <g stroke="#7DD3FC" strokeOpacity="0.12" strokeWidth="1">
                  <line x1="0" y1="85" x2="560" y2="85" />
                  <line x1="0" y1="170" x2="560" y2="170" />
                  <line x1="0" y1="255" x2="560" y2="255" />
                  <line x1="140" y1="0" x2="140" y2="340" />
                  <line x1="280" y1="0" x2="280" y2="340" />
                  <line x1="420" y1="0" x2="420" y2="340" />
                </g>
                {/* Connection Arcs */}
                <path
                  d="M110,220 Q200,90 280,170 T450,120"
                  fill="none"
                  stroke="#68B83F"
                  strokeWidth="2.5"
                />
                <path
                  d="M110,120 Q220,250 360,210 T450,240"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                {/* Central Architecture Core */}
                <circle
                  cx="280"
                  cy="170"
                  r="56"
                  fill="#0B4A8B"
                  fillOpacity="0.55"
                  stroke="#7DD3FC"
                  strokeWidth="2"
                />
                <circle
                  cx="280"
                  cy="170"
                  r="34"
                  fill="#061428"
                  stroke="#68B83F"
                  strokeWidth="2.5"
                />
                <circle cx="280" cy="170" r="10" fill="#68B83F" />
                {/* Satellite Nodes */}
                <g>
                  <rect
                    x="74"
                    y="96"
                    width="72"
                    height="44"
                    rx="8"
                    fill="#0F2B57"
                    stroke="#7DD3FC"
                    strokeWidth="1.5"
                  />
                  <circle cx="92" cy="118" r="5" fill="#68B83F" />
                  <rect
                    x="106"
                    y="114"
                    width="28"
                    height="8"
                    rx="4"
                    fill="#7DD3FC"
                    fillOpacity="0.6"
                  />
                </g>
                <g>
                  <rect
                    x="74"
                    y="198"
                    width="72"
                    height="44"
                    rx="8"
                    fill="#0F2B57"
                    stroke="#68B83F"
                    strokeWidth="1.5"
                  />
                  <circle cx="92" cy="220" r="5" fill="#7DD3FC" />
                  <rect
                    x="106"
                    y="216"
                    width="28"
                    height="8"
                    rx="4"
                    fill="#68B83F"
                    fillOpacity="0.7"
                  />
                </g>
                <g>
                  <rect
                    x="414"
                    y="96"
                    width="72"
                    height="44"
                    rx="8"
                    fill="#0F2B57"
                    stroke="#68B83F"
                    strokeWidth="1.5"
                  />
                  <circle cx="432" cy="118" r="5" fill="#68B83F" />
                  <rect
                    x="446"
                    y="114"
                    width="28"
                    height="8"
                    rx="4"
                    fill="#7DD3FC"
                    fillOpacity="0.6"
                  />
                </g>
                <g>
                  <rect
                    x="414"
                    y="198"
                    width="72"
                    height="44"
                    rx="8"
                    fill="#0F2B57"
                    stroke="#7DD3FC"
                    strokeWidth="1.5"
                  />
                  <circle cx="432" cy="220" r="5" fill="#7DD3FC" />
                  <rect
                    x="446"
                    y="216"
                    width="28"
                    height="8"
                    rx="4"
                    fill="#68B83F"
                    fillOpacity="0.7"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div
          id="mission-vision"
          className="scroll-mt-20 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-lg border-t border-navy-card"
        >
          <div className="p-gutter-xl rounded-md bg-navy-card border border-light-inverse-primary/20 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-brand-green-bright"
                aria-hidden="true"
              >
                flag
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Our Mission
              </h3>
            </div>
            <p className="font-body text-body-md text-light-inverse-primary text-pretty">
              To empower businesses worldwide with secure, scalable, and
              intelligent technology solutions that simplify operations,
              accelerate innovation, and create lasting value.
            </p>
          </div>

          <div className="p-gutter-xl rounded-md bg-navy-card border border-light-inverse-primary/20 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-sky-accent"
                aria-hidden="true"
              >
                visibility
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Our Vision
              </h3>
            </div>
            <p className="font-body text-body-md text-light-inverse-primary text-pretty">
              To be a globally trusted technology partner recognized for
              engineering excellence, forward-thinking digital transformation,
              and dependable support across borders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
