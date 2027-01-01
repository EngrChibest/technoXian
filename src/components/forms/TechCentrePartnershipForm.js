import React, { useEffect, useState } from 'react';
import { Grid, MenuItem, TextField } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import InbuiltFormWrapper from './InbuiltFormWrapper';
import { EMAIL_REGEX, submitFormToDatabase } from '../../utils/formApi';

const MODEL_OPTIONS = [
  'Hub Model — Zero Upfront (25%–40% Tiered Share)',
  'Franchise Model — Full Ownership (₦1M + 15% Royalty)',
  'Undecided — Recommend During Walkthrough',
];

const CAPACITY_OPTIONS = [
  '15–34 Students (Launch Tier · 75/25)',
  '35–59 Students (Target Tier · 70/30)',
  '60+ Students (Scale Tier · 60/40)',
];

const INITIAL_STATE = {
  schoolName: '',
  address: '',
  cityState: '',
  repName: '',
  jobDesignation: '',
  repEmail: '',
  repPhone: '',
  partnershipModel: MODEL_OPTIONS[0],
  studentCapacity: CAPACITY_OPTIONS[0],
  preferredWalkthrough: '',
  notes: '',
};

export default function TechCentrePartnershipForm() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const modelParam = (searchParams.get('model') || '').toLowerCase();
    if (modelParam === 'franchise') {
      setFormData((prev) => ({ ...prev, partnershipModel: MODEL_OPTIONS[1] }));
    } else if (modelParam === 'hub') {
      setFormData((prev) => ({ ...prev, partnershipModel: MODEL_OPTIONS[0] }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.schoolName.trim()) {
      nextErrors.schoolName = 'School / Institution Name is required.';
    }
    if (!formData.address.trim()) {
      nextErrors.address = 'Campus Address is required.';
    }
    if (!formData.cityState.trim()) {
      nextErrors.cityState = 'Area, City & State is required.';
    }
    if (!formData.repName.trim()) {
      nextErrors.repName = 'Contact Person Full Name is required.';
    }
    if (!formData.jobDesignation.trim()) {
      nextErrors.jobDesignation = 'Job Designation is required.';
    }
    if (!formData.repEmail.trim()) {
      nextErrors.repEmail = 'Email Address is required.';
    } else if (!EMAIL_REGEX.test(formData.repEmail.trim())) {
      nextErrors.repEmail = 'Please enter a valid email address.';
    }
    if (!formData.repPhone.trim()) {
      nextErrors.repPhone = 'Contact Phone Number is required.';
    }
    if (!formData.partnershipModel.trim()) {
      nextErrors.partnershipModel = 'Please select a preferred partnership model.';
    }
    if (!formData.studentCapacity.trim()) {
      nextErrors.studentCapacity = 'Please select an estimated cohort size.';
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
    const result = await submitFormToDatabase('tech_centre', formData, honeypot);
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
      title="School Tech Centre Partnership & Walkthrough Request"
      subtitle="Submit your school details to schedule a 20-minute facility walkthrough and review either the Zero-CapEx Hub Model or the School Franchise Model."
      submitLabel="Request Walkthrough & Partnership"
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
            id="tc-form-school-name"
            label="School / Institution Name"
            name="schoolName"
            placeholder="e.g. Greenfield International Academy"
            value={formData.schoolName}
            onChange={handleChange}
            error={Boolean(errors.schoolName)}
            helperText={errors.schoolName}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            id="tc-form-address"
            label="Campus Street Address"
            name="address"
            placeholder="e.g. Plot 14, FHA Estate, Lugbe"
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
            id="tc-form-city-state"
            label="Area, City & State"
            name="cityState"
            placeholder="e.g. FHA, Lugbe, Abuja (FCT)"
            value={formData.cityState}
            onChange={handleChange}
            error={Boolean(errors.cityState)}
            helperText={errors.cityState}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            id="tc-form-rep-name"
            label="Rep Full Name"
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
            id="tc-form-designation"
            label="Job Designation"
            name="jobDesignation"
            placeholder="e.g. Proprietor, Principal, Director"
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
            id="tc-form-email"
            label="Rep Email Address"
            name="repEmail"
            type="email"
            placeholder="e.g. principal@yourschool.edu.ng"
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
            id="tc-form-phone"
            label="Rep Phone / WhatsApp"
            name="repPhone"
            type="tel"
            placeholder="e.g. +234 916 060 5054"
            value={formData.repPhone}
            onChange={handleChange}
            error={Boolean(errors.repPhone)}
            helperText={errors.repPhone}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            select
            required
            fullWidth
            id="tc-form-model"
            label="Preferred Partnership Model"
            name="partnershipModel"
            value={formData.partnershipModel}
            onChange={handleChange}
            error={Boolean(errors.partnershipModel)}
            helperText={errors.partnershipModel}
          >
            {MODEL_OPTIONS.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            select
            required
            fullWidth
            id="tc-form-capacity"
            label="Estimated Cohort Size"
            name="studentCapacity"
            value={formData.studentCapacity}
            onChange={handleChange}
            error={Boolean(errors.studentCapacity)}
            helperText={errors.studentCapacity}
          >
            {CAPACITY_OPTIONS.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            id="tc-form-walkthrough"
            label="Preferred Walkthrough Slot"
            name="preferredWalkthrough"
            placeholder="e.g. Thu 11:00 AM or Fri 2:00 PM"
            value={formData.preferredWalkthrough}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            minRows={3}
            id="tc-form-notes"
            label="Campus Facilities & Notes (Optional)"
            name="notes"
            placeholder="Share classroom availability (after-school / Saturdays / holidays), base power setup, lockable storage availability, or questions."
            value={formData.notes}
            onChange={handleChange}
          />
        </Grid>
      </Grid>
    </InbuiltFormWrapper>
  );
}
