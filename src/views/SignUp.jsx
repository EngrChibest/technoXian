import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AuthSidePanel from '../components/portal/AuthSidePanel';
import logo from '../assets/images/nav-logo.png';

const LOCATIONS = [
  'Nigeria',
  'Ghana',
  'Kenya',
  'South Africa',
  'United Kingdom',
  'United States',
  'Canada',
  'Other',
];

const SignUp = () => {
  const { user, loading, dashboardPath, registerStudent } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Nigeria');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    document.documentElement.classList.add('tx-login-page');
    return () => {
      document.documentElement.classList.remove('tx-login-page');
    };
  }, []);

  useEffect(() => {
    if (!loading && user) {
      navigate(dashboardPath, { replace: true });
    }
  }, [user, loading, dashboardPath, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Please enter both your first name and last name.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const formattedPhone = phone.trim()
        ? `${location === 'Nigeria' && !phone.trim().startsWith('+') ? '+234 ' : ''}${phone.trim()}`
        : '';
      const res = await registerStudent({
        fullName,
        email: email.trim(),
        phone: formattedPhone,
        password,
      });

      if (!res.ok) {
        setErrorMsg(res.message || 'Unable to create your account right now.');
        setFieldErrors(res.errors || {});
        return;
      }

      showToast(res.message || 'Account created! Welcome to TechnoXian Nigeria.', 'success');
      navigate('/portal/student', { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="tx-portal h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#f4f7f6]">
        <Loader2 size={24} className="animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="tx-portal h-[100dvh] w-full overflow-hidden bg-[#f4f7f6] flex flex-col lg:flex-row">
      {/* Left Video Ad + Testimonials Panel (hidden on small/mobile screens) */}
      <AuthSidePanel />

      {/* Right Centered Sign-Up Card (Amdari-style compact 2-col layout) */}
      <main className="flex-1 h-full overflow-y-auto lg:overflow-hidden flex items-center justify-center p-4">
        <div className="w-full max-w-[460px]">
          <div className="mb-2.5 flex items-center justify-between">
            <h1 className="text-[19px] font-bold text-slate-900">Sign Up</h1>
            <Link to="/" className="lg:hidden">
              <img src={logo} alt="TechnoXian Nigeria" className="h-5 object-contain" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200/80 p-5 sm:p-6">
            <div className="mb-4">
              <h2 className="text-[16px] font-bold text-slate-900">Personal Information</h2>
              <p className="text-[12px] text-slate-500 mt-0.5">
                Fill in your appropriate details below
              </p>
            </div>

            {errorMsg && (
              <div className="mb-3 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[11.5px] font-medium flex items-start gap-2">
                <AlertCircle size={14} className="shrink-0 mt-0.5 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                    First name
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter your first name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                    Last name
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Enter your last name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                  {fieldErrors.email && (
                    <p className="text-[11px] text-red-600 mt-0.5">{fieldErrors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                    Location (Country)
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] text-slate-900 outline-none focus:border-primary focus:bg-white transition-all"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                  Phone number
                </label>
                <div className="flex items-stretch">
                  <span className="inline-flex items-center px-3 rounded-l-xl bg-slate-100 border border-r-0 border-slate-200 text-[12px] font-semibold text-slate-600">
                    {location === 'Nigeria' ? '+234' : '+'}
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-r-xl px-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-3 pr-8 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                    Confirm password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="tx-btn tx-btn-primary w-full py-2.5 text-[12.5px] font-semibold rounded-xl mt-1"
              >
                {submitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
              <Link
                to="/"
                className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-primary transition-colors"
              >
                <ArrowLeft size={12} /> Website
              </Link>
              <span className="text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-primary-dark hover:underline">
                  Sign in
                </Link>
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignUp;
