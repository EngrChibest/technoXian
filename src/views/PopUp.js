import React from 'react';
import ModernFormPageLayout from '../layouts/ModernFormPageLayout';
import WRCRegistrationForm from '../components/forms/WRCRegistrationForm';
import wrcFormImg from '../assets/images/section/form/nxr-lab.jpg';

export default function PopUp() {
  return (
    <ModernFormPageLayout
      title="World Robotics Championship Registration | TechnoXian Nigeria"
      description="Register your team's interest for TechnoXian World Robotics Championship (WRC) qualifiers across 10 robotics and innovation arenas."
      eyebrow="World Robotics Championship"
      heading="Register Your Team for WRC Qualifiers"
      lead="Select your competition categories and team profile to receive official arena rulebooks, Nigerian qualifier dates, and build-support options."
      backTo="/robotics-competition"
      backLabel="Back to All 10 WRC Arenas"
      image={wrcFormImg}
      imageAlt="World Robotics Championship Registration"
      steps={[
        'Submit your team, school, or independent builder registration details.',
        'Receive official category rulebooks and arena dimensions for your chosen events.',
        'Get notified first when Nigerian National Qualifier slots open.',
        'Access optional RoboClub build mentorship ahead of competition day.',
      ]}
    >
      <WRCRegistrationForm />
    </ModernFormPageLayout>
  );
}