import React from 'react';
import ModernFormPageLayout from '../layouts/ModernFormPageLayout';
import CorporateClubForm from '../components/forms/CorporateClubForm';
import corporateFormImg from '../assets/images/section/form/corporate.png';

export default function CorporateForm() {
  return (
    <ModernFormPageLayout
      title="Corporate RoboClub Registration | TechnoXian Nigeria"
      description="Register a Corporate RoboClub employee team or inquire about corporate STEM sponsorships with TechnoXian Nigeria."
      eyebrow="Corporate RoboClub & CSR"
      heading="Register Your Organization's Robotics Club"
      lead="Designate your Corporate Liaison and Team Captain to launch a 10+ member employee club or community STEM sponsorship programme."
      backTo="/corporate-club"
      backLabel="Back to Corporate RoboClub"
      image={corporateFormImg}
      imageAlt="TechnoXian Corporate RoboClub"
      steps={[
        'Submit your organization details, Liaison, and Team Captain contacts.',
        'Receive your tailored Corporate Club or CSR Sponsorship onboarding pack.',
        'Unlock live online robotics training, 10 annual workshops, and branded kits.',
        'Represent your company brand at National Qualifiers and the WRC stage.',
      ]}
    >
      <CorporateClubForm />
    </ModernFormPageLayout>
  );
}