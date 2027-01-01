import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Grid } from '@mui/material';
import { ArrowLeft, CheckCircle2, Phone, Mail } from 'lucide-react';
import LayoutDefault from '../layouts/LayoutDefault';
import TechCentrePartnershipForm from '../components/forms/TechCentrePartnershipForm';
import techCentreHeroImg from '../assets/images/section/tech-centre/tech-centre-hero.jpg';

export default function TechCentreForm() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Apply for School Tech Centre Partnership | TechnoXian Nigeria';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <LayoutDefault>
      <div className="container-sm" style={{ paddingBottom: '72px' }}>
        <Grid
          container
          spacing={4}
          sx={{ mt: { xs: '110px', md: '130px' }, mx: 'auto', alignItems: 'flex-start' }}
        >
          <Grid item xs={12} md={5}>
            <div className="tx-tc-page space-y-[20px]">
              <Link
                to="/tech-centre"
                className="inline-flex items-center gap-[6px] text-[13.5px] font-bold text-[#007A41] hover:text-[#00A859]"
              >
                <ArrowLeft size={16} />
                Back to School Tech Centres Overview
              </Link>

              <div className="rounded-[18px] overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
                <img
                  src={techCentreHeroImg}
                  alt="TechnoXian Co-Branded School Tech Centre"
                  className="w-full h-[230px] object-cover block"
                />
                <div className="p-[22px] space-y-[14px]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A41]">
                    Joint Tech Centre Partnership
                  </p>
                  <h2 className="text-[20px] font-extrabold text-[#0F172A]">
                    What Happens Next?
                  </h2>
                  <ul className="space-y-[10px] list-none">
                    {[
                      'Our Partnerships team reviews your campus profile and sends your tailored Commercial Schedule within 24 hours.',
                      'We schedule a 20-minute facility walkthrough to review classrooms, power & storage.',
                      'We host a Free 1-Day Campus Robotics & AI Experience Day for your students and parents.',
                      'Once initial enrolment is confirmed via Paystack, we finalize the MOU and launch Week 1!',
                    ].map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-[9px] text-[13.5px] text-[#475569] leading-[1.55]"
                      >
                        <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-[3px]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-[14px] border-t border-[#E2E8F0] space-y-[6px] text-[13px] text-[#334155]">
                    <p className="font-bold text-[#0F172A]">Prefer to call directly?</p>
                    <p className="flex items-center gap-[8px]">
                      <Phone size={14} className="text-[#00A859]" />
                      <span>0916 060 5054 · 0915 644 4478</span>
                    </p>
                    <p className="flex items-center gap-[8px]">
                      <Mail size={14} className="text-[#00A859]" />
                      <span>info@technoxiannigeria.com</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12} md={7}>
            <TechCentrePartnershipForm />
          </Grid>
        </Grid>
      </div>
    </LayoutDefault>
  );
}
