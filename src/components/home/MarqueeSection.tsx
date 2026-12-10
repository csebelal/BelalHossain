import { Asterisk } from 'lucide-react';

export function MarqueeSection({ items }: { items: string[] }) {
  const safeItems = items.length > 0 ? items : ['Passionate', 'Creative', 'Innovative', 'Professional', 'Modern'];

  const renderTrack = (reverse = false) => (
    <div className={reverse ? 'animate-marquee-right' : 'animate-marquee-left'}>
      {[0, 1].map((dup) => (
        <div key={dup} className="flex items-center shrink-0">
          {safeItems.map((word, idx) => (
            <div key={`${dup}-${idx}-${word}`} className="flex items-center">
              <span className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight px-6 sm:px-10 text-[#141413]">
                {word}
              </span>
              <Asterisk
                className="w-6 h-6 sm:w-8 sm:h-8 text-[var(--accent)] shrink-0"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="marquee-band"
      aria-label="Core creative attributes"
      className="marquee-group border-y border-[#E3DFD7] bg-[#F2EFE9] py-8 sm:py-10 overflow-hidden select-none"
    >
      <div className="space-y-4">
        {renderTrack(false)}
        <div className="opacity-55">{renderTrack(true)}</div>
      </div>
    </section>
  );
}
