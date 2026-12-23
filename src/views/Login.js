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
import { useNavigate } from 'react-router-dom';
import LayoutDefault from '../layouts/LayoutDefault';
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
    <LayoutDefault>
      <Box
        sx={{
          backgroundColor: '#F8FAFC',
          minHeight: 'calc(100vh - 120px)',
          pt: { xs: '115px', md: '135px' },
          pb: 10,
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box sx={{ maxWidth: 1080, mx: 'auto' }}>
          <Grid container spacing={4} alignItems="stretch">
            {/* Left overview column */}
            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  p: { xs: 3, sm: 4 },
                  borderRadius: '18px',
                  backgroundColor: '#064E3B',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography
                    variant="overline"
                    sx={{ color: '#6EE7B7', fontWeight: 700, letterSpacing: '0.1em' }}
                  >
                    TechnoXian Nigeria Portal
                  </Typography>
                  <Typography
                    variant="h4"
                    component="h1"
                    sx={{ fontWeight: 700, mt: 1, mb: 2, color: '#FFFFFF', fontSize: { xs: '1.6rem', sm: '2rem' }, lineHeight: 1.25 }}
                  >
                    Student &amp; Staff Course Management
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#D1FAE5', lineHeight: 1.7, mb: 3.5 }}>
                    Sign in to access your learning dashboard, apply and pay for TechnoXian robotics
                    and emerging tech courses, or manage curriculum and verify student enrollments.
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
                    <Box sx={{ display: 'flex', gap: 1.75, alignItems: 'flex-start' }}>
                      <SchoolOutlinedIcon sx={{ color: '#34D399', mt: 0.25 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                          Student Dashboard
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#A7F3D0', display: 'block', lineHeight: 1.5 }}>
                          Browse published courses, apply &amp; submit payment details, and track lesson progress once approved.
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1.75, alignItems: 'flex-start' }}>
                      <AdminPanelSettingsOutlinedIcon sx={{ color: '#34D399', mt: 0.25 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                          Staff &amp; Admin Dashboard
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#A7F3D0', display: 'block', lineHeight: 1.5 }}>
                          Create courses, publish lessons &amp; announcements, verify student payments, and approve course access.
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{
                    mt: 4,
                    pt: 3,
                    borderTop: '1px solid rgba(167, 243, 208, 0.22)',
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{ color: '#6EE7B7', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}
                  >
                    How Course Enrollment Works
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, mt: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                      <ReceiptLongOutlinedIcon sx={{ fontSize: 18, color: '#34D399' }} />
                      <Typography variant="caption" sx={{ color: '#ECFDF5' }}>
                        1. Apply for a course and submit your payment reference
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                      <VerifiedUserOutlinedIcon sx={{ fontSize: 18, color: '#34D399' }} />
                      <Typography variant="caption" sx={{ color: '#ECFDF5' }}>
                        2. Admin verifies your payment and approves enrollment
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                      <MenuBookOutlinedIcon sx={{ fontSize: 18, color: '#34D399' }} />
                      <Typography variant="caption" sx={{ color: '#ECFDF5' }}>
                        3. Full lessons, study materials &amp; announcements unlock
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Paper>
            </Grid>

            {/* Right auth card column */}
            <Grid item xs={12} md={7}>
              <Paper
                elevation={2}
                sx={{
                  p: { xs: 3, sm: 4 },
                  borderRadius: '18px',
                  backgroundColor: '#FFFFFF',
                  height: '100%',
                }}
              >
                {needsAdminSetup && (
                  <Alert
                    severity="info"
                    sx={{ mb: 2.5, borderRadius: '10px', alignItems: 'center' }}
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
                    No staff or admin account exists yet. Complete one-time Admin Setup to initialize your portal.
                  </Alert>
                )}

                <Tabs
                  value={tab}
                  onChange={handleTabChange}
                  variant="fullWidth"
                  sx={{
                    mb: 3,
                    borderBottom: '1px solid #E2E8F0',
                    '& .MuiTab-root': {
                      textTransform: 'none',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap',
                      minWidth: 0,
                      px: 1.5,
                    },
                  }}
                >
                  <Tab value="signin" label="Sign In" id="portal-tab-signin" />
                  <Tab value="register" label="Student Sign Up" id="portal-tab-register" />
                  {needsAdminSetup && <Tab value="admin_setup" label="Admin Setup" id="portal-tab-admin-setup" />}
                </Tabs>

                {errorMsg && (
                  <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px' }}>
                    {errorMsg}
                  </Alert>
                )}

                {tab === 'signin' && (
                  <Box component="form" noValidate onSubmit={handleSignIn}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
                      Sign in to your account
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', mb: 3 }}>
                      Students and staff/admins sign in here — you will be routed automatically to your dashboard.
                    </Typography>

                    <Grid container spacing={2.5}>
                      <Grid item xs={12}>
                        <TextField
                          id="login-email"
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
                                  aria-label="Toggle password visibility"
                                  onClick={() => setShowPassword((s) => !s)}
                                  edge="end"
                                >
                                  {showPassword ? <VisibilityOff /> : <Visibility />}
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
                        mt: 3.5,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {submitting ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
                    </Button>

                    <Typography variant="body2" sx={{ color: '#64748B', textAlign: 'center', mt: 2.5 }}>
                      New student?{' '}
                      <Button
                        variant="text"
                        size="small"
                        sx={{ textTransform: 'none', fontWeight: 600, p: 0, minWidth: 0 }}
                        onClick={() => handleTabChange(null, 'register')}
                      >
                        Create a student account
                      </Button>
                    </Typography>
                  </Box>
                )}

                {tab === 'register' && (
                  <Box component="form" noValidate onSubmit={handleStudentRegister}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
                      Create a Student Account
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', mb: 3 }}>
                      Sign up to browse TechnoXian courses, apply, and submit your payment for admin approval.
                    </Typography>

                    <Grid container spacing={2.25}>
                      <Grid item xs={12}>
                        <TextField
                          id="student-reg-name"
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
                          required
                          fullWidth
                          label="Password"
                          type={showPassword ? 'text' : 'password'}
                          value={registerForm.password}
                          onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
                          error={Boolean(fieldErrors.password)}
                          helperText={fieldErrors.password || 'At least 8 characters'}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="student-reg-confirm"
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
                        mt: 3,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {submitting ? <CircularProgress size={22} color="inherit" /> : 'Create Student Account'}
                    </Button>
                  </Box>
                )}

                {tab === 'admin_setup' && needsAdminSetup && (
                  <Box component="form" noValidate onSubmit={handleAdminSetup}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
                      First-Time Administrator Setup
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', mb: 3 }}>
                      Create the primary administrator account for TechnoXian Nigeria. Once created, additional staff and admin accounts are managed inside the Staff Dashboard.
                    </Typography>

                    <Grid container spacing={2.25}>
                      <Grid item xs={12}>
                        <TextField
                          id="admin-setup-name"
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
                          required
                          fullWidth
                          label="Password"
                          type={showPassword ? 'text' : 'password'}
                          value={adminForm.password}
                          onChange={(e) => setAdminForm((p) => ({ ...p, password: e.target.value }))}
                          error={Boolean(fieldErrors.password)}
                          helperText={fieldErrors.password || 'At least 8 characters'}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          id="admin-setup-confirm"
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
                        mt: 3,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderRadius: '10px',
                        textTransform: 'none',
                      }}
                    >
                      {submitting ? <CircularProgress size={22} color="inherit" /> : 'Create Primary Admin Account'}
                    </Button>
                  </Box>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </LayoutDefault>
  );
}
