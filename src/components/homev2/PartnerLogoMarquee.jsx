import React from 'react';
import { INSTITUTIONAL_PARTNERS } from '../../data/homeV2Data';
import { usePublicSiteCms } from '../../utils/siteCms';

/**
 * Infinite smooth sliding marquee for TechnoXian's institutional and partner logos.
 * Automatically merges admin-uploaded logos from the Website Content Manager (CMS)
 * with built-in global partner logos, pausing gracefully on hover.
 */
export default function PartnerLogoMarquee({
  surface = 'white',
  cardBg = 'bg-[#F8FAFC]',
  heading = 'Recognized & Supported by Global Technology Partners',
}) {
  const cms = usePublicSiteCms();

  const uploadedPartners = (cms.partners || []).map((p) => ({
    key: `cms-${p.id}`,
    name: p.name,
    logo: p.logoUrl,
    websiteUrl: p.websiteUrl || '',
  }));

  const defaultPartners = INSTITUTIONAL_PARTNERS.map((p, idx) => ({
    key: `default-${idx}-${p.name}`,
    name: p.name,
    logo: p.logo,
    websiteUrl: '',
  }));

  let logos;
  if (uploadedPartners.length > 0 && !cms.settings?.includeDefaultPartners) {
    logos = uploadedPartners;
  } else {
    logos = [...uploadedPartners, ...defaultPartners];
  }

  // Ensure each half of the marquee track has enough width for ultra-wide monitors
  const repeats = logos.length < 6 ? 2 : 1;
  const halfTrack = Array.from({ length: repeats }, () => logos).flat();
  const fadeFrom = surface === 'mint' ? 'from-[#F4F9F6]' : 'from-white';
  const durationSec = Math.max(22, Math.min(54, halfTrack.length * 2.8));

  return (
    <div className="pt-8 border-t border-slate-200/80">
      <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-slate-500 text-center mb-7">
        {heading}
      </p>

      <div
        className="relative w-full overflow-hidden py-1"
        aria-label="Global technology partners marquee"
      >
        {/* Left & Right Soft Edge Fades */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r ${fadeFrom} to-transparent`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l ${fadeFrom} to-transparent`}
        />

        <div
          className="tx-marquee-track items-center"
          style={{ animationDuration: `${durationSec}s` }}
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center gap-5 pr-5 shrink-0"
            >
              {halfTrack.map((partner, idx) => {
                const cardClasses = `h-[88px] w-[210px] sm:w-[235px] px-6 rounded-2xl ${cardBg} border border-slate-200/90 hover:border-[#00A859]/50 hover:shadow-md transition-all flex items-center justify-center shrink-0`;
                const imgEl = (
                  <img
                    src={partner.logo}
                    alt={dupIdx === 0 ? partner.name : ''}
                    className="max-h-[54px] max-w-full object-contain select-none"
                  />
                );

                if (partner.websiteUrl) {
                  return (
                    <a
                      key={`${dupIdx}-${idx}-${partner.key}`}
                      href={partner.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={dupIdx === 1 ? -1 : undefined}
                      className={cardClasses}
                      title={partner.name}
                    >
                      {imgEl}
                    </a>
                  );
                }

                return (
                  <div
                    key={`${dupIdx}-${idx}-${partner.key}`}
                    className={cardClasses}
                    title={partner.name}
                  >
                    {imgEl}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
