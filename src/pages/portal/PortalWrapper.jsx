import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Loader2, ShieldOff, LogOut } from 'lucide-react';
import { useAuth, getPortalHomeForUser } from '../../context/AuthContext';
import { portalApi } from '../../utils/portalApi';
import PortalLayout from '../../components/portal/PortalLayout';

const PortalDashboard = lazy(() => import('./PortalDashboard'));
const PortalCourses = lazy(() => import('./PortalCourses'));
const PortalEnrollments = lazy(() => import('./PortalEnrollments'));
const PortalAttendance = lazy(() => import('./PortalAttendance'));
const PortalTimetable = lazy(() => import('./PortalTimetable'));
const PortalQuizzes = lazy(() => import('./PortalQuizzes'));
const PortalGradesCertificates = lazy(() => import('./PortalGradesCertificates'));
const PortalAnnouncements = lazy(() => import('./PortalAnnouncements'));
const PortalLeads = lazy(() => import('./PortalLeads'));
const PortalCms = lazy(() => import('./PortalCms'));
const PortalUsers = lazy(() => import('./PortalUsers'));
const PortalLogs = lazy(() => import('./PortalLogs'));
const PortalSettings = lazy(() => import('./PortalSettings'));

const TAB_TITLES = {
  courses: 'Courses & Lessons',
  enrollments: 'Payments & Approvals',
  attendance: 'Attendance Register',
  timetable: 'Weekly Timetable',
  quizzes: 'CBT Quizzes & Assessments',
  grades: 'Grades & Certificates',
  announcements: 'Announcements',
  leads: 'Website Form Leads',
  cms: 'Website Content Manager',
  users: 'Users & Access Control',
  logs: 'System Activity Logs',
  settings: 'Account Settings',
};

const PortalWrapper = () => {
  const { role: routeRole, tab } = useParams();
  const { user, loading, effectiveRole, logout } = useAuth();
  const [pendingVerifications, setPendingVerifications] = useState(0);

  useEffect(() => {
    let active = true;
    if (effectiveRole === 'admin' || effectiveRole === 'staff') {
      portalApi.getStaffOverview().then((res) => {
        if (active && res.ok) {
          setPendingVerifications(res.stats?.pendingVerifications || 0);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [effectiveRole, tab]);

  if (loading) {
    return (
      <div className="tx-portal min-h-screen flex items-center justify-center bg-bg-soft">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted uppercase tracking-widest">
            Verifying portal session...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.accessRestricted || !user.isActive) {
    return (
      <div className="tx-portal min-h-screen flex items-center justify-center p-4 bg-bg-soft">
        <div className="bg-white max-w-md w-full rounded-[2rem] border border-red-200 p-8 text-center shadow-xl space-y-4">
          <div className="h-14 w-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <ShieldOff size={28} />
          </div>
          <h2 className="text-xl font-black text-secondary">Account Access Restricted</h2>
          <p className="text-xs text-text-muted leading-relaxed">
            {user.restrictionReason ||
              'Your account access has been temporarily suspended by TechnoXian Nigeria administration.'}
          </p>
          <button
            type="button"
            onClick={() => logout()}
            className="tx-btn tx-btn-primary w-full py-3 text-xs"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>
    );
  }

  // Keep user inside their authorized role prefix
  if (routeRole !== effectiveRole) {
    return <Navigate to={getPortalHomeForUser(user)} replace />;
  }

  const title =
    (tab && TAB_TITLES[tab]) ||
    `${effectiveRole.charAt(0).toUpperCase() + effectiveRole.slice(1)} Dashboard`;

  const renderTab = () => {
    switch (tab) {
      case 'courses':
        return <PortalCourses role={effectiveRole} user={user} />;
      case 'enrollments':
        return <PortalEnrollments role={effectiveRole} user={user} />;
      case 'attendance':
        return <PortalAttendance role={effectiveRole} user={user} />;
      case 'timetable':
        return <PortalTimetable role={effectiveRole} user={user} />;
      case 'quizzes':
        return <PortalQuizzes role={effectiveRole} user={user} />;
      case 'grades':
        return <PortalGradesCertificates role={effectiveRole} user={user} />;
      case 'announcements':
        return <PortalAnnouncements role={effectiveRole} user={user} />;
      case 'leads':
        return effectiveRole === 'admin' || effectiveRole === 'staff' ? (
          <PortalLeads role={effectiveRole} user={user} />
        ) : (
          <Navigate to="/portal/student" replace />
        );
      case 'cms':
        return effectiveRole === 'admin' ? (
          <PortalCms user={user} />
        ) : (
          <Navigate to={getPortalHomeForUser(user)} replace />
        );
      case 'users':
        return effectiveRole === 'admin' ? (
          <PortalUsers user={user} />
        ) : (
          <Navigate to={getPortalHomeForUser(user)} replace />
        );
      case 'logs':
        return effectiveRole === 'admin' ? (
          <PortalLogs />
        ) : (
          <Navigate to={getPortalHomeForUser(user)} replace />
        );
      case 'settings':
        return <PortalSettings />;
      default:
        return <PortalDashboard role={effectiveRole} user={user} />;
    }
  };

  return (
    <PortalLayout
      role={effectiveRole}
      title={title}
      user={user}
      pendingVerifications={pendingVerifications}
    >
      <Suspense
        fallback={
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <Loader2 size={30} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading module...</p>
          </div>
        }
      >
        {renderTab()}
      </Suspense>
    </PortalLayout>
  );
};

export default PortalWrapper;
