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
  const { user, loading, needsAdminSetup, dashboardPath, login, setupAdmin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const isAdminSetup = !loading && needsAdminSetup;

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
    setSubmitting(true);

    try {
      const res = isAdminSetup
        ? await setupAdmin({
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password,
          })
        : await login(email.trim(), password);

      if (!res.ok) {
        setErrorMsg(res.message || 'Unable to sign in. Please check your credentials.');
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
      <div className="tx-portal h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#f4f7f6]">
        <div className="flex flex-col items-center gap-2">
          <Loader2 size={24} className="animate-spin text-primary" />
          <p className="text-[11px] font-semibold text-text-muted tracking-wide">
            Loading TechnoXian Portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="tx-portal h-[100dvh] w-full overflow-hidden bg-[#f4f7f6] flex flex-col lg:flex-row">
      {/* Left Brand Panel — strictly hidden on small/mobile screens (< lg) */}
      <aside className="hidden lg:flex lg:w-[350px] xl:w-[380px] h-full shrink-0 bg-gradient-to-b from-[#064E3B] via-[#065F46] to-[#047857] text-white p-6 flex-col justify-between relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-emerald-300/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-white/95 px-3 py-1.5 rounded-xl shadow-md"
          >
            <img src={logo} alt="TechnoXian Nigeria" className="h-5 object-contain" />
          </Link>

          <div className="space-y-1.5">
            <h1 className="text-[17px] font-bold text-white leading-snug">
              Robotics, Innovation &amp; Learning Portal
            </h1>
            <p className="text-[12px] text-emerald-100/90 leading-relaxed">
              Courses, attendance, timetables, live CBT quizzes, verified certificates, and registration leads in one workspace.
            </p>
          </div>

          <div className="space-y-2 pt-1">
            {[
              { icon: Cpu, text: 'Robotics Courses & Study Modules' },
              { icon: ShieldCheck, text: 'Payments, Attendance & CBT Exams' },
              { icon: Sparkles, text: 'Digital Certificates & Audit Logs' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 bg-white/10 border border-white/15 px-3 py-2 rounded-xl text-[11.5px] font-medium text-emerald-50"
              >
                <item.icon size={14} className="text-emerald-300 shrink-0" />
                <span className="truncate">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 p-3.5 rounded-xl bg-white/10 border border-white/15 space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
            TechnoXian Nigeria Hub
          </p>
          <p className="text-[11.5px] text-white/90 leading-snug">
            &ldquo;Empowering young innovators across Nigeria with hands-on robotics, AI, and engineering mentorship.&rdquo;
          </p>
        </div>
      </aside>

      {/* Right Centered Sign-In Form — tight spacing, zero scroll */}
      <main className="flex-1 h-full overflow-hidden flex items-center justify-center p-4">
        <div className="w-full max-w-[375px] bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200/80 p-5 sm:p-6">
          <div className="lg:hidden mb-4 flex justify-center">
            <Link to="/">
              <img src={logo} alt="TechnoXian Nigeria" className="h-6 object-contain" />
            </Link>
          </div>

          <div className="mb-4">
            <h2 className="text-[18px] font-bold text-slate-900">
              {isAdminSetup ? 'Initialize Admin Account' : 'Welcome back!'}
            </h2>
            <p className="text-[12px] text-slate-500 mt-1">
              {isAdminSetup
                ? 'First-time setup: create the primary Administrator account.'
                : 'Fill in your appropriate details below'}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-3 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[11.5px] font-medium flex items-start gap-2">
              <AlertCircle size={14} className="shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isAdminSetup && (
            <div className="mb-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11.5px] flex items-start gap-2">
              <CheckCircle2 size={14} className="shrink-0 mt-0.5 text-primary" />
              <span>No administrator exists yet. Complete this form once to initialize the portal.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {isAdminSetup && (
              <div>
                <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
                {fieldErrors.fullName && (
                  <p className="text-[11px] text-red-600 mt-0.5">{fieldErrors.fullName}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                />
              </div>
              {fieldErrors.email && (
                <p className="text-[11px] text-red-600 mt-0.5">{fieldErrors.email}</p>
              )}
            </div>

            {isAdminSetup && (
              <div>
                <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11.5px] font-semibold text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={isAdminSetup ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-9 py-2 text-[12.5px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-primary focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-primary transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-[11px] text-red-600 mt-0.5">{fieldErrors.password}</p>
              )}
            </div>

            {!isAdminSetup && (
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-1.5 text-[11.5px] text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 accent-[#00A859]"
                  />
                  <span>Remember me</span>
                </label>
                <Link
                  to="/contact"
                  className="text-[11.5px] font-semibold text-primary-dark hover:underline"
                >
                  Need help?
                </Link>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="tx-btn tx-btn-primary w-full py-2.5 text-[12.5px] font-semibold rounded-xl"
            >
              {submitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Signing in...
                </>
              ) : isAdminSetup ? (
                'Create Admin Account'
              ) : (
                'Login'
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
              New here?{' '}
              <Link to="/sign-up" className="font-semibold text-primary-dark hover:underline">
                Sign up
              </Link>
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
