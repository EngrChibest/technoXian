const API_BASE = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/+$/, '');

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
  const normalized = typeof value === 'string' && !value.includes('T') ? `${value.replace(' ', 'T')}Z` : value;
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

// ---------- Auth API ----------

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
};

// ---------- Portal Course Management API ----------

export const portalApi = {
  getStudentOverview: () => requestJson('/api/portal.php?action=student_overview'),
  getStaffOverview: () => requestJson('/api/portal.php?action=staff_overview'),
  getCourseDetail: (courseId) =>
    requestJson(`/api/portal.php?action=course_detail&courseId=${encodeURIComponent(courseId)}`),

  applyCourse: (payload) =>
    requestJson('/api/portal.php?action=apply_course', { method: 'POST', body: payload }),
  submitPayment: (payload) =>
    requestJson('/api/portal.php?action=submit_payment', { method: 'POST', body: payload }),
  withdrawApplication: (enrollmentId) =>
    requestJson('/api/portal.php?action=withdraw_application', { method: 'POST', body: { enrollmentId } }),
  toggleLessonProgress: (lessonId) =>
    requestJson('/api/portal.php?action=toggle_lesson_progress', { method: 'POST', body: { lessonId } }),

  saveCourse: (payload) =>
    requestJson('/api/portal.php?action=save_course', { method: 'POST', body: payload }),
  deleteCourse: (courseId) =>
    requestJson('/api/portal.php?action=delete_course', { method: 'POST', body: { courseId } }),

  saveLesson: (payload) =>
    requestJson('/api/portal.php?action=save_lesson', { method: 'POST', body: payload }),
  deleteLesson: (lessonId) =>
    requestJson('/api/portal.php?action=delete_lesson', { method: 'POST', body: { lessonId } }),

  createAnnouncement: (payload) =>
    requestJson('/api/portal.php?action=create_announcement', { method: 'POST', body: payload }),
  deleteAnnouncement: (announcementId) =>
    requestJson('/api/portal.php?action=delete_announcement', { method: 'POST', body: { announcementId } }),

  reviewEnrollment: (payload) =>
    requestJson('/api/portal.php?action=review_enrollment', { method: 'POST', body: payload }),
};
