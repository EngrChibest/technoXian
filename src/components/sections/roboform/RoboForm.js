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
import InbuiltFormWrapper from '../../forms/InbuiltFormWrapper';
import { EMAIL_REGEX, submitFormToDatabase } from '../../../utils/formApi';

const LEARNING_MODELS = ['Virtual', 'Hybrid'];

const LEARNING_FOCUSES = [
  'Robotics',
  'Internet of Things {IoT}',
  'Embedded Systems',
  'Artificial Intelligence',
  'Virtual Reality',
  'Augmented Reality',
  'Cyber Security',
  'Data Science',
  'Machine Learning',
  'Android App Development',
  'Unmanned Aerial Vehicles {UAV}',
];

const INITIAL_STATE = {
  firstName: '',
  lastName: '',
  mobileNumber: '',
  email: '',
  cityOfResidence: '',
  educationalLevel: '',
  learningModel: '',
  institutionOrParent: '',
  learningFocus: '',
  extraEnquiries: '',
};

export default function RoboForm() {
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
    if (!formData.firstName.trim()) nextErrors.firstName = 'First Name is required.';
    if (!formData.lastName.trim()) nextErrors.lastName = 'Last Name is required.';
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
    if (!formData.learningModel) {
      nextErrors.learningModel = 'Please select a Learning Model.';
    }
    if (!formData.institutionOrParent.trim()) {
      nextErrors.institutionOrParent = 'Please specify Institution, Parent, or Individual.';
    }
    if (!formData.learningFocus) {
      nextErrors.learningFocus = 'Please pick a Learning Focus.';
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
    const result = await submitFormToDatabase('roboclub', formData, honeypot);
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
      title="RoboClub Interest Form"
      subtitle="Register your interest in joining a TechnoXian Nigeria RoboClub."
      submitLabel="Submit RoboClub Form"
      submitting={submitting}
      serverError={serverError}
      successMessage={successMessage}
      onCloseSuccess={() => setSuccessMessage('')}
      onSubmit={handleSubmit}
      honeypot={honeypot}
      onHoneypotChange={setHoneypot}
    >
      <Grid container spacing={2.5}>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="First Name"
            name="firstName"
            placeholder="Enter your first name here"
            value={formData.firstName}
            onChange={handleChange}
            error={Boolean(errors.firstName)}
            helperText={errors.firstName}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            required
            fullWidth
            label="Last Name"
            name="lastName"
            placeholder="Enter your last name here"
            value={formData.lastName}
            onChange={handleChange}
            error={Boolean(errors.lastName)}
            helperText={errors.lastName}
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

        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="Institution or Parent?"
            name="institutionOrParent"
            placeholder="Who is interested: a school, parent, or individual?"
            value={formData.institutionOrParent}
            onChange={handleChange}
            error={Boolean(errors.institutionOrParent)}
            helperText={errors.institutionOrParent || 'Who is interested: a school, parent, or individual'}
          />
        </Grid>

        <Grid item xs={12}>
          <FormControl component="fieldset" required error={Boolean(errors.learningModel)} fullWidth>
            <FormLabel component="legend" sx={{ fontWeight: 600, color: '#111827', mb: 0.5 }}>
              Learning Model?
            </FormLabel>
            <FormHelperText sx={{ mx: 0, mt: 0, mb: 0.5 }}>
              Virtual: Only online | Hybrid: Mixture of Online and In-person
            </FormHelperText>
            <RadioGroup row name="learningModel" value={formData.learningModel} onChange={handleChange}>
              {LEARNING_MODELS.map((option) => (
                <FormControlLabel
                  key={option}
                  value={option}
                  control={<Radio sx={{ '&.Mui-checked': { color: '#00A859' } }} />}
                  label={option}
                />
              ))}
            </RadioGroup>
            {errors.learningModel && <FormHelperText>{errors.learningModel}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <FormControl component="fieldset" required error={Boolean(errors.learningFocus)} fullWidth>
            <FormLabel component="legend" sx={{ fontWeight: 600, color: '#111827', mb: 0.5 }}>
              Learning Focus?
            </FormLabel>
            <FormHelperText sx={{ mx: 0, mt: 0, mb: 0.5 }}>
              Pick the course you want to learn
            </FormHelperText>
            <RadioGroup name="learningFocus" value={formData.learningFocus} onChange={handleChange}>
              <Grid container>
                {LEARNING_FOCUSES.map((course) => (
                  <Grid item xs={12} sm={6} key={course}>
                    <FormControlLabel
                      value={course}
                      control={<Radio sx={{ '&.Mui-checked': { color: '#00A859' } }} />}
                      label={course}
                    />
                  </Grid>
                ))}
              </Grid>
            </RadioGroup>
            {errors.learningFocus && <FormHelperText>{errors.learningFocus}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            minRows={3}
            label="Extra Enquiries? (Optional)"
            name="extraEnquiries"
            value={formData.extraEnquiries}
            onChange={handleChange}
          />
        </Grid>
      </Grid>
    </InbuiltFormWrapper>
  );
}