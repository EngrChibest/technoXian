import React, { useState } from 'react';
import { Box, Button, Modal, TextField, Typography } from '@mui/material';
import PrimaryButton from '../../elements/PrimaryButton';
import ErrorIcon from '@mui/icons-material/Error';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Link } from 'react-router-dom';
import { EMAIL_REGEX, submitFormToDatabase } from '../../../utils/formApi';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', sm: 400 },
  bgcolor: 'background.paper',
  textAlign: 'center',
  boxShadow:
    'rgb(145 158 171 / 20%) 0px 11px 15px -7px, rgb(145 158 171 / 14%) 0px 24px 38px 3px, rgb(145 158 171 / 12%) 0px 9px 46px 8px',
  padding: '32px',
  borderRadius: '25px',
};

const INITIAL_STATE = { fullName: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [modalState, setModalState] = useState({ open: false, type: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState(INITIAL_STATE);

  const handleClose = () => setModalState((prev) => ({ ...prev, open: false }));

  function validateForm(values) {
    const nextErrors = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.';
    } else if (values.fullName.trim().length > 150) {
      nextErrors.fullName = 'Full Name cannot exceed 150 characters.';
    } else if (!isNaN(values.fullName.trim())) {
      nextErrors.fullName = 'Please enter a valid name.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Message is required.';
    }
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function submitForm(event) {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setModalState({
        open: true,
        type: 'error',
        message: Object.values(validationErrors).join(' '),
      });
      return;
    }

    setSubmitting(true);
    const result = await submitFormToDatabase('contact', formData, honeypot);
    setSubmitting(false);

    if (result.ok) {
      setFormData(INITIAL_STATE);
      setErrors({});
      setModalState({
        open: true,
        type: 'success',
        message: result.message || 'Thanks for your submission!',
      });
    } else {
      if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
      }
      setModalState({
        open: true,
        type: 'error',
        message: result.message || 'Unable to submit your message right now.',
      });
    }
  }

  return (
    <Box className='Contact-form-box' data-aos="fade-up">
      <Modal keepMounted open={modalState.open} onClose={handleClose}>
        <Box sx={modalStyle} style={{ color: modalState.type === 'success' ? 'green' : 'red' }}>
          {modalState.type === 'success' ? (
            <>
              <CheckCircleIcon sx={{ fontSize: '90px' }} />
              <Typography variant="h6" component="h2" sx={{ mt: 1, mb: 1 }}>
                {modalState.message}
              </Typography>
              <Link to='/'>
                <Button onClick={handleClose} variant="contained" sx={{ backgroundColor: '#00A859', mt: 3 }}>
                  Continue
                </Button>
              </Link>
            </>
          ) : (
            <>
              <ErrorIcon sx={{ fontSize: '90px' }} />
              <Typography variant="h6" component="h2" style={{ color: 'red' }}>
                Error Submitting This Form
              </Typography>
              <Typography sx={{ mt: 2, mb: 3 }}>
                {modalState.message}
              </Typography>
              <Button onClick={handleClose} variant="contained" sx={{ backgroundColor: '#00B9BC' }}>
                Continue
              </Button>
            </>
          )}
        </Box>
      </Modal>

      <h3 className="mt-0 mb-16 reveal-from-bottom contact-h3" data-reveal-delay="200" style={{ color: '#000000', marginTop: '40px' }}>
        Drop us a line
      </h3>
      <Typography variant='body1' className='form-subtitle' fontSize={'17px'} sx={{ lineHeight: '25px' }}>
        Please feel free to contact us if you have any further questions or concerns.
      </Typography>
      <Box
        component="form"
        sx={{
          '& .MuiTextField-root': { width: '100%' },
        }}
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
        <center>
          <TextField
            id="contact-fullName"
            label="Full Name"
            type="text"
            variant="standard"
            name='fullName'
            value={formData.fullName}
            onChange={handleChange}
            error={Boolean(errors.fullName)}
            helperText={errors.fullName}
            sx={{ mt: '30px' }}
          />
          <TextField
            id="contact-email"
            label="Email"
            type="email"
            variant="standard"
            name='email'
            value={formData.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email}
            sx={{ mt: '30px' }}
          />
          <TextField
            id="contact-subject"
            label="Subject"
            type="text"
            variant="standard"
            name='subject'
            value={formData.subject}
            onChange={handleChange}
            error={Boolean(errors.subject)}
            helperText={errors.subject}
            sx={{ mt: '30px' }}
          />
          <TextField
            id="contact-message"
            label="Your Message"
            type="text"
            multiline
            minRows={3}
            variant="standard"
            name='message'
            value={formData.message}
            onChange={handleChange}
            error={Boolean(errors.message)}
            helperText={errors.message}
            sx={{ mt: '30px' }}
          />
          <div style={{ marginTop: '8%', marginBottom: '8%', opacity: submitting ? 0.7 : 1, pointerEvents: submitting ? 'none' : 'auto' }}>
            <PrimaryButton text={submitting ? 'Submitting...' : 'Submit'} bgColor={'#00A859'} />
          </div>
        </center>
      </Box>
    </Box>
  );
}