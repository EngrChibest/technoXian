import React, { useState } from 'react';
import { Grid, Box, Collapse, IconButton, Alert } from '@mui/material';
import PrimaryButton from '../../elements/PrimaryButton';
import CloseIcon from '@mui/icons-material/Close';
import { EMAIL_REGEX, submitFormToDatabase } from '../../../utils/formApi';

function Newsletter() {
  const [alertState, setAlertState] = useState({ open: false, severity: 'success', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({ fullName: '', email: '' });

  function validateForm(values) {
    const errors = [];
    if (!values.fullName.trim()) {
      errors.push('Name is required.');
    } else if (values.fullName.trim().length > 150) {
      errors.push('Name cannot exceed 150 characters.');
    } else if (!isNaN(values.fullName.trim())) {
      errors.push('Please enter a valid name.');
    }

    if (!values.email.trim()) {
      errors.push('Email is required.');
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      errors.push('Please enter a valid email address.');
    }
    return errors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function submitForm(event) {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (validationErrors.length > 0) {
      setAlertState({
        open: true,
        severity: 'error',
        message: validationErrors.join(' '),
      });
      return;
    }

    setSubmitting(true);
    const result = await submitFormToDatabase('newsletter', formData, honeypot);
    setSubmitting(false);

    if (result.ok) {
      setFormData({ fullName: '', email: '' });
      setAlertState({
        open: true,
        severity: 'success',
        message: result.message || 'Thank You For Subscribing',
      });
    } else {
      setAlertState({
        open: true,
        severity: 'error',
        message: result.message || 'Unable to subscribe right now. Please try again.',
      });
    }
  }

  return (
    <div style={{ textAlign: 'center', backgroundColor: '#F4F4F4', paddingBottom: '4%', marginTop: '10%' }} className='newletter-mobile' data-aos="fade-up">
      <Grid container>
        <Grid item xs={12} sm={12} md={12} sx={{ marginTop: '1%' }}>
          {alertState.message && (
            <center>
              <Collapse in={alertState.open}>
                <Alert
                  severity={alertState.severity}
                  variant="filled"
                  action={
                    <IconButton
                      aria-label="close"
                      color="inherit"
                      size="small"
                      onClick={() => setAlertState((prev) => ({ ...prev, open: false }))}
                    >
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                  }
                  className='alert-width'
                >
                  {alertState.message}
                </Alert>
              </Collapse>
            </center>
          )}
          <Box>
            <h3 id='newsletter-text'>Subscribe to our newsletter</h3>
            <p id='newsletter-text'>and be the first to be notified of any current updates </p>
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={12}>
          <Box
            component="form"
            sx={{
              '& > :not(style)': { m: 1, width: '100%' },
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
            }}
            className='form-width'
            noValidate
            autoComplete="off"
            onSubmit={submitForm}
          >
            <Box sx={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </Box>
            <Grid container spacing={0}>
              <Grid item xs={12} sm={12} md={12}>
                <center>
                  <input
                    className='border-white subform-width-1'
                    id="outlined-basic-1"
                    placeholder='Name'
                    type="text"
                    name='fullName'
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                  <input
                    className='border-white subform-width-2'
                    id="outlined-basic-2"
                    placeholder='Email Address'
                    type="email"
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <div className='job-subscribe-btn' style={{ opacity: submitting ? 0.7 : 1, pointerEvents: submitting ? 'none' : 'auto' }}>
                    <PrimaryButton bgColor={'#00A859'} text={submitting ? 'Subscribing...' : 'Subscribe'} />
                  </div>
                </center>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </div>
  );
}

export default Newsletter;