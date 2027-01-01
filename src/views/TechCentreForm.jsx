import React from 'react';
import ModernFormPageLayout from '../layouts/ModernFormPageLayout';
import TechCentrePartnershipForm from '../components/forms/TechCentrePartnershipForm';
import techCentreHeroImg from '../assets/images/section/tech-centre/tech-centre-hero.jpg';

export default function TechCentreForm() {
  return (
    <ModernFormPageLayout
      title="Apply for School Tech Centre Partnership | TechnoXian Nigeria"
      description="Request a tailored Co-Branded School Tech Centre proposal, 20-minute walkthrough, and Free 1-Day Campus Experience Day with TechnoXian Nigeria."
      eyebrow="Joint Tech Centre Partnership"
      heading="Bring a Co-Branded Tech Centre to Your Campus"
      lead="Submit your school profile to receive our tailored Commercial Schedule (Hub or Franchise) and arrange a brief 20-minute campus walkthrough."
      backTo="/tech-centre"
      backLabel="Back to School Tech Centres Overview"
      image={techCentreHeroImg}
      imageAlt="TechnoXian Co-Branded School Tech Centre"
      steps={[
        'Our Partnerships team reviews your campus profile and sends your tailored Commercial Schedule within 24 hours.',
        'We schedule a 20-minute facility walkthrough to review classrooms, power & storage.',
        'We host a Free 1-Day Campus Robotics & AI Experience Day for your students and parents.',
        'Once initial enrolment is confirmed via Paystack, we finalize the MOU and launch Week 1!',
      ]}
    >
      <TechCentrePartnershipForm />
    </ModernFormPageLayout>
  );
}
