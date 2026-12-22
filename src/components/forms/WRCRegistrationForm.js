import React, { useState } from 'react';
import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
} from '@mui/material';
import InbuiltFormWrapper from './InbuiltFormWrapper';
import { EMAIL_REGEX, submitFormToDatabase } from '../../utils/formApi';

const INTEREST_OPTIONS = [
  'Participating in Competition',
  'Volunteer',
  'Sponsorship',
  'Visitor',
  'Organization/Institution',
  'Media',
  'Other',
];

const INITIAL_STATE = {
  fullName: '',
  mobileNumber: '',
  email: '',
  cityOfResidence: '',
  jobDesignation: '',
  interestCategory: '',
  interestOther: '',
};

export default function WRCRegistrationForm() {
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
    if (!formData.jobDesignation.trim()) {
      nextErrors.jobDesignation = 'Job Designation is required.';
    }
    if (!formData.interestCategory) {
      nextErrors.interestCategory = 'Please select what you are interested in.';
    }
    if (formData.interestCategory === 'Other' && !formData.interestOther.trim()) {
      nextErrors.interestOther = 'Please specify your area of interest.';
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
    const result = await submitFormToDatabase('wrc', formData, honeypot);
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
      title="WORLD ROBOTICS CHAMPIONSHIP"
      subtitle="Learning, Sharing, Competing, Winning! Register your interest to join youngsters from around the world competing across 10 robotics categories."
      submitLabel="Register for WRC"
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
            label="Job Designation"
            name="jobDesignation"
            value={formData.jobDesignation}
            onChange={handleChange}
            error={Boolean(errors.jobDesignation)}
            helperText={errors.jobDesignation}
          />
        </Grid>

        <Grid item xs={12}>
          <FormControl component="fieldset" required error={Boolean(errors.interestCategory)} fullWidth>
            <FormLabel component="legend" sx={{ fontWeight: 600, color: '#111827', mb: 0.5 }}>
              Interested In?
            </FormLabel>
            <RadioGroup
              name="interestCategory"
              value={formData.interestCategory}
              onChange={handleChange}
            >
              <Grid container>
                {INTEREST_OPTIONS.map((option) => (
                  <Grid item xs={12} sm={6} key={option}>
                    <FormControlLabel
                      value={option}
                      control={<Radio sx={{ '&.Mui-checked': { color: '#00A859' } }} />}
                      label={option}
                    />
                  </Grid>
                ))}
              </Grid>
            </RadioGroup>
            {errors.interestCategory && <FormHelperText>{errors.interestCategory}</FormHelperText>}
          </FormControl>
        </Grid>

        {formData.interestCategory === 'Other' && (
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="Please specify"
              name="interestOther"
              value={formData.interestOther}
              onChange={handleChange}
              error={Boolean(errors.interestOther)}
              helperText={errors.interestOther}
            />
          </Grid>
        )}
      </Grid>
    </InbuiltFormWrapper>
  );
}
