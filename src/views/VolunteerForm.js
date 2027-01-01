import React from 'react';
import ModernFormPageLayout from '../layouts/ModernFormPageLayout';
import VolunteerRegistrationForm from '../components/forms/VolunteerRegistrationForm';
import volunteerFormImg from '../assets/images/section/form/volunteer.jpg';

export default function VolunteerForm() {
  return (
    <ModernFormPageLayout
      title="Apply to Volunteer | TechnoXian Nigeria"
      description="Apply to volunteer as a referee, judge, robot inspector, field advisor, or event coordinator with TechnoXian Nigeria."
      eyebrow="Volunteer Application"
      heading="Join Our Championship & Community Volunteer Corps"
      lead="Tell us your background, preferred event role, and availability so our Volunteer Coordinator can plug you into upcoming robotics events."
      backTo="/volunteer"
      backLabel="Back to Volunteer Roles & Requirements"
      image={volunteerFormImg}
      imageAlt="TechnoXian Nigeria Volunteers"
      steps={[
        'Submit your skills, education/professional background, and preferred role.',
        'Our Volunteer Coordinator reviews and confirms role placement before event dates.',
        'Attend a focused pre-event arena rules & safety orientation session.',
        'Lead on-site operations and earn official TechnoXian volunteer recognition.',
      ]}
    >
      <VolunteerRegistrationForm />
    </ModernFormPageLayout>
  );
}