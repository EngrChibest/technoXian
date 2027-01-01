import React from 'react';
import ModernFormPageLayout from '../layouts/ModernFormPageLayout';
import NXRLabInquiryForm from '../components/forms/NXRLabInquiryForm';
import nxrFormImg from '../assets/images/section/form/nxr-lab.jpg';

export default function NXRLabForm() {
  return (
    <ModernFormPageLayout
      title="Request NXR Innovation Lab Setup | TechnoXian Nigeria"
      description="Request a turnkey AICRA-certified NXR Robotics, AI, IoT, UAV, and 3D Printing Laboratory proposal powered by Abira Automation."
      eyebrow="NXR Innovation Laboratory"
      heading="Equip Your Campus With a Turnkey NXR Robotics & AI Lab"
      lead="Share your institution's profile to compare Institute Membership and Zero Inception Cost lab plans powered by Abira Automation."
      backTo="/nxr-lab"
      backLabel="Back to NXR Innovation Lab"
      image={nxrFormImg}
      imageAlt="TechnoXian NXR Innovation Lab Setup"
      steps={[
        'Our technical team reviews your campus size, student count, and lab space.',
        'Receive a tailored equipment Bill of Quantities (6 bays) and pricing structure.',
        'Review weekly trainer deployment and Faculty Train-The-Trainer (TTT) schedules.',
        'Commission your AICRA-certified lab and launch student certification tracks.',
      ]}
    >
      <NXRLabInquiryForm />
    </ModernFormPageLayout>
  );
}