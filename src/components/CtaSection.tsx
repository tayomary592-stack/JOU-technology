export default function CtaSection() {
  return (
    <section className="bg-gradient-to-r from-[#04122B] via-[#082B64] to-[#04122B] text-white py-section-sm md:py-section-lg border-y border-[#13356E]">
      <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-white text-balance">
          Ready to Transform Your Ideas Into{' '}
          <span className="text-[#5CE645]">Reality?</span>
        </h2>
        <p className="font-body text-body-lg text-white/90 max-w-prose text-pretty">
          Let&apos;s work together to create smarter digital solutions for your
          business.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-gradient-to-r from-[#2D8D25] to-[#5CE645] text-white font-body font-semibold text-label-lg shadow-[0_6px_20px_rgba(92,230,69,0.3)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE645] transition-all duration-state-change ease-state-change whitespace-nowrap"
        >
          <span>Start a Conversation</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </a>
      </div>
    </section>
  );
}
