import React, { useState } from 'react';
import { Grid, TextField } from '@mui/material';
import InbuiltFormWrapper from './InbuiltFormWrapper';
import { EMAIL_REGEX, submitFormToDatabase } from '../../utils/formApi';

const INITIAL_STATE = {
  entityName: '',
  address: '',
  cityStateCountry: '',
  repName: '',
  jobDesignation: '',
  repEmail: '',
  repPhone: '',
};

export default function NXRLabInquiryForm() {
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
    if (!formData.entityName.trim()) {
      nextErrors.entityName = 'Institute/Corporate/Entity Name is required.';
    }
    if (!formData.address.trim()) {
      nextErrors.address = 'Address is required.';
    }
    if (!formData.cityStateCountry.trim()) {
      nextErrors.cityStateCountry = 'City, State, Country is required.';
    }
    if (!formData.repName.trim()) {
      nextErrors.repName = "Name of Organization's Rep is required.";
    }
    if (!formData.jobDesignation.trim()) {
      nextErrors.jobDesignation = 'Job Designation is required.';
    }
    if (!formData.repEmail.trim()) {
      nextErrors.repEmail = "Email Address of Organization's Rep is required.";
    } else if (!EMAIL_REGEX.test(formData.repEmail.trim())) {
      nextErrors.repEmail = 'Please enter a valid email address.';
    }
    if (!formData.repPhone.trim()) {
      nextErrors.repPhone = "Contact Number of Organization's Rep is required.";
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
    const result = await submitFormToDatabase('nxr_lab', formData, honeypot);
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
      title="NXR LAB Inquiry"
      subtitle="Submit your institution or organization details to request an NXR Innovation Lab setup."
      submitLabel="Submit NXR LAB Inquiry"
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
            label="Institute / Corporate / Entity Name"
            name="entityName"
            value={formData.entityName}
            onChange={handleChange}
            error={Boolean(errors.entityName)}
            helperText={errors.entityName}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            error={Boolean(errors.address)}
            helperText={errors.address}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="City, State, Country"
            name="cityStateCountry"
            placeholder="e.g. Lagos, Lagos State, Nigeria"
            value={formData.cityStateCountry}
            onChange={handleChange}
            error={Boolean(errors.cityStateCountry)}
            helperText={errors.cityStateCountry}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Name of Organization's Rep"
            name="repName"
            value={formData.repName}
            onChange={handleChange}
            error={Boolean(errors.repName)}
            helperText={errors.repName}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Job Designation"
            name="jobDesignation"
            value={formData.jobDesignation}
            onChange={handleChange}
            error={Boolean(errors.jobDesignation)}
            helperText={errors.jobDesignation}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Email Address of Organization's Rep"
            name="repEmail"
            type="email"
            placeholder="Example: user@website.com"
            value={formData.repEmail}
            onChange={handleChange}
            error={Boolean(errors.repEmail)}
            helperText={errors.repEmail}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Contact Number of Organization's Rep"
            name="repPhone"
            type="tel"
            placeholder="Example: +234 915 644 4478"
            value={formData.repPhone}
            onChange={handleChange}
            error={Boolean(errors.repPhone)}
            helperText={errors.repPhone}
          />
        </Grid>
      </Grid>
    </InbuiltFormWrapper>
  );
}
