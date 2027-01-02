import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Users,
  CreditCard,
  CheckCircle2,
  Clock,
  Award,
  Inbox,
  TrendingUp,
  ArrowRight,
  Loader2,
  ClipboardCheck,
  Calendar,
  Bell,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { portalApi, formatNaira, formatDateTime } from '../../utils/portalApi';

const StatusPill = ({ status }) => {
  const styles = {
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    payment_submitted: 'bg-amber-50 text-amber-800 border-amber-200',
    pending_payment: 'bg-slate-100 text-slate-700 border-slate-200',
    rejected: 'bg-red-50 text-red-700 border-red-200',
  };
  const labels = {
    approved: 'Approved',
    payment_submitted: 'Awaiting Verification',
    pending_payment: 'Payment Pending',
    rejected: 'Rejected',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
        styles[status] || styles.pending_payment
      }`}
    >
      {labels[status] || status}
    </span>
  );
};

const PortalDashboard = ({ role, user }) => {
  const navigate = useNavigate();
  const isStaff = role === 'admin' || role === 'staff';

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [attendanceSummary, setAttendanceSummary] = useState(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    const [overviewRes, annRes, attRes] = await Promise.all([
      isStaff ? portalApi.getStaffOverview() : portalApi.getStudentOverview(),
      portalApi.getAnnouncements(),
      !isStaff ? portalApi.getAttendance() : Promise.resolve({ ok: false }),
    ]);

    if (overviewRes.ok) setData(overviewRes);
    if (annRes.ok) setAnnouncements((annRes.announcements || []).slice(0, 4));
    if (attRes?.ok && attRes.summary) setAttendanceSummary(attRes.summary);
    setLoading(false);
  }, [isStaff]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3">
        <Loader2 size={32} className="animate-spin text-primary" />
        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">
          Loading dashboard insights...
        </p>
      </div>
    );
  }

  if (isStaff) {
    const stats = data?.stats || {};
    const courses = data?.courses || [];
    const enrollments = data?.enrollments || [];
    const pendingList = enrollments.filter((e) => e.status === 'payment_submitted').slice(0, 5);

    const chartData = courses.slice(0, 7).map((c) => ({
      name: c.code || c.title.slice(0, 12),
      Approved: c.approvedCount || 0,
      Pending: c.pendingVerificationCount || 0,
    }));

    const kpis = [
      {
        label: 'Active Courses',
        value: stats.publishedCourses ?? 0,
        sub: `${stats.totalCourses ?? 0} total courses`,
        icon: BookOpen,
        color: 'bg-emerald-50 text-primary',
        path: `/portal/${role}/courses`,
      },
      {
        label: 'Pending Verifications',
        value: stats.pendingVerifications ?? 0,
        sub: 'Payments to review',
        icon: Clock,
        color: 'bg-amber-50 text-amber-600',
        path: `/portal/${role}/enrollments`,
      },
      {
        label: 'Verified Revenue',
        value: formatNaira(stats.verifiedRevenueNgn ?? 0),
        sub: `${stats.approvedEnrollments ?? 0} approved enrollments`,
        icon: TrendingUp,
        color: 'bg-sky-50 text-sky-600',
        path: `/portal/${role}/enrollments`,
      },
      {
        label: 'Registered Students',
        value: stats.totalStudents ?? 0,
        sub: `${stats.totalWebsiteLeads ?? 0} website form leads`,
        icon: Users,
        color: 'bg-purple-50 text-purple-600',
        path: role === 'admin' ? '/portal/admin/users' : '/portal/staff/leads',
      },
    ];

    return (
      <div className="space-y-5">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#064E3B] via-[#007A41] to-[#00A859] rounded-2xl p-5 md:p-6 text-white shadow-xl shadow-primary/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/15 px-3 py-1 rounded-full mb-3">
              TechnoXian Nigeria &bull; {role === 'admin' ? 'Executive Control' : 'Instructor Hub'}
            </span>
            <h1 className="text-xl md:text-2xl font-black text-white">
              Welcome back, {user?.fullName}
            </h1>
            <p className="text-xs md:text-sm text-emerald-100 mt-1.5 max-w-xl">
              Manage robotics courses, verify student payments, track class attendance, run timed CBT assessments, and issue verified certificates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate(`/portal/${role}/courses`)}
              className="px-5 py-3 rounded-2xl bg-white text-primary-dark font-black text-xs shadow-lg hover:bg-emerald-50 transition-all"
            >
              Manage Courses
            </button>
            <button
              type="button"
              onClick={() => navigate(`/portal/${role}/leads`)}
              className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-black text-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Inbox size={15} /> Form Leads ({stats.totalWebsiteLeads ?? 0})
            </button>
            {role === 'admin' && (
              <button
                type="button"
                onClick={() => navigate('/portal/admin/cms')}
                className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-black text-xs transition-all cursor-pointer"
              >
                Website Content
              </button>
            )}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.label}
                type="button"
                onClick={() => navigate(card.path)}
                className="text-left bg-white p-4 md:p-5 rounded-2xl border border-border/60 shadow-sm hover:shadow-lg hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${card.color}`}>
                    <Icon size={22} />
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all"
                  />
                </div>
                <p className="text-[11px] font-black uppercase tracking-wider text-text-muted">
                  {card.label}
                </p>
                <p className="text-xl font-black text-secondary mt-1 truncate">{card.value}</p>
                <p className="text-[11px] font-semibold text-text-muted mt-1">{card.sub}</p>
              </button>
            );
          })}
        </div>

        {/* Charts + Pending Verifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-border/60 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-black text-secondary">Course Enrollment Overview</h3>
                <p className="text-xs font-medium text-text-muted">
                  Approved vs. awaiting payment verification per course
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/portal/${role}/courses`)}
                className="text-xs font-black text-primary hover:underline"
              >
                View All
              </button>
            </div>
            {chartData.length > 0 ? (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b', fontWeight: 700 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '14px',
                        border: '1px solid #e2e8f0',
                        fontSize: '12px',
                        fontWeight: 700,
                      }}
                    />
                    <Bar dataKey="Approved" fill="#00A859" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="Pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-text-muted text-xs font-bold">
                No courses published yet. Create your first course to see enrollment analytics.
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-border/60 p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-black text-secondary">Payment Verification Queue</h3>
                <p className="text-xs font-medium text-text-muted">
                  Recent student payments awaiting approval
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/portal/${role}/enrollments`)}
                className="text-xs font-black text-primary hover:underline"
              >
                Review All
              </button>
            </div>

            {pendingList.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-text-muted">
                <CheckCircle2 size={32} className="text-emerald-400 mb-2" />
                <p className="text-xs font-bold text-secondary">All Caught Up!</p>
                <p className="text-[11px] mt-0.5">No pending payment proofs right now.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingList.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-bg-soft border border-border/50 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-black text-secondary truncate">{item.studentName}</p>
                      <p className="text-[11px] font-semibold text-text-muted truncate">
                        {item.courseCode} &bull; Ref: {item.paymentReference || 'N/A'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-black text-primary">
                        {formatNaira(item.paymentAmount ?? item.courseFeeNgn)}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(`/portal/${role}/enrollments`)}
                        className="text-[10px] font-black text-amber-700 hover:underline"
                      >
                        Review &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Module Access + Recent Announcements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-border/60 p-4 md:p-5 shadow-sm">
            <h3 className="text-base font-black text-secondary mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Mark Attendance', icon: CheckCircle2, path: `/portal/${role}/attendance` },
                { label: 'Create CBT Quiz', icon: ClipboardCheck, path: `/portal/${role}/quizzes` },
                { label: 'Grades & Certificates', icon: Award, path: `/portal/${role}/grades` },
                { label: 'Weekly Timetable', icon: Calendar, path: `/portal/${role}/timetable` },
              ].map((act) => (
                <button
                  key={act.label}
                  type="button"
                  onClick={() => navigate(act.path)}
                  className="p-4 rounded-2xl bg-bg-soft hover:bg-emerald-50 border border-border/50 hover:border-primary/40 flex items-center gap-3 text-left transition-all"
                >
                  <act.icon size={18} className="text-primary shrink-0" />
                  <span className="text-xs font-black text-secondary">{act.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-border/60 p-4 md:p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-secondary">Recent Announcements</h3>
              <button
                type="button"
                onClick={() => navigate(`/portal/${role}/announcements`)}
                className="text-xs font-black text-primary hover:underline"
              >
                Post New
              </button>
            </div>
            {announcements.length === 0 ? (
              <p className="text-xs font-medium text-text-muted py-6 text-center">
                No announcements posted yet.
              </p>
            ) : (
              <div className="space-y-3">
                {announcements.map((a) => (
                  <div key={a.id} className="p-3.5 rounded-2xl bg-bg-soft border border-border/40">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-black text-secondary truncate">{a.title}</p>
                      <span className="text-[10px] font-bold text-text-muted shrink-0">
                        {formatDateTime(a.createdAt)}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-muted mt-1 line-clamp-2">{a.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Student Dashboard
  const enrollments = data?.enrollments || [];
  const courses = data?.courses || [];
  const approvedCourses = enrollments.filter((e) => e.status === 'approved');
  const pendingEnrollments = enrollments.filter((e) => e.status !== 'approved');

  return (
    <div className="space-y-5">
      {/* Student Welcome Hero */}
      <div className="bg-gradient-to-r from-[#064E3B] via-[#007A41] to-[#00A859] rounded-2xl p-5 md:p-6 text-white shadow-xl shadow-primary/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/15 px-3 py-1 rounded-full mb-3">
            Student Learning Hub &bull; {user?.portalCode}
          </span>
          <h1 className="text-xl md:text-2xl font-black text-white">
            Hello, {user?.fullName}!
          </h1>
          <p className="text-xs md:text-sm text-emerald-100 mt-1.5 max-w-xl">
            Access your approved robotics lessons, take live CBT quizzes, view your timetable, and download verified certificates.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/portal/student/courses')}
          className="px-6 py-3.5 rounded-2xl bg-white text-primary-dark font-black text-xs shadow-lg hover:bg-emerald-50 transition-all self-start md:self-auto"
        >
          Browse Course Catalog ({courses.length})
        </button>
      </div>

      {/* Student KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-border/60 shadow-sm">
          <div className="h-11 w-11 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center mb-3">
            <BookOpen size={20} />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-text-muted">Active Courses</p>
          <p className="text-xl font-black text-secondary mt-1">{approvedCourses.length}</p>
        </div>
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-border/60 shadow-sm">
          <div className="h-11 w-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
            <CreditCard size={20} />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-text-muted">Pending Applications</p>
          <p className="text-xl font-black text-secondary mt-1">{pendingEnrollments.length}</p>
        </div>
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-border/60 shadow-sm">
          <div className="h-11 w-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
            <CheckCircle2 size={20} />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-text-muted">Attendance Rate</p>
          <p className="text-xl font-black text-secondary mt-1">
            {attendanceSummary ? `${attendanceSummary.percentage}%` : '100%'}
          </p>
        </div>
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-border/60 shadow-sm">
          <div className="h-11 w-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
            <Bell size={20} />
          </div>
          <p className="text-[11px] font-black uppercase tracking-wider text-text-muted">Notices</p>
          <p className="text-xl font-black text-secondary mt-1">{announcements.length}</p>
        </div>
      </div>

      {/* Approved Courses Progress + Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-border/60 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-black text-secondary">My Enrollments &amp; Progress</h3>
            <button
              type="button"
              onClick={() => navigate('/portal/student/courses')}
              className="text-xs font-black text-primary hover:underline"
            >
              Open Classroom &rarr;
            </button>
          </div>
          {enrollments.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-bold text-secondary">You haven&apos;t enrolled in any course yet.</p>
              <p className="text-xs text-text-muted mt-1 mb-4">
                Explore TechnoXian&apos;s Robotics, AI &amp; IoT programs to get started.
              </p>
              <button
                type="button"
                onClick={() => navigate('/portal/student/courses')}
                className="tx-btn tx-btn-primary px-5 py-2.5 text-xs"
              >
                Explore Courses
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {enrollments.map((enr) => {
                const pct =
                  enr.lessonCount > 0
                    ? Math.round((enr.completedLessons / enr.lessonCount) * 100)
                    : 0;
                return (
                  <div
                    key={enr.id}
                    className="p-4 rounded-2xl bg-bg-soft border border-border/50 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-primary uppercase tracking-wider">
                          {enr.courseCode}
                        </p>
                        <p className="text-sm font-black text-secondary truncate">{enr.courseTitle}</p>
                      </div>
                      <StatusPill status={enr.status} />
                    </div>
                    {enr.status === 'approved' && (
                      <div>
                        <div className="flex justify-between text-[11px] font-bold text-text-muted mb-1">
                          <span>
                            {enr.completedLessons} / {enr.lessonCount} lessons completed
                          </span>
                          <span className="text-primary">{pct}%</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-border/60 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-black text-secondary">Latest Announcements</h3>
            <button
              type="button"
              onClick={() => navigate('/portal/student/announcements')}
              className="text-xs font-black text-primary hover:underline"
            >
              View All
            </button>
          </div>
          {announcements.length === 0 ? (
            <p className="text-xs font-medium text-text-muted py-10 text-center">
              No announcements right now.
            </p>
          ) : (
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="p-4 rounded-2xl bg-bg-soft border border-border/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase text-primary">
                      {a.courseCode || 'Global Notice'}
                    </span>
                    <span className="text-[10px] font-semibold text-text-muted">
                      {formatDateTime(a.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs font-black text-secondary mt-1">{a.title}</p>
                  <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortalDashboard;
