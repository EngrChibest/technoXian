import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EMAIL_REGEX } from '../utils/formApi';

export default function Login() {
  const navigate = useNavigate();
  const { user, loading, needsAdminSetup, dashboardPath, login, registerStudent, setupAdmin } = useAuth();

  const [tab, setTab] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [adminForm, setAdminForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    document.title = 'Sign In | TechnoXian Nigeria Portal';
  }, []);

  useEffect(() => {
    if (!loading && user) {
      navigate(dashboardPath, { replace: true });
    }
  }, [loading, user, dashboardPath, navigate]);

  const handleTabChange = (_, nextTab) => {
    setTab(nextTab);
    setErrorMsg('');
    setFieldErrors({});
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});

    const nextErrors = {};
    if (!loginForm.email.trim()) nextErrors.email = 'Email address is required.';
    if (!loginForm.password) nextErrors.password = 'Password is required.';
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const res = await login(loginForm.email.trim(), loginForm.password);
    setSubmitting(false);

    if (res.ok && res.user) {
      const dest =
        res.user.role === 'admin' || res.user.role === 'staff'
          ? '/dashboard/staff'
          : '/dashboard/student';
      navigate(dest, { replace: true });
    } else {
      setErrorMsg(res.message || 'Unable to sign in. Please check your credentials.');
      if (res.errors) setFieldErrors(res.errors);
    }
  };

  const handleStudentRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});

    const nextErrors = {};
    if (!registerForm.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!registerForm.email.trim() || !EMAIL_REGEX.test(registerForm.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (registerForm.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const res = await registerStudent({
      fullName: registerForm.fullName.trim(),
      email: registerForm.email.trim(),
      phone: registerForm.phone.trim(),
      password: registerForm.password,
    });
    setSubmitting(false);

    if (res.ok && res.user) {
      navigate('/dashboard/student', { replace: true });
    } else {
      setErrorMsg(res.message || 'Unable to create student account.');
      if (res.errors) setFieldErrors(res.errors);
    }
  };

  const handleAdminSetup = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});

    const nextErrors = {};
    if (!adminForm.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!adminForm.email.trim() || !EMAIL_REGEX.test(adminForm.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (adminForm.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (adminForm.password !== adminForm.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const res = await setupAdmin({
      fullName: adminForm.fullName.trim(),
      email: adminForm.email.trim(),
      phone: adminForm.phone.trim(),
      password: adminForm.password,
    });
    setSubmitting(false);

    if (res.ok && res.user) {
      navigate('/dashboard/staff', { replace: true });
    } else {
      setErrorMsg(res.message || 'Unable to complete initial admin setup.');
      if (res.errors) setFieldErrors(res.errors);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        backgroundColor: '#F8FAFC',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        py: 2,
        px: { xs: 2, sm: 3 },
        boxSizing: 'border-box',
      }}
    >
        <Paper
          elevation={3}
          sx={{
            width: '100%',
            maxWidth: 960,
            borderRadius: '16px',
            overflow: 'hidden',
            backgroundColor: '#FFFFFF',
          }}
        >
          <Grid container alignItems="stretch">
            {/* Left overview column */}
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 2.25, sm: 2.75 },
                  backgroundColor: '#064E3B',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Box>
                  <Box
                    component={Link}
                    to="/"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: '#A7F3D0',
                      textDecoration: 'none',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      mb: 1.25,
                      '&:hover': { color: '#FFFFFF' },
                    }}
                  >
                    <ArrowBackIcon sx={{ fontSize: 15 }} />
                    Back to Home
                  </Box>
                  <Typography
                    variant="overline"
                    sx={{ color: '#6EE7B7', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.09em', lineHeight: 1.2, display: 'block' }}
                  >
                    TechnoXian Nigeria Portal
                  </Typography>
                  <Typography
                    variant="h5"
                    component="h1"
                    sx={{
                      fontWeight: 700,
                      mt: 0.5,
                      mb: 0.75,
                      color: '#FFFFFF',
                      fontSize: { xs: '1.2rem', sm: '1.35rem' },
                      lineHeight: 1.25,
                    }}
                  >
                    Student &amp; Staff Course Portal
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#D1FAE5', fontSize: '0.78rem', display: 'block', lineHeight: 1.45, mb: 1.5 }}>
                    Apply and pay for robotics &amp; tech courses, or manage curriculum and student approvals.
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.1 }}>
                    <Box sx={{ display: 'flex', gap: 1.1, alignItems: 'flex-start' }}>
                      <SchoolOutlinedIcon sx={{ color: '#34D399', fontSize: 18, mt: 0.15 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.84rem', color: '#FFFFFF', lineHeight: 1.2 }}>
                          Student Dashboard
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#A7F3D0', fontSize: '0.74rem', display: 'block', lineHeight: 1.35 }}>
                          Browse courses, submit payment, and access lessons once approved.
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1.1, alignItems: 'flex-start' }}>
                      <AdminPanelSettingsOutlinedIcon sx={{ color: '#34D399', fontSize: 18, mt: 0.15 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.84rem', color: '#FFFFFF', lineHeight: 1.2 }}>
                          Staff &amp; Admin Dashboard
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#A7F3D0', fontSize: '0.74rem', display: 'block', lineHeight: 1.35 }}>
                          Manage courses, lessons &amp; updates, and verify student payments.
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ pt: 1.25, borderTop: '1px solid rgba(167, 243, 208, 0.22)' }}>
                  <Typography
                    variant="caption"
                    sx={{ color: '#6EE7B7', fontWeight: 700, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', mb: 0.75 }}
                  >
                    How Enrollment Works
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85 }}>
                      <ReceiptLongOutlinedIcon sx={{ fontSize: 15, color: '#34D399' }} />
                      <Typography variant="caption" sx={{ color: '#ECFDF5', fontSize: '0.75rem', lineHeight: 1.3 }}>
                        1. Apply and submit your payment reference
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85 }}>
                      <VerifiedUserOutlinedIcon sx={{ fontSize: 15, color: '#34D399' }} />
                      <Typography variant="caption" sx={{ color: '#ECFDF5', fontSize: '0.75rem', lineHeight: 1.3 }}>
                        2. Admin verifies payment and approves access
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85 }}>
                      <MenuBookOutlinedIcon sx={{ fontSize: 15, color: '#34D399' }} />
                      <Typography variant="caption" sx={{ color: '#ECFDF5', fontSize: '0.75rem', lineHeight: 1.3 }}>
                        3. Full lessons, materials &amp; updates unlock
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Right auth form column */}
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  p: { xs: 2.25, sm: 2.75 },
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {needsAdminSetup && (
                  <Alert
                    severity="info"
                    sx={{ mb: 1.75, py: 0.25, borderRadius: '10px', alignItems: 'center' }}
                    action={
                      tab !== 'admin_setup' && (
                        <Button
                          color="inherit"
                          size="small"
                          sx={{ fontWeight: 600, textTransform: 'none', whiteSpace: 'nowrap' }}
                          onClick={() => handleTabChange(null, 'admin_setup')}
                        >
                          Set Up Now
                        </Button>
                      )
                    }
                  >
                    No admin exists yet. Complete one-time Admin Setup to initialize the portal.
                  </Alert>
                )}

                <Tabs
                  value={tab}
                  onChange={handleTabChange}
                  variant="fullWidth"
                  sx={{
                    mb: 2,
                    minHeight: 40,
                    borderBottom: '1px solid #E2E8F0',
                    '& .MuiTab-root': {
                      textTransform: 'none',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap',
                      minHeight: 40,
                      minWidth: 0,
                      py: 0.75,
                      px: 1.5,
                    },
                  }}
                >
                  <Tab value="signin" label="Sign In" id="portal-tab-signin" />
                  <Tab value="register" label="Student Sign Up" id="portal-tab-register" />
                  {needsAdminSetup && <Tab value="admin_setup" label="Admin Setup" id="portal-tab-admin-setup" />}
                </Tabs>

                {errorMsg && (
                  <Alert severity="error" sx={{ mb: 1.75, py: 0.25, borderRadius: '10px' }}>
                    {errorMsg}
                  </Alert>
                )}

                {tab === 'signin' && (
                  <Box component="form" noValidate onSubmit={handleSignIn}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.25 }}>
                      Sign in to your account
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 2 }}>
                      Students and staff/admins sign in here and are routed automatically to their dashboard.
                    </Typography>

                    <Grid container spacing={1.75}>
                      <Grid item xs={12}>
                        <TextField
                          id="login-email"
                          size="small"
                          required
                          fullWidth
                          label="Email Address"
                          type="email"
                          autoComplete="email"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                          error={Boolean(fieldErrors.email)}
                          helperText={fieldErrors.email}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          id="login-password"
                          size="small"
                          required
                          fullWidth
                          label="Password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                          error={Boolean(fieldErrors.password)}
                          helperText={fieldErrors.password}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  size="small"
                                  aria-label="Toggle password visibility"
                                  onClick={() => setShowPassword((s) => !s)}
                                  edge="end"
                                >
                                  {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>
                    </Grid>

                    <Button
                      id="login-submit-btn"
                      type="submit"
                      variant="contained"
                      fullWidth
                      disabled={submitting}
                      sx={{
                        mt: 2.25,
                        py: 1.1,
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {submitting ? <CircularProgress size={20} color="inherit" /> : 'Sign In'}
                    </Button>

                    <Typography variant="caption" sx={{ color: '#64748B', textAlign: 'center', display: 'block', mt: 1.75 }}>
                      New student?{' '}
                      <Button
                        variant="text"
                        size="small"
                        sx={{ textTransform: 'none', fontWeight: 600, p: 0, minWidth: 0, fontSize: 'inherit' }}
                        onClick={() => handleTabChange(null, 'register')}
                      >
                        Create a student account
                      </Button>
                    </Typography>
                  </Box>
                )}

                {tab === 'register' && (
                  <Box component="form" noValidate onSubmit={handleStudentRegister}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.25 }}>
                      Create a Student Account
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 1.75 }}>
                      Sign up to browse TechnoXian courses, apply, and submit your payment for admin approval.
                    </Typography>

                    <Grid container spacing={1.5}>
                      <Grid item xs={12}>
                        <TextField
                          id="student-reg-name"
                          size="small"
                          required
                          fullWidth
                          label="Full Name"
                          value={registerForm.fullName}
                          onChange={(e) => setRegisterForm((p) => ({ ...p, fullName: e.target.value }))}
                          error={Boolean(fieldErrors.fullName)}
                          helperText={fieldErrors.fullName}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="student-reg-email"
                          size="small"
                          required
                          fullWidth
                          label="Email Address"
                          type="email"
                          value={registerForm.email}
                          onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))}
                          error={Boolean(fieldErrors.email)}
                          helperText={fieldErrors.email}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="student-reg-phone"
                          size="small"
                          fullWidth
                          label="Phone Number"
                          type="tel"
                          placeholder="+234 915 644 4478"
                          value={registerForm.phone}
                          onChange={(e) => setRegisterForm((p) => ({ ...p, phone: e.target.value }))}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="student-reg-password"
                          size="small"
                          required
                          fullWidth
                          label="Password"
                          placeholder="Min. 8 characters"
                          type={showPassword ? 'text' : 'password'}
                          value={registerForm.password}
                          onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
                          error={Boolean(fieldErrors.password)}
                          helperText={fieldErrors.password}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="student-reg-confirm"
                          size="small"
                          required
                          fullWidth
                          label="Confirm Password"
                          type={showPassword ? 'text' : 'password'}
                          value={registerForm.confirmPassword}
                          onChange={(e) => setRegisterForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                          error={Boolean(fieldErrors.confirmPassword)}
                          helperText={fieldErrors.confirmPassword}
                        />
                      </Grid>
                    </Grid>

                    <Button
                      id="student-reg-submit-btn"
                      type="submit"
                      variant="contained"
                      fullWidth
                      disabled={submitting}
                      sx={{
                        mt: 2,
                        py: 1.1,
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {submitting ? <CircularProgress size={20} color="inherit" /> : 'Create Student Account'}
                    </Button>
                  </Box>
                )}

                {tab === 'admin_setup' && needsAdminSetup && (
                  <Box component="form" noValidate onSubmit={handleAdminSetup}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.25 }}>
                      First-Time Administrator Setup
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 1.75 }}>
                      Create the primary administrator account. Additional staff accounts are managed in the Staff Dashboard.
                    </Typography>

                    <Grid container spacing={1.5}>
                      <Grid item xs={12}>
                        <TextField
                          id="admin-setup-name"
                          size="small"
                          required
                          fullWidth
                          label="Admin Full Name"
                          value={adminForm.fullName}
                          onChange={(e) => setAdminForm((p) => ({ ...p, fullName: e.target.value }))}
                          error={Boolean(fieldErrors.fullName)}
                          helperText={fieldErrors.fullName}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="admin-setup-email"
                          size="small"
                          required
                          fullWidth
                          label="Admin Email Address"
                          type="email"
                          value={adminForm.email}
                          onChange={(e) => setAdminForm((p) => ({ ...p, email: e.target.value }))}
                          error={Boolean(fieldErrors.email)}
                          helperText={fieldErrors.email}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="admin-setup-phone"
                          size="small"
                          fullWidth
                          label="Phone Number"
                          type="tel"
                          placeholder="+234 916 060 5054"
                          value={adminForm.phone}
                          onChange={(e) => setAdminForm((p) => ({ ...p, phone: e.target.value }))}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="admin-setup-password"
                          size="small"
                          required
                          fullWidth
                          label="Password"
                          placeholder="Min. 8 characters"
                          type={showPassword ? 'text' : 'password'}
                          value={adminForm.password}
                          onChange={(e) => setAdminForm((p) => ({ ...p, password: e.target.value }))}
                          error={Boolean(fieldErrors.password)}
                          helperText={fieldErrors.password}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="admin-setup-confirm"
                          size="small"
                          required
                          fullWidth
                          label="Confirm Password"
                          type={showPassword ? 'text' : 'password'}
                          value={adminForm.confirmPassword}
                          onChange={(e) => setAdminForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                          error={Boolean(fieldErrors.confirmPassword)}
                          helperText={fieldErrors.confirmPassword}
                        />
                      </Grid>
                    </Grid>

                    <Button
                      id="admin-setup-submit-btn"
                      type="submit"
                      variant="contained"
                      fullWidth
                      disabled={submitting}
                      sx={{
                        mt: 2,
                        py: 1.1,
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {submitting ? <CircularProgress size={20} color="inherit" /> : 'Create Primary Admin Account'}
                    </Button>
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </Paper>
    </Box>
  );
}
