import React from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Modal,
  Paper,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Link } from 'react-router-dom';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', sm: 420 },
  bgcolor: 'background.paper',
  textAlign: 'center',
  boxShadow:
    'rgb(145 158 171 / 20%) 0px 11px 15px -7px, rgb(145 158 171 / 14%) 0px 24px 38px 3px, rgb(145 158 171 / 12%) 0px 9px 46px 8px',
  p: 4,
  borderRadius: '20px',
};

export default function InbuiltFormWrapper({
  title,
  subtitle,
  notice,
  submitLabel = 'Submit Registration',
  submitting = false,
  serverError = '',
  successMessage = '',
  onCloseSuccess,
  onSubmit,
  hideDefaultSubmit = false,
  honeypot = '',
  onHoneypotChange,
  children,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 4.5 },
        borderRadius: '24px',
        border: '1px solid #E2E8F0',
        boxShadow: '0 18px 48px -24px rgba(11, 18, 32, 0.14)',
        backgroundColor: '#FFFFFF',
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: 800,
          color: '#0B1220',
          fontSize: { xs: '1.55rem', sm: '1.9rem' },
          letterSpacing: '-0.02em',
          mb: 1,
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography variant="body2" sx={{ color: '#4B5563', mb: notice ? 1.5 : 3, lineHeight: 1.6 }}>
          {subtitle}
        </Typography>
      )}

      {notice && (
        <Alert severity="info" sx={{ mb: 3, borderRadius: '8px' }}>
          {notice}
        </Alert>
      )}

      {serverError && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: '8px' }}>
          {serverError}
        </Alert>
      )}

      <Box component="form" noValidate onSubmit={onSubmit}>
        {/* Hidden anti-spam honeypot field */}
        <Box sx={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => onHoneypotChange && onHoneypotChange(e.target.value)}
          />
        </Box>

        {children}

        {!hideDefaultSubmit && (
          <Box sx={{ mt: 3.5 }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={submitting}
              sx={{
                backgroundColor: '#00A859',
                '&:hover': { backgroundColor: '#008C4A' },
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '10px',
                textTransform: 'none',
              }}
            >
              {submitting ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <CircularProgress size={20} color="inherit" />
                  <span>Submitting...</span>
                </Box>
              ) : (
                submitLabel
              )}
            </Button>
          </Box>
        )}
      </Box>

      <Modal open={Boolean(successMessage)} onClose={onCloseSuccess}>
        <Box sx={modalStyle}>
          <CheckCircleIcon sx={{ fontSize: 72, color: '#00A859', mb: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
            Submission Successful
          </Typography>
          <Typography variant="body2" sx={{ color: '#4B5563', mb: 3 }}>
            {successMessage}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              onClick={onCloseSuccess}
              variant="outlined"
              sx={{ borderColor: '#00A859', color: '#00A859', textTransform: 'none' }}
            >
              Submit Another
            </Button>
            <Button
              component={Link}
              to="/"
              onClick={onCloseSuccess}
              variant="contained"
              sx={{
                backgroundColor: '#00A859',
                '&:hover': { backgroundColor: '#008C4A' },
                textTransform: 'none',
              }}
            >
              Back to Home
            </Button>
          </Box>
        </Box>
      </Modal>
    </Paper>
  );
}
