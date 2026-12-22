import React, { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from '@mui/material';
import InbuiltFormWrapper from './InbuiltFormWrapper';
import { EMAIL_REGEX, submitFormToDatabase } from '../../utils/formApi';

const STEPS = [
  'Organization Details',
  'Liaison Details',
  'Team Coordinator / Captain',
];

const MEMBERSHIP_PLANS = [
  'Basic Membership Plan',
  'Premium Membership Plan',
  'Corporate Membership Plan',
];

const INITIAL_STATE = {
  // Section 1: Organization Details
  entityName: '',
  address: '',
  cityStateCountry: '',
  repName: '',
  repEmail: '',
  repPhone: '',
  // Section 2: Liaison Details
  liaisonFullName: '',
  liaisonMobile: '',
  liaisonEmail: '',
  liaisonDesignation: '',
  // Section 3: Team Coordinator / Captain Details
  captainFullName: '',
  captainMobile: '',
  captainEmail: '',
  clubName: '',
  membershipPlan: '',
};

export default function CorporateClubForm() {
  const [activeStep, setActiveStep] = useState(0);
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

  const validateStep = (step) => {
    const nextErrors = {};

    if (step === 0 || step === 'all') {
      if (!formData.entityName.trim()) nextErrors.entityName = 'Institute/Corporate/Entity Name is required.';
      if (!formData.address.trim()) nextErrors.address = 'Address is required.';
      if (!formData.cityStateCountry.trim()) nextErrors.cityStateCountry = 'City, State, Country is required.';
      if (!formData.repName.trim()) nextErrors.repName = "Name of Organization's Rep is required.";
      if (!formData.repEmail.trim()) {
        nextErrors.repEmail = "Email Address of Organization's Rep is required.";
      } else if (!EMAIL_REGEX.test(formData.repEmail.trim())) {
        nextErrors.repEmail = 'Please enter a valid email address.';
      }
      if (!formData.repPhone.trim()) nextErrors.repPhone = "Contact Number of Organization's Rep is required.";
    }

    if (step === 1 || step === 'all') {
      if (!formData.liaisonFullName.trim()) nextErrors.liaisonFullName = 'Liaison Full Name is required.';
      if (!formData.liaisonMobile.trim()) nextErrors.liaisonMobile = 'Liaison Mobile Number is required.';
      if (!formData.liaisonEmail.trim()) {
        nextErrors.liaisonEmail = 'Liaison Email Address is required.';
      } else if (!EMAIL_REGEX.test(formData.liaisonEmail.trim())) {
        nextErrors.liaisonEmail = 'Please enter a valid email address.';
      }
      if (!formData.liaisonDesignation.trim()) nextErrors.liaisonDesignation = 'Job Designation is required.';
    }

    if (step === 2 || step === 'all') {
      if (!formData.captainFullName.trim()) nextErrors.captainFullName = 'Captain Full Name is required.';
      if (!formData.captainMobile.trim()) nextErrors.captainMobile = 'Captain Mobile Number is required.';
      if (!formData.captainEmail.trim()) {
        nextErrors.captainEmail = 'Captain Email Address is required.';
      } else if (!EMAIL_REGEX.test(formData.captainEmail.trim())) {
        nextErrors.captainEmail = 'Please enter a valid email address.';
      }
      if (!formData.clubName.trim()) nextErrors.clubName = 'Club Name is required.';
      if (!formData.membershipPlan) nextErrors.membershipPlan = 'Please choose a Membership Plan.';
    }

    return nextErrors;
  };

  const handleNext = () => {
    setServerError('');
    const stepErrors = validateStep(activeStep);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setServerError('');
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (activeStep < STEPS.length - 1) {
      handleNext();
      return;
    }

    const validationErrors = validateStep('all');
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await submitFormToDatabase('corporate', formData, honeypot);
    setSubmitting(false);

    if (result.ok) {
      setSuccessMessage(result.message);
      setFormData(INITIAL_STATE);
      setErrors({});
      setActiveStep(0);
    } else {
      if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
      }
      setServerError(result.message);
    }
  };

  return (
    <InbuiltFormWrapper
      title="Corporate Club Registration"
      subtitle="Complete all three sections to register your organization and RoboClub."
      hideDefaultSubmit
      submitting={submitting}
      serverError={serverError}
      successMessage={successMessage}
      onCloseSuccess={() => setSuccessMessage('')}
      onSubmit={handleSubmit}
      honeypot={honeypot}
      onHoneypotChange={setHoneypot}
    >
      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3.5 }}>
        {STEPS.map((label) => (
          <Step
            key={label}
            sx={{
              '& .MuiStepIcon-root.Mui-active': { color: '#00A859' },
              '& .MuiStepIcon-root.Mui-completed': { color: '#00A859' },
            }}
          >
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <Grid container spacing={2.5}>
          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#111827' }}>
              Section 1: Organization Details
            </Typography>
          </Grid>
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
              placeholder="e.g. Abuja, FCT, Nigeria"
              value={formData.cityStateCountry}
              onChange={handleChange}
              error={Boolean(errors.cityStateCountry)}
              helperText={errors.cityStateCountry}
            />
          </Grid>
          <Grid item xs={12}>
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
      )}

      {activeStep === 1 && (
        <Grid container spacing={2.5}>
          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#111827' }}>
              Section 2: Liaison Details
            </Typography>
            <Typography variant="body2" sx={{ color: '#4B5563' }}>
              The individual who acts as a project manager or who is responsible for managing the team.
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="Full Name"
              name="liaisonFullName"
              placeholder="Your first and last name"
              value={formData.liaisonFullName}
              onChange={handleChange}
              error={Boolean(errors.liaisonFullName)}
              helperText={errors.liaisonFullName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Mobile Number"
              name="liaisonMobile"
              type="tel"
              placeholder="Example: +234 915 644 4478"
              value={formData.liaisonMobile}
              onChange={handleChange}
              error={Boolean(errors.liaisonMobile)}
              helperText={errors.liaisonMobile || 'Example: +234 915 644 4478'}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Email Address"
              name="liaisonEmail"
              type="email"
              placeholder="Example: user@website.com"
              value={formData.liaisonEmail}
              onChange={handleChange}
              error={Boolean(errors.liaisonEmail)}
              helperText={errors.liaisonEmail || 'Example: user@website.com'}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="Job Designation"
              name="liaisonDesignation"
              value={formData.liaisonDesignation}
              onChange={handleChange}
              error={Boolean(errors.liaisonDesignation)}
              helperText={errors.liaisonDesignation}
            />
          </Grid>
        </Grid>
      )}

      {activeStep === 2 && (
        <Grid container spacing={2.5}>
          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#111827' }}>
              Section 3: Team Coordinator / Captain Details
            </Typography>
            <Typography variant="body2" sx={{ color: '#4B5563' }}>
              A member of the team who will be leading the team.
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="Full Name"
              name="captainFullName"
              placeholder="Your first and last name"
              value={formData.captainFullName}
              onChange={handleChange}
              error={Boolean(errors.captainFullName)}
              helperText={errors.captainFullName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Mobile Number"
              name="captainMobile"
              type="tel"
              placeholder="Example: +234 915 644 4478"
              value={formData.captainMobile}
              onChange={handleChange}
              error={Boolean(errors.captainMobile)}
              helperText={errors.captainMobile || 'Example: +234 915 644 4478'}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Email Address"
              name="captainEmail"
              type="email"
              placeholder="Example: user@website.com"
              value={formData.captainEmail}
              onChange={handleChange}
              error={Boolean(errors.captainEmail)}
              helperText={errors.captainEmail || 'Example: user@website.com'}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              required
              fullWidth
              label="Club Name"
              name="clubName"
              placeholder="Name of your RoboClub"
              value={formData.clubName}
              onChange={handleChange}
              error={Boolean(errors.clubName)}
              helperText={errors.clubName || 'Name Of Your RoboClub'}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl component="fieldset" required error={Boolean(errors.membershipPlan)} fullWidth>
              <FormLabel component="legend" sx={{ fontWeight: 600, color: '#111827', mb: 0.5 }}>
                Membership Plan
              </FormLabel>
              <RadioGroup name="membershipPlan" value={formData.membershipPlan} onChange={handleChange}>
                {MEMBERSHIP_PLANS.map((plan) => (
                  <FormControlLabel
                    key={plan}
                    value={plan}
                    control={<Radio sx={{ '&.Mui-checked': { color: '#00A859' } }} />}
                    label={plan}
                  />
                ))}
              </RadioGroup>
              {errors.membershipPlan && <FormHelperText>{errors.membershipPlan}</FormHelperText>}
            </FormControl>
          </Grid>
        </Grid>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 3.5 }}>
        <Button
          variant="outlined"
          disabled={activeStep === 0 || submitting}
          onClick={handleBack}
          sx={{
            borderColor: '#00A859',
            color: '#00A859',
            px: 3,
            py: 1.2,
            borderRadius: '10px',
            textTransform: 'none',
          }}
        >
          Back
        </Button>

        {activeStep < STEPS.length - 1 ? (
          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              backgroundColor: '#00A859',
              '&:hover': { backgroundColor: '#008C4A' },
              px: 4,
              py: 1.2,
              borderRadius: '10px',
              fontWeight: 600,
              textTransform: 'none',
            }}
          >
            Next Section
          </Button>
        ) : (
          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            sx={{
              backgroundColor: '#00A859',
              '&:hover': { backgroundColor: '#008C4A' },
              px: 4,
              py: 1.2,
              borderRadius: '10px',
              fontWeight: 600,
              textTransform: 'none',
            }}
          >
            {submitting ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <CircularProgress size={20} color="inherit" />
                <span>Submitting...</span>
              </Box>
            ) : (
              'Submit Registration'
            )}
          </Button>
        )}
      </Box>
    </InbuiltFormWrapper>
  );
}
