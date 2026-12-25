import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Phone,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import logo from '../assets/images/nav-logo.png';

const Login = () => {
  const { user, loading, needsAdminSetup, dashboardPath, login, registerStudent, setupAdmin } =
    useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'setup_admin'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!loading && user) {
      navigate(dashboardPath, { replace: true });
    }
  }, [user, loading, dashboardPath, navigate]);

  useEffect(() => {
    if (!loading && needsAdminSetup) {
      setMode('setup_admin');
    }
  }, [loading, needsAdminSetup]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setFieldErrors({});
    setSubmitting(true);

    try {
      let res;
      if (mode === 'login') {
        res = await login(email.trim(), password);
      } else if (mode === 'register') {
        res = await registerStudent({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        });
      } else {
        res = await setupAdmin({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        });
      }

      if (!res.ok) {
        setErrorMsg(res.message || 'Unable to complete request.');
        setFieldErrors(res.errors || {});
        return;
      }

      showToast(res.message || 'Welcome to TechnoXian Nigeria Portal!', 'success');
      const nextRole = res.user?.effectiveRole || res.user?.role || 'student';
      navigate(
        nextRole === 'admin'
          ? '/portal/admin'
          : nextRole === 'staff'
          ? '/portal/staff'
          : '/portal/student',
        { replace: true }
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="tx-portal min-h-screen flex items-center justify-center bg-bg-soft">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted uppercase tracking-widest">
            Loading TechnoXian Portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="tx-portal min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-100 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 border border-border/60 overflow-hidden grid lg:grid-cols-12">
        {/* Left Brand Showcase Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#064E3B] via-[#007A41] to-[#00A859] text-white p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-emerald-300/15 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-100 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft size={15} /> Back to TechnoXian Website
            </Link>

            <div className="inline-flex items-center gap-3 bg-white/95 px-4 py-2.5 rounded-2xl shadow-lg mb-6">
              <img src={logo} alt="TechnoXian Nigeria" className="h-8 object-contain" />
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
              Robotics, Innovation &amp; Learning Portal
            </h1>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Unified workspace for students, instructors, and administrators — courses, live CBT quizzes, attendance, schedules, verified certificates, and registration leads.
            </p>
          </div>

          <div className="relative z-10 mt-8 space-y-3">
            {[
              { icon: Cpu, text: 'Interactive Robotics Courses & Study Modules' },
              { icon: ShieldCheck, text: 'Payment Verification, Attendance & CBT Exams' },
              { icon: Sparkles, text: 'Verified Digital Certificates & Audit Trail' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-2.5 rounded-2xl text-xs font-semibold text-white"
              >
                <item.icon size={16} className="text-emerald-200 shrink-0" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
          {/* Mode Switcher */}
          <div className="flex flex-wrap gap-2 bg-bg-soft p-1.5 rounded-2xl border border-border/60 mb-7">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
                setFieldErrors({});
              }}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                mode === 'login'
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'text-text-muted hover:text-secondary'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg('');
                setFieldErrors({});
              }}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                mode === 'register'
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'text-text-muted hover:text-secondary'
              }`}
            >
              Student Sign Up
            </button>
            {needsAdminSetup && (
              <button
                type="button"
                onClick={() => {
                  setMode('setup_admin');
                  setErrorMsg('');
                  setFieldErrors({});
                }}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                  mode === 'setup_admin'
                    ? 'bg-secondary text-white shadow-md'
                    : 'text-amber-700 bg-amber-50'
                }`}
              >
                Setup Admin
              </button>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-black text-secondary">
              {mode === 'login'
                ? 'Welcome Back'
                : mode === 'register'
                ? 'Create Student Account'
                : 'Initialize Primary Admin'}
            </h2>
            <p className="text-xs font-medium text-text-muted mt-1">
              {mode === 'login'
                ? 'Sign in with your TechnoXian portal email and password.'
                : mode === 'register'
                ? 'Register to enroll in Robotics, AI & Innovation courses and track progress.'
                : 'First-time portal setup: create the primary Administrator account.'}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-start gap-2.5">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {mode === 'setup_admin' && (
            <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-start gap-2.5">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-primary" />
              <span>
                No administrator exists yet in the database. Complete this form once to create the master Admin account.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode !== 'login' && (
              <div>
                <label className="block text-[11px] font-black text-secondary uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Chibest Engineering"
                    className="w-full bg-bg-soft border border-border rounded-2xl pl-11 pr-4 py-3 text-sm font-semibold text-secondary outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
                {fieldErrors.fullName && (
                  <p className="text-[11px] text-red-600 font-bold mt-1">{fieldErrors.fullName}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-black text-secondary uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@technoxiannigeria.com"
                  className="w-full bg-bg-soft border border-border rounded-2xl pl-11 pr-4 py-3 text-sm font-semibold text-secondary outline-none focus:border-primary focus:bg-white transition-all"
                />
              </div>
              {fieldErrors.email && (
                <p className="text-[11px] text-red-600 font-bold mt-1">{fieldErrors.email}</p>
              )}
            </div>

            {mode !== 'login' && (
              <div>
                <label className="block text-[11px] font-black text-secondary uppercase tracking-wider mb-1.5">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full bg-bg-soft border border-border rounded-2xl pl-11 pr-4 py-3 text-sm font-semibold text-secondary outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-black text-secondary uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={mode === 'login' ? 1 : 8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'login' ? 'Enter your password' : 'Minimum 8 characters'}
                  className="w-full bg-bg-soft border border-border rounded-2xl pl-11 pr-12 py-3 text-sm font-semibold text-secondary outline-none focus:border-primary focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-primary"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-[11px] text-red-600 font-bold mt-1">{fieldErrors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="tx-btn tx-btn-primary w-full py-3.5 text-sm uppercase tracking-wider mt-2"
            >
              {submitting ? (
                <>
                  <Loader2 size={17} className="animate-spin" /> Processing...
                </>
              ) : mode === 'login' ? (
                'Sign In to Portal'
              ) : mode === 'register' ? (
                'Create Student Account'
              ) : (
                'Create Administrator Account'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
