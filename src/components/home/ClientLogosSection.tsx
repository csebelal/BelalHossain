import type { ClientLogo } from '@/src/types/portfolio';

export function ClientLogosSection({ logos }: { logos: ClientLogo[] }) {
  if (logos.length === 0) return null;

  return (
    <section
      aria-label="Client and partner organizations"
      className="marquee-group py-14 sm:py-16 bg-[#FAF8F4] border-y border-[#E3DFD7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-8 flex items-center justify-between">
        <p className="text-xs font-medium text-[#5C5A55]">
          Trusted by enterprise engineering & product organizations
        </p>
      </div>

      <div className="animate-marquee-left">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {logos.map((logo) => (
              <a
                key={`${dup}-${logo.id}`}
                href={logo.websiteUrl || '#'}
                target={logo.websiteUrl ? '_blank' : undefined}
                rel={logo.websiteUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!logo.websiteUrl) e.preventDefault();
                }}
                className="group mx-8 sm:mx-12 flex items-center gap-3.5 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                {logo.logoUrl ? (
                  <img
                    src={logo.logoUrl}
                    alt={logo.companyName}
                    referrerPolicy="no-referrer"
                    className="h-8 w-auto object-contain"
                  />
                ) : (
                  <span className="w-10 h-10 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white flex items-center justify-center font-display text-xs font-bold tracking-wider transition-colors duration-200">
                    {logo.monogram}
                  </span>
                )}
                <span className="font-display text-lg font-semibold tracking-tight text-[#141413] whitespace-nowrap">
                  {logo.companyName}
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
