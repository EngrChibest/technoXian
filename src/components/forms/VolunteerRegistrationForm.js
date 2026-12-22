import React, { useState } from 'react';
import { Grid, TextField } from '@mui/material';
import InbuiltFormWrapper from './InbuiltFormWrapper';
import { EMAIL_REGEX, submitFormToDatabase } from '../../utils/formApi';

const INITIAL_STATE = {
  fullName: '',
  mobileNumber: '',
  email: '',
  cityOfResidence: '',
  educationalLevel: '',
  institutionName: '',
  jobDesignation: '',
};

export default function VolunteerRegistrationForm() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!formData.mobileNumber.trim()) nextErrors.mobileNumber = 'Mobile Number is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.cityOfResidence.trim()) {
      nextErrors.cityOfResidence = 'Current City of Residence is required.';
    }
    if (!formData.educationalLevel.trim()) {
      nextErrors.educationalLevel = 'Educational Level is required.';
    }
    if (!formData.institutionName.trim()) {
      nextErrors.institutionName = 'Name of Institution is required.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitFormToDatabase('volunteer', formData, honeypot);
    setSubmitting(false);

    if (result.ok) {
      setSuccessMessage(result.message);
      setFormData(INITIAL_STATE);
      setErrors({});
    } else {
      if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
      }
      setServerError(result.message);
    }
  };

  return (
    <InbuiltFormWrapper
      title="Volunteer Registration Form"
      subtitle="Fill in your details below to volunteer with TechnoXian Nigeria."
      notice="Note: Competition participants cannot be admitted as volunteers."
      submitLabel="Submit Volunteer Application"
      submitting={submitting}
      serverError={serverError}
      successMessage={successMessage}
      onCloseSuccess={() => setSuccessMessage('')}
      onSubmit={handleSubmit}
      honeypot={honeypot}
      onHoneypotChange={setHoneypot}
    >
      <Grid container spacing={2.5}>
        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="Full Name"
            name="fullName"
            placeholder="Your first and last name"
            value={formData.fullName}
            onChange={handleChange}
            error={Boolean(errors.fullName)}
            helperText={errors.fullName}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Mobile Number"
            name="mobileNumber"
            type="tel"
            placeholder="Example: +234 915 644 4478"
            value={formData.mobileNumber}
            onChange={handleChange}
            error={Boolean(errors.mobileNumber)}
            helperText={errors.mobileNumber || 'Example: +234 915 644 4478'}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            placeholder="Example: user@website.com"
            value={formData.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email || 'Example: user@website.com'}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="City of Residence"
            name="cityOfResidence"
            placeholder="e.g. Abuja, Lagos"
            value={formData.cityOfResidence}
            onChange={handleChange}
            error={Boolean(errors.cityOfResidence)}
            helperText={errors.cityOfResidence}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Educational Level"
            name="educationalLevel"
            placeholder="Primary-Secondary-Tertiary-Professional"
            value={formData.educationalLevel}
            onChange={handleChange}
            error={Boolean(errors.educationalLevel)}
            helperText={errors.educationalLevel || 'Primary / Secondary / Tertiary / Professional'}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Name of Institution"
            name="institutionName"
            placeholder="Office or School"
            value={formData.institutionName}
            onChange={handleChange}
            error={Boolean(errors.institutionName)}
            helperText={errors.institutionName || 'Office or School'}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Job Designation (Optional)"
            name="jobDesignation"
            value={formData.jobDesignation}
            onChange={handleChange}
          />
        </Grid>
      </Grid>
    </InbuiltFormWrapper>
  );
}
