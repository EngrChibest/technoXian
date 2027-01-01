import React from 'react';
import ModernFormPageLayout from '../layouts/ModernFormPageLayout';
import RoboForm from '../components/sections/roboform/RoboForm';
import roboClubFormImg from '../assets/images/section/form/roboclub.jpg';

export default function RoboClubForm() {
  return (
    <ModernFormPageLayout
      title="Register for TX RoboClub | TechnoXian Nigeria"
      description="Enroll as an individual learner aged 7+ or register a school, college, or neighborhood TechnoXian RoboClub team in Nigeria."
      eyebrow="TX RoboClub Registration"
      heading="Join Nigeria's Hands-On Robotics Builder Network"
      lead="Register an individual learner aged 7+ for live virtual sessions, or launch a campus/community RoboClub team of 10+ members."
      backTo="/robotics-club"
      backLabel="Back to TX RoboClub Overview"
      image={roboClubFormImg}
      imageAlt="TechnoXian RoboClub Registration"
      steps={[
        'Complete your learner, parent, or school club profile in under 2 minutes.',
        'Receive onboarding details, Learning Portal access instructions, and schedule options.',
        'Join live mentor sessions or begin weekly physical coaching with your team.',
        'Earn verified certificates and prepare for National & WRC challenges.',
      ]}
    >
      <RoboForm />
    </ModernFormPageLayout>
  );
}