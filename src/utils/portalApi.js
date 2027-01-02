const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

async function requestJson(path, options = {}) {
  const { method = 'GET', body } = options;
  const endpoint = `${API_BASE}${path}`;

  try {
    const response = await fetch(endpoint, {
      method,
      credentials: 'include',
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        Accept: 'application/json',
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        status: response.status,
        message:
          'Unable to reach the TechnoXian portal server. Please ensure the site is running on PHP hosting with api/config.php configured.',
      };
    }

    const data = await response.json();
    if (!response.ok || !data.success) {
      return {
        ok: false,
        status: response.status,
        message: data.message || 'Request failed. Please try again.',
        errors: data.errors || {},
        data,
      };
    }

    return {
      ok: true,
      status: response.status,
      ...data,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      message: 'Network error while contacting the portal server. Please check your connection.',
    };
  }
}

export function formatNaira(amount) {
  const num = Number(amount || 0);
  if (Number.isNaN(num)) return '₦0';
  if (num === 0) return 'Free (₦0)';
  return `₦${num.toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function formatDateTime(value) {
  if (!value) return '—';
  const normalized =
    typeof value === 'string' && !value.includes('T') ? `${value.replace(' ', 'T')}Z` : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatShortDate(value) {
  if (!value) return '—';
  const normalized =
    typeof value === 'string' && value.length === 10 ? `${value}T00:00:00` : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// ---------- Auth, Profile & Access Control API ----------

export const authApi = {
  getStatus: () => requestJson('/api/auth.php?action=status'),
  login: (payload) => requestJson('/api/auth.php?action=login', { method: 'POST', body: payload }),
  logout: () => requestJson('/api/auth.php?action=logout', { method: 'POST', body: {} }),
  registerStudent: (payload) =>
    requestJson('/api/auth.php?action=register_student', { method: 'POST', body: payload }),
  setupAdmin: (payload) =>
    requestJson('/api/auth.php?action=setup_admin', { method: 'POST', body: payload }),
  createStaff: (payload) =>
    requestJson('/api/auth.php?action=create_staff', { method: 'POST', body: payload }),
  toggleUser: (userId) =>
    requestJson('/api/auth.php?action=toggle_user', { method: 'POST', body: { userId } }),
  updateUserAccess: (payload) =>
    requestJson('/api/auth.php?action=update_user_access', { method: 'POST', body: payload }),
  updateProfile: (payload) =>
    requestJson('/api/auth.php?action=update_profile', { method: 'POST', body: payload }),
  changePassword: (payload) =>
    requestJson('/api/auth.php?action=change_password', { method: 'POST', body: payload }),
  acceptTerms: (version) =>
    requestJson('/api/auth.php?action=accept_terms', { method: 'POST', body: { version } }),
  adminResetPassword: (payload) =>
    requestJson('/api/auth.php?action=admin_reset_password', { method: 'POST', body: payload }),
};

// ---------- Full Portal LMS & Operations API ----------

export const portalApi = {
  // Core Overview & Courses
  getStudentOverview: () => requestJson('/api/portal.php?action=student_overview'),
  getStaffOverview: () => requestJson('/api/portal.php?action=staff_overview'),
  getCourseDetail: (courseId) =>
    requestJson(`/api/portal.php?action=course_detail&courseId=${encodeURIComponent(courseId)}`),

  applyCourse: (payload) =>
    requestJson('/api/portal.php?action=apply_course', { method: 'POST', body: payload }),
  submitPayment: (payload) =>
    requestJson('/api/portal.php?action=submit_payment', { method: 'POST', body: payload }),
  withdrawApplication: (enrollmentId) =>
    requestJson('/api/portal.php?action=withdraw_application', {
      method: 'POST',
      body: { enrollmentId },
    }),
  toggleLessonProgress: (lessonId) =>
    requestJson('/api/portal.php?action=toggle_lesson_progress', {
      method: 'POST',
      body: { lessonId },
    }),

  saveCourse: (payload) =>
    requestJson('/api/portal.php?action=save_course', { method: 'POST', body: payload }),
  deleteCourse: (courseId) =>
    requestJson('/api/portal.php?action=delete_course', { method: 'POST', body: { courseId } }),

  saveLesson: (payload) =>
    requestJson('/api/portal.php?action=save_lesson', { method: 'POST', body: payload }),
  deleteLesson: (lessonId) =>
    requestJson('/api/portal.php?action=delete_lesson', { method: 'POST', body: { lessonId } }),

  // Announcements (Global & Course)
  getAnnouncements: () => requestJson('/api/portal.php?action=get_announcements'),
  createAnnouncement: (payload) =>
    requestJson('/api/portal.php?action=create_announcement', { method: 'POST', body: payload }),
  deleteAnnouncement: (announcementId) =>
    requestJson('/api/portal.php?action=delete_announcement', {
      method: 'POST',
      body: { announcementId },
    }),

  // Enrollment Verification
  reviewEnrollment: (payload) =>
    requestJson('/api/portal.php?action=review_enrollment', { method: 'POST', body: payload }),

  // Website Form Leads (All 7 phpMyAdmin tables)
  getLeads: (category = 'all') =>
    requestJson(`/api/portal.php?action=get_leads&category=${encodeURIComponent(category)}`),
  deleteLead: (category, id) =>
    requestJson('/api/portal.php?action=delete_lead', { method: 'POST', body: { category, id } }),

  // Attendance
  getAttendance: (courseId = 0, sessionDate = '') => {
    const qs = new URLSearchParams({ action: 'get_attendance' });
    if (courseId) qs.set('courseId', String(courseId));
    if (sessionDate) qs.set('sessionDate', sessionDate);
    return requestJson(`/api/portal.php?${qs.toString()}`);
  },
  saveAttendanceBatch: (payload) =>
    requestJson('/api/portal.php?action=save_attendance_batch', { method: 'POST', body: payload }),

  // Weekly Timetable
  getTimetable: () => requestJson('/api/portal.php?action=get_timetable'),
  saveTimetableSlot: (payload) =>
    requestJson('/api/portal.php?action=save_timetable_slot', { method: 'POST', body: payload }),
  deleteTimetableSlot: (slotId) =>
    requestJson('/api/portal.php?action=delete_timetable_slot', {
      method: 'POST',
      body: { slotId },
    }),

  // CBT Quizzes & Timed Assessments
  getQuizzes: () => requestJson('/api/portal.php?action=get_quizzes'),
  getQuizAttempts: (quizId) =>
    requestJson(`/api/portal.php?action=get_quiz_attempts&quizId=${encodeURIComponent(quizId)}`),
  saveQuiz: (payload) =>
    requestJson('/api/portal.php?action=save_quiz', { method: 'POST', body: payload }),
  deleteQuiz: (quizId) =>
    requestJson('/api/portal.php?action=delete_quiz', { method: 'POST', body: { quizId } }),
  startQuizAttempt: (quizId) =>
    requestJson('/api/portal.php?action=start_quiz_attempt', { method: 'POST', body: { quizId } }),
  saveQuizProgress: (attemptId, answers) =>
    requestJson('/api/portal.php?action=save_quiz_progress', {
      method: 'POST',
      body: { attemptId, answers },
    }),
  submitQuizAttempt: (attemptId, answers) =>
    requestJson('/api/portal.php?action=submit_quiz_attempt', {
      method: 'POST',
      body: { attemptId, answers },
    }),

  // Grades & Certificates
  getGrades: (courseId = 0) => {
    const qs = new URLSearchParams({ action: 'get_grades' });
    if (courseId) qs.set('courseId', String(courseId));
    return requestJson(`/api/portal.php?${qs.toString()}`);
  },
  saveGrade: (payload) =>
    requestJson('/api/portal.php?action=save_grade', { method: 'POST', body: payload }),
  issueCertificate: (payload) =>
    requestJson('/api/portal.php?action=issue_certificate', { method: 'POST', body: payload }),
  revokeCertificate: (certificateId) =>
    requestJson('/api/portal.php?action=revoke_certificate', {
      method: 'POST',
      body: { certificateId },
    }),

  // Forensic System Activity Logs
  getActivityLogs: (params = {}) => {
    const qs = new URLSearchParams({ action: 'get_activity_logs' });
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    return requestJson(`/api/portal.php?${qs.toString()}`);
  },

  // Role-Scoped Notifications (Admin/Staff vs Student)
  getNotifications: () => requestJson('/api/portal.php?action=get_notifications'),
  markNotificationsRead: (keys = []) =>
    requestJson('/api/portal.php?action=mark_notifications_read', {
      method: 'POST',
      body: { keys },
    }),
};
