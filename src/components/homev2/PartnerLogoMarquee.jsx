import React from 'react';
import { INSTITUTIONAL_PARTNERS } from '../../data/homeV2Data';

/**
 * Infinite smooth sliding marquee for TechnoXian's institutional partner logos.
 * Pauses gracefully on hover and uses soft edge fades matching the section background.
 */
export default function PartnerLogoMarquee({
  surface = 'white',
  cardBg = 'bg-[#F8FAFC]',
  heading = 'Recognized & Supported by Global Technology Partners',
}) {
  const halfTrack = [...INSTITUTIONAL_PARTNERS, ...INSTITUTIONAL_PARTNERS];
  const fadeFrom = surface === 'mint' ? 'from-[#F4F9F6]' : 'from-white';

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
          style={{ animationDuration: '28s' }}
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center gap-5 pr-5 shrink-0"
            >
              {halfTrack.map((partner, idx) => (
                <div
                  key={`${dupIdx}-${idx}-${partner.name}`}
                  className={`h-[88px] w-[210px] sm:w-[235px] px-6 rounded-2xl ${cardBg} border border-slate-200/90 hover:border-[#00A859]/50 hover:shadow-md transition-all flex items-center justify-center shrink-0`}
                  title={partner.name}
                >
                  <img
                    src={partner.logo}
                    alt={dupIdx === 0 ? partner.name : ''}
                    className="max-h-[54px] max-w-full object-contain select-none"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
