import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import { useNavigate } from 'react-router-dom';
import PortalShell from '../components/portal/PortalShell';
import EnrollmentStatusChip from '../components/portal/EnrollmentStatusChip';
import { useAuth } from '../context/AuthContext';
import { authApi, formatDateTime, formatNaira, portalApi } from '../utils/portalApi';

const COURSE_CATEGORIES = [
  'Robotics',
  'Internet of Things (IoT)',
  'Embedded Systems',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Cyber Security',
  'UAV / Drones',
  'Virtual & Augmented Reality',
  'App Development',
];

const EMPTY_COURSE_FORM = {
  id: 0,
  code: '',
  title: '',
  category: 'Robotics',
  learningModel: 'Virtual',
  duration: '8 Weeks',
  feeNgn: '15000',
  capacity: '30',
  schedule: '',
  instructorName: '',
  status: 'published',
  description: '',
  paymentInstructions: '',
};

const EMPTY_LESSON_FORM = {
  id: 0,
  moduleOrder: '1',
  title: '',
  durationMinutes: '45',
  summary: '',
  content: '',
  resourceUrl: '',
};

export default function StaffDashboard() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [tab, setTab] = useState('approvals');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [stats, setStats] = useState({});
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [users, setUsers] = useState([]);

  // Enrollment filters
  const [statusFilter, setStatusFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');

  // Review payment dialog
  const [reviewDialog, setReviewDialog] = useState({
    open: false,
    enrollment: null,
    decision: 'approved',
    remarks: '',
    submitting: false,
    error: '',
  });

  // Course modal
  const [courseDialog, setCourseDialog] = useState({
    open: false,
    form: EMPTY_COURSE_FORM,
    errors: {},
    submitting: false,
  });

  // Manage course content (lessons + announcements) view
  const [managedCourseId, setManagedCourseId] = useState(null);
  const [courseDetailLoading, setCourseDetailLoading] = useState(false);
  const [courseDetail, setCourseDetail] = useState(null);

  const [lessonDialog, setLessonDialog] = useState({
    open: false,
    form: EMPTY_LESSON_FORM,
    errors: {},
    submitting: false,
  });

  const [announcementForm, setAnnouncementForm] = useState({ title: '', body: '' });
  const [announcementSubmitting, setAnnouncementSubmitting] = useState(false);

  // Add staff dialog
  const [staffDialog, setStaffDialog] = useState({
    open: false,
    form: { fullName: '', email: '', phone: '', password: '', role: 'staff' },
    errors: {},
    submitting: false,
  });

  useEffect(() => {
    document.title = 'Staff & Admin Portal | TechnoXian Nigeria';
  }, []);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login', { replace: true });
      } else if (user.role === 'student') {
        navigate('/dashboard/student', { replace: true });
      }
    }
  }, [authLoading, user, navigate]);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError('');
    const res = await portalApi.getStaffOverview();
    setLoading(false);
    if (res.ok) {
      setStats(res.stats || {});
      setCourses(res.courses || []);
      setEnrollments(res.enrollments || []);
      setUsers(res.users || []);
    } else {
      setError(res.message || 'Failed to load staff dashboard.');
    }
  }, []);

  useEffect(() => {
    if (!authLoading && user && (user.role === 'admin' || user.role === 'staff')) {
      loadOverview();
    }
  }, [authLoading, user, loadOverview]);

  const loadManagedCourse = useCallback(async (courseId) => {
    setManagedCourseId(courseId);
    setCourseDetailLoading(true);
    const res = await portalApi.getCourseDetail(courseId);
    setCourseDetailLoading(false);
    if (res.ok) {
      setCourseDetail(res);
    } else {
      setError(res.message || 'Unable to load course content.');
      setManagedCourseId(null);
    }
  }, []);

  const filteredEnrollments = useMemo(() => {
    return enrollments.filter((e) => {
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (courseFilter !== 'all' && String(e.courseId) !== String(courseFilter)) return false;
      return true;
    });
  }, [enrollments, statusFilter, courseFilter]);

  // ---------- Payment Verification Handlers ----------
  const openReviewDialog = (enrollment, decision) => {
    setReviewDialog({
      open: true,
      enrollment,
      decision,
      remarks: decision === 'approved' ? 'Payment verified and course access approved.' : '',
      submitting: false,
      error: '',
    });
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (reviewDialog.decision === 'rejected' && !reviewDialog.remarks.trim()) {
      setReviewDialog((prev) => ({
        ...prev,
        error: 'Please enter a brief reason so the student knows what to correct.',
      }));
      return;
    }

    setReviewDialog((prev) => ({ ...prev, submitting: true, error: '' }));
    const res = await portalApi.reviewEnrollment({
      enrollmentId: reviewDialog.enrollment.id,
      decision: reviewDialog.decision,
      adminRemarks: reviewDialog.remarks.trim(),
    });

    if (res.ok) {
      setFeedback(res.message);
      setReviewDialog({
        open: false,
        enrollment: null,
        decision: 'approved',
        remarks: '',
        submitting: false,
        error: '',
      });
      await loadOverview();
    } else {
      setReviewDialog((prev) => ({
        ...prev,
        submitting: false,
        error: res.message || 'Unable to save verification decision.',
      }));
    }
  };

  // ---------- Course CRUD Handlers ----------
  const openCreateCourse = () => {
    setCourseDialog({
      open: true,
      form: { ...EMPTY_COURSE_FORM, instructorName: user?.fullName || '' },
      errors: {},
      submitting: false,
    });
  };

  const openEditCourse = (course) => {
    setCourseDialog({
      open: true,
      form: {
        id: course.id,
        code: course.code,
        title: course.title,
        category: course.category,
        learningModel: course.learningModel,
        duration: course.duration,
        feeNgn: String(course.feeNgn ?? 0),
        capacity: String(course.capacity ?? 30),
        schedule: course.schedule || '',
        instructorName: course.instructorName || '',
        status: course.status,
        description: course.description,
        paymentInstructions: course.paymentInstructions || '',
      },
      errors: {},
      submitting: false,
    });
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    const f = courseDialog.form;
    const nextErrors = {};
    if (!f.code.trim()) nextErrors.code = 'Course Code is required.';
    if (!f.title.trim()) nextErrors.title = 'Course Title is required.';
    if (!f.description.trim()) nextErrors.description = 'Description is required.';
    if (f.feeNgn === '' || Number.isNaN(Number(f.feeNgn)) || Number(f.feeNgn) < 0) {
      nextErrors.feeNgn = 'Fee must be 0 or greater.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setCourseDialog((p) => ({ ...p, errors: nextErrors }));
      return;
    }

    setCourseDialog((p) => ({ ...p, submitting: true, errors: {} }));
    const res = await portalApi.saveCourse({
      id: f.id,
      code: f.code.trim(),
      title: f.title.trim(),
      category: f.category,
      learningModel: f.learningModel,
      duration: f.duration.trim(),
      feeNgn: Number(f.feeNgn),
      capacity: Number(f.capacity) || 30,
      schedule: f.schedule.trim(),
      instructorName: f.instructorName.trim(),
      status: f.status,
      description: f.description.trim(),
      paymentInstructions: f.paymentInstructions.trim(),
    });

    if (res.ok) {
      setFeedback(res.message);
      setCourseDialog({ open: false, form: EMPTY_COURSE_FORM, errors: {}, submitting: false });
      await loadOverview();
    } else {
      setCourseDialog((p) => ({
        ...p,
        submitting: false,
        errors: res.errors || { general: res.message },
      }));
    }
  };

  const handleDeleteCourse = async (course) => {
    if (!window.confirm(`Delete "${course.title}" (${course.code}) and all its lessons and enrollments?`)) {
      return;
    }
    const res = await portalApi.deleteCourse(course.id);
    if (res.ok) {
      setFeedback(res.message);
      await loadOverview();
    } else {
      setError(res.message || 'Unable to delete course.');
    }
  };

  // ---------- Lesson & Announcement Handlers ----------
  const openAddLesson = () => {
    const nextOrder = (courseDetail?.lessons?.length || 0) + 1;
    setLessonDialog({
      open: true,
      form: { ...EMPTY_LESSON_FORM, moduleOrder: String(nextOrder) },
      errors: {},
      submitting: false,
    });
  };

  const openEditLesson = (lesson) => {
    setLessonDialog({
      open: true,
      form: {
        id: lesson.id,
        moduleOrder: String(lesson.moduleOrder),
        title: lesson.title,
        durationMinutes: lesson.durationMinutes ? String(lesson.durationMinutes) : '',
        summary: lesson.summary || '',
        content: lesson.content,
        resourceUrl: lesson.resourceUrl || '',
      },
      errors: {},
      submitting: false,
    });
  };

  const handleSaveLesson = async (e) => {
    e.preventDefault();
    const f = lessonDialog.form;
    const nextErrors = {};
    if (!f.title.trim()) nextErrors.title = 'Lesson Title is required.';
    if (!f.content.trim()) nextErrors.content = 'Lesson Content is required.';
    if (Object.keys(nextErrors).length > 0) {
      setLessonDialog((p) => ({ ...p, errors: nextErrors }));
      return;
    }

    setLessonDialog((p) => ({ ...p, submitting: true, errors: {} }));
    const res = await portalApi.saveLesson({
      id: f.id,
      courseId: managedCourseId,
      moduleOrder: Number(f.moduleOrder) || 1,
      title: f.title.trim(),
      durationMinutes: f.durationMinutes !== '' ? Number(f.durationMinutes) : null,
      summary: f.summary.trim(),
      content: f.content.trim(),
      resourceUrl: f.resourceUrl.trim(),
    });

    if (res.ok) {
      setFeedback(res.message);
      setLessonDialog({ open: false, form: EMPTY_LESSON_FORM, errors: {}, submitting: false });
      await loadManagedCourse(managedCourseId);
      loadOverview();
    } else {
      setLessonDialog((p) => ({
        ...p,
        submitting: false,
        errors: res.errors || { general: res.message },
      }));
    }
  };

  const handleDeleteLesson = async (lessonId) => {
    if (!window.confirm('Remove this lesson from the course?')) return;
    const res = await portalApi.deleteLesson(lessonId);
    if (res.ok) {
      setFeedback(res.message);
      await loadManagedCourse(managedCourseId);
      loadOverview();
    } else {
      setError(res.message || 'Unable to delete lesson.');
    }
  };

  const handlePostAnnouncement = async (e) => {
    e.preventDefault();
    if (!announcementForm.title.trim() || !announcementForm.body.trim()) return;
    setAnnouncementSubmitting(true);
    const res = await portalApi.createAnnouncement({
      courseId: managedCourseId,
      title: announcementForm.title.trim(),
      body: announcementForm.body.trim(),
    });
    setAnnouncementSubmitting(false);
    if (res.ok) {
      setFeedback(res.message);
      setAnnouncementForm({ title: '', body: '' });
      await loadManagedCourse(managedCourseId);
    } else {
      setError(res.message || 'Unable to post announcement.');
    }
  };

  const handleDeleteAnnouncement = async (announcementId) => {
    const res = await portalApi.deleteAnnouncement(announcementId);
    if (res.ok) {
      setFeedback(res.message);
      await loadManagedCourse(managedCourseId);
    }
  };

  // ---------- Staff Account Handlers ----------
  const handleCreateStaff = async (e) => {
    e.preventDefault();
    const f = staffDialog.form;
    const nextErrors = {};
    if (!f.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!f.email.trim()) nextErrors.email = 'Email is required.';
    if (f.password.length < 8) nextErrors.password = 'At least 8 characters required.';
    if (Object.keys(nextErrors).length > 0) {
      setStaffDialog((p) => ({ ...p, errors: nextErrors }));
      return;
    }

    setStaffDialog((p) => ({ ...p, submitting: true, errors: {} }));
    const res = await authApi.createStaff({
      fullName: f.fullName.trim(),
      email: f.email.trim(),
      phone: f.phone.trim(),
      password: f.password,
      role: f.role,
    });

    if (res.ok) {
      setFeedback(res.message);
      setStaffDialog({
        open: false,
        form: { fullName: '', email: '', phone: '', password: '', role: 'staff' },
        errors: {},
        submitting: false,
      });
      await loadOverview();
    } else {
      setStaffDialog((p) => ({
        ...p,
        submitting: false,
        errors: res.errors || { general: res.message },
      }));
    }
  };

  const handleToggleUser = async (targetUser) => {
    const res = await authApi.toggleUser(targetUser.id);
    if (res.ok) {
      setFeedback(res.message);
      await loadOverview();
    } else {
      setError(res.message || 'Unable to update account status.');
    }
  };

  if (authLoading || !user) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // ---------- Course Lessons & Announcements Manager Sub-View ----------
  if (managedCourseId !== null) {
    const lessons = courseDetail?.lessons || [];
    const announcements = courseDetail?.announcements || [];

    return (
      <PortalShell
        title={`Manage Content: ${courseDetail?.course?.title || 'Course'}`}
        subtitle={
          courseDetail?.course
            ? `${courseDetail.course.code} • ${formatNaira(courseDetail.course.feeNgn)} • ${courseDetail.course.approvedCount} approved student(s)`
            : 'Loading course...'
        }
      >
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => {
            setManagedCourseId(null);
            setCourseDetail(null);
          }}
          sx={{ mb: 2.5, textTransform: 'none', fontWeight: 600 }}
        >
          Back to Staff Dashboard
        </Button>

        {feedback && (
          <Alert severity="success" sx={{ mb: 2 }} onClose={() => setFeedback('')}>
            {feedback}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {courseDetailLoading ? (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {/* Lessons */}
            <Grid item xs={12} md={7}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A' }}>
                    Lessons &amp; Modules ({lessons.length})
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<AddIcon />}
                    onClick={openAddLesson}
                    sx={{ textTransform: 'none', fontWeight: 600 }}
                  >
                    Add Lesson
                  </Button>
                </Box>

                {lessons.length === 0 ? (
                  <Typography variant="body2" sx={{ color: '#64748B', py: 3, textAlign: 'center' }}>
                    No lessons added yet. Click &ldquo;Add Lesson&rdquo; to publish course modules for approved students.
                  </Typography>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {lessons.map((lesson) => (
                      <Paper
                        key={lesson.id}
                        elevation={0}
                        sx={{ p: 2, borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                          <Box>
                            <Chip
                              size="small"
                              label={`Module ${lesson.moduleOrder}`}
                              sx={{ mb: 0.75, backgroundColor: '#ECFDF5', color: '#047857', fontWeight: 600 }}
                            />
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A' }}>
                              {lesson.title}
                            </Typography>
                            {lesson.summary && (
                              <Typography variant="body2" sx={{ color: '#64748B', mt: 0.25 }}>
                                {lesson.summary}
                              </Typography>
                            )}
                          </Box>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <IconButton size="small" onClick={() => openEditLesson(lesson)} aria-label="Edit lesson">
                              <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                            <IconButton size="small" color="error" onClick={() => handleDeleteLesson(lesson.id)} aria-label="Delete lesson">
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </Box>
                      </Paper>
                    ))}
                  </Box>
                )}
              </Paper>
            </Grid>

            {/* Announcements */}
            <Grid item xs={12} md={5}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <CampaignOutlinedIcon sx={{ color: '#00A859' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A' }}>
                    Course Announcements
                  </Typography>
                </Box>

                <Box component="form" onSubmit={handlePostAnnouncement} sx={{ mb: 3 }}>
                  <TextField
                    required
                    fullWidth
                    size="small"
                    label="Announcement Title"
                    value={announcementForm.title}
                    onChange={(e) => setAnnouncementForm((p) => ({ ...p, title: e.target.value }))}
                    sx={{ mb: 1.5 }}
                  />
                  <TextField
                    required
                    fullWidth
                    multiline
                    minRows={2}
                    size="small"
                    label="Message to Approved Students"
                    value={announcementForm.body}
                    onChange={(e) => setAnnouncementForm((p) => ({ ...p, body: e.target.value }))}
                    sx={{ mb: 1.5 }}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="small"
                    fullWidth
                    disabled={announcementSubmitting}
                    sx={{ textTransform: 'none', fontWeight: 600 }}
                  >
                    {announcementSubmitting ? 'Posting...' : 'Post Announcement'}
                  </Button>
                </Box>

                <Divider sx={{ mb: 2 }} />

                {announcements.length === 0 ? (
                  <Typography variant="body2" sx={{ color: '#64748B' }}>
                    No announcements yet.
                  </Typography>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {announcements.map((a) => (
                      <Box key={a.id} sx={{ p: 1.5, borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F172A' }}>
                            {a.title}
                          </Typography>
                          <IconButton size="small" color="error" onClick={() => handleDeleteAnnouncement(a.id)}>
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Box>
                        <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 0.5 }}>
                          {a.authorName} • {formatDateTime(a.createdAt)}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#334155', whiteSpace: 'pre-line' }}>
                          {a.body}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* Lesson Create/Edit Dialog */}
        <Dialog
          open={lessonDialog.open}
          onClose={() => !lessonDialog.submitting && setLessonDialog((p) => ({ ...p, open: false }))}
          maxWidth="sm"
          fullWidth
        >
          <Box component="form" noValidate onSubmit={handleSaveLesson}>
            <DialogTitle sx={{ fontWeight: 700 }}>
              {lessonDialog.form.id ? 'Edit Lesson' : 'Add Course Lesson'}
            </DialogTitle>
            <DialogContent dividers>
              {lessonDialog.errors.general && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {lessonDialog.errors.general}
                </Alert>
              )}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    required
                    fullWidth
                    type="number"
                    label="Module #"
                    inputProps={{ min: 1 }}
                    value={lessonDialog.form.moduleOrder}
                    onChange={(e) =>
                      setLessonDialog((p) => ({ ...p, form: { ...p.form, moduleOrder: e.target.value } }))
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={8}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Duration (Minutes)"
                    inputProps={{ min: 1 }}
                    value={lessonDialog.form.durationMinutes}
                    onChange={(e) =>
                      setLessonDialog((p) => ({ ...p, form: { ...p.form, durationMinutes: e.target.value } }))
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Lesson Title"
                    value={lessonDialog.form.title}
                    onChange={(e) =>
                      setLessonDialog((p) => ({ ...p, form: { ...p.form, title: e.target.value } }))
                    }
                    error={Boolean(lessonDialog.errors.title)}
                    helperText={lessonDialog.errors.title}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Short Summary (Optional)"
                    value={lessonDialog.form.summary}
                    onChange={(e) =>
                      setLessonDialog((p) => ({ ...p, form: { ...p.form, summary: e.target.value } }))
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    multiline
                    minRows={5}
                    label="Lesson Content / Study Notes"
                    value={lessonDialog.form.content}
                    onChange={(e) =>
                      setLessonDialog((p) => ({ ...p, form: { ...p.form, content: e.target.value } }))
                    }
                    error={Boolean(lessonDialog.errors.content)}
                    helperText={lessonDialog.errors.content}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="External Resource / Video / Slides URL (Optional)"
                    placeholder="https://..."
                    value={lessonDialog.form.resourceUrl}
                    onChange={(e) =>
                      setLessonDialog((p) => ({ ...p, form: { ...p.form, resourceUrl: e.target.value } }))
                    }
                    error={Boolean(lessonDialog.errors.resourceUrl)}
                    helperText={lessonDialog.errors.resourceUrl}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
              <Button onClick={() => setLessonDialog((p) => ({ ...p, open: false }))} sx={{ textTransform: 'none' }}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={lessonDialog.submitting} sx={{ textTransform: 'none', fontWeight: 600 }}>
                {lessonDialog.submitting ? 'Saving...' : 'Save Lesson'}
              </Button>
            </DialogActions>
          </Box>
        </Dialog>
      </PortalShell>
    );
  }

  // ---------- Main Staff & Admin Dashboard ----------
  return (
    <PortalShell
      title="Staff & Admin Course Portal"
      subtitle="Manage TechnoXian courses, verify student payments, and approve course enrollments."
      onRefresh={loadOverview}
      refreshing={loading}
    >
      {error && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px' }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {feedback && (
        <Alert severity="success" sx={{ mb: 2.5, borderRadius: '10px' }} onClose={() => setFeedback('')}>
          {feedback}
        </Alert>
      )}

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        {[
          {
            label: 'Awaiting Payment Verification',
            value: stats.pendingVerifications || 0,
            accent: (stats.pendingVerifications || 0) > 0 ? '#D97706' : '#0F172A',
          },
          { label: 'Published Courses', value: stats.publishedCourses || 0, accent: '#00A859' },
          { label: 'Approved Enrollments', value: stats.approvedEnrollments || 0, accent: '#0284C7' },
          { label: 'Registered Students', value: stats.totalStudents || 0, accent: '#0F172A' },
        ].map((kpi) => (
          <Grid item xs={6} md={3} key={kpi.label}>
            <Paper elevation={0} sx={{ p: 2.5, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>
                {kpi.label}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: kpi.accent, mt: 0.5 }}>
                {kpi.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: '16px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            px: 2,
            borderBottom: '1px solid #E2E8F0',
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem', py: 2 },
          }}
        >
          <Tab
            value="approvals"
            label={`Payment Approvals (${stats.pendingVerifications || 0} pending)`}
          />
          <Tab value="courses" label={`Courses & Content (${courses.length})`} />
          <Tab value="users" label={`Users & Staff (${users.length})`} />
        </Tabs>

        <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          {loading ? (
            <Box sx={{ py: 6, textAlign: 'center' }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              {/* TAB 1: Payment Approvals & Enrollments */}
              {tab === 'approvals' && (
                <>
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12} sm={6} md={4}>
                      <TextField
                        select
                        fullWidth
                        size="small"
                        label="Filter by Status"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                      >
                        <MenuItem value="all">All Statuses</MenuItem>
                        <MenuItem value="payment_submitted">Awaiting Verification</MenuItem>
                        <MenuItem value="pending_payment">Payment Required</MenuItem>
                        <MenuItem value="approved">Approved &amp; Enrolled</MenuItem>
                        <MenuItem value="rejected">Rejected</MenuItem>
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6} md={4}>
                      <TextField
                        select
                        fullWidth
                        size="small"
                        label="Filter by Course"
                        value={courseFilter}
                        onChange={(e) => setCourseFilter(e.target.value)}
                      >
                        <MenuItem value="all">All Courses</MenuItem>
                        {courses.map((c) => (
                          <MenuItem key={c.id} value={String(c.id)}>
                            {c.code} — {c.title}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>

                  {filteredEnrollments.length === 0 ? (
                    <Box sx={{ py: 5, textAlign: 'center' }}>
                      <Typography variant="body1" sx={{ color: '#64748B' }}>
                        No student course applications match the current filter.
                      </Typography>
                    </Box>
                  ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {filteredEnrollments.map((enr) => (
                        <Paper
                          key={enr.id}
                          elevation={0}
                          sx={{
                            p: 2.5,
                            borderRadius: '12px',
                            border: '1px solid',
                            borderColor: enr.status === 'payment_submitted' ? '#FCD34D' : '#E2E8F0',
                            backgroundColor: enr.status === 'payment_submitted' ? '#FFFBEB' : '#F8FAFC',
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
                            <Box sx={{ minWidth: 0 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.75 }}>
                                <EnrollmentStatusChip status={enr.status} />
                                <Chip size="small" label={enr.courseCode} sx={{ fontWeight: 700 }} />
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F172A' }}>
                                  {enr.courseTitle} ({formatNaira(enr.courseFeeNgn)})
                                </Typography>
                              </Box>

                              <Typography variant="body2" sx={{ color: '#0F172A', fontWeight: 600 }}>
                                {enr.studentName} — <span style={{ color: '#475569', fontWeight: 400 }}>{enr.studentEmail}</span>
                                {enr.studentPhone ? <span style={{ color: '#64748B', fontWeight: 400 }}> • {enr.studentPhone}</span> : ''}
                              </Typography>

                              {enr.paymentReference ? (
                                <Box sx={{ mt: 1, p: 1.25, borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                                  <Typography variant="caption" sx={{ color: '#0F172A', display: 'block' }}>
                                    <strong>Paid:</strong> {formatNaira(enr.paymentAmount)} • <strong>Method:</strong> {enr.paymentMethod} • <strong>Ref:</strong>{' '}
                                    <code>{enr.paymentReference}</code>
                                  </Typography>
                                  {enr.paymentNote && (
                                    <Typography variant="caption" sx={{ color: '#475569', display: 'block', mt: 0.25 }}>
                                      <strong>Student Note:</strong> {enr.paymentNote}
                                    </Typography>
                                  )}
                                  <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mt: 0.25 }}>
                                    Submitted: {formatDateTime(enr.paymentSubmittedAt)}
                                  </Typography>
                                </Box>
                              ) : (
                                <Typography variant="caption" sx={{ color: '#92400E', display: 'block', mt: 0.75 }}>
                                  Student has applied but has not submitted payment proof yet.
                                </Typography>
                              )}

                              {enr.adminRemarks && (
                                <Typography variant="caption" sx={{ color: '#475569', display: 'block', mt: 0.75 }}>
                                  <strong>Last Review ({enr.verifiedByName || 'Admin'}):</strong> {enr.adminRemarks}
                                </Typography>
                              )}
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              {enr.status !== 'approved' && (
                                <Button
                                  size="small"
                                  variant="contained"
                                  startIcon={<CheckCircleOutlineIcon />}
                                  onClick={() => openReviewDialog(enr, 'approved')}
                                  sx={{ textTransform: 'none', fontWeight: 600 }}
                                >
                                  Verify &amp; Approve
                                </Button>
                              )}
                              {enr.status !== 'rejected' && (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  color="error"
                                  startIcon={<CancelOutlinedIcon />}
                                  onClick={() => openReviewDialog(enr, 'rejected')}
                                  sx={{ textTransform: 'none', fontWeight: 600 }}
                                >
                                  {enr.status === 'approved' ? 'Revoke' : 'Reject'}
                                </Button>
                              )}
                            </Box>
                          </Box>
                        </Paper>
                      ))}
                    </Box>
                  )}
                </>
              )}

              {/* TAB 2: Courses & Content */}
              {tab === 'courses' && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
                    <Typography variant="body2" sx={{ color: '#64748B' }}>
                      Create courses, set course fees &amp; payment instructions, and manage modules and announcements.
                    </Typography>
                    <Button
                      id="staff-create-course-btn"
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={openCreateCourse}
                      sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                    >
                      New Course
                    </Button>
                  </Box>

                  {courses.length === 0 ? (
                    <Box sx={{ py: 5, textAlign: 'center' }}>
                      <MenuBookOutlinedIcon sx={{ fontSize: 48, color: '#94A3B8', mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.75 }}>
                        No courses yet
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748B', mb: 2.5 }}>
                        Create your first TechnoXian course so students can browse, apply, and submit payment.
                      </Typography>
                      <Button variant="contained" startIcon={<AddIcon />} onClick={openCreateCourse} sx={{ textTransform: 'none', fontWeight: 600 }}>
                        Create First Course
                      </Button>
                    </Box>
                  ) : (
                    <Grid container spacing={2.5}>
                      {courses.map((course) => (
                        <Grid item xs={12} md={6} key={course.id}>
                          <Paper
                            elevation={0}
                            sx={{
                              p: 3,
                              borderRadius: '14px',
                              border: '1px solid #E2E8F0',
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                            }}
                          >
                            <Box>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                                  <Chip size="small" label={course.code} sx={{ fontWeight: 700 }} />
                                  <Chip
                                    size="small"
                                    label={course.status}
                                    sx={{
                                      textTransform: 'capitalize',
                                      backgroundColor: course.status === 'published' ? '#DCFCE7' : '#F1F5F9',
                                      color: course.status === 'published' ? '#166534' : '#475569',
                                      fontWeight: 600,
                                    }}
                                  />
                                  {course.pendingVerificationCount > 0 && (
                                    <Chip
                                      size="small"
                                      label={`${course.pendingVerificationCount} pending payment`}
                                      sx={{ backgroundColor: '#FEF3C7', color: '#92400E', fontWeight: 600 }}
                                    />
                                  )}
                                </Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#00A859', whiteSpace: 'nowrap' }}>
                                  {formatNaira(course.feeNgn)}
                                </Typography>
                              </Box>

                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.75 }}>
                                {course.title}
                              </Typography>
                              <Typography variant="body2" sx={{ color: '#475569', mb: 1.5 }}>
                                {course.description}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 2 }}>
                                {course.category} • {course.learningModel} • {course.duration} • {course.lessonCount} lessons • {course.approvedCount}/{course.capacity} enrolled
                              </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              <Button
                                size="small"
                                variant="contained"
                                onClick={() => loadManagedCourse(course.id)}
                                sx={{ textTransform: 'none', fontWeight: 600, flexGrow: 1 }}
                              >
                                Lessons &amp; Announcements
                              </Button>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<EditOutlinedIcon fontSize="small" />}
                                onClick={() => openEditCourse(course)}
                                sx={{ textTransform: 'none' }}
                              >
                                Edit
                              </Button>
                              <IconButton size="small" color="error" onClick={() => handleDeleteCourse(course)} aria-label="Delete course">
                                <DeleteOutlineIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </>
              )}

              {/* TAB 3: Users & Staff */}
              {tab === 'users' && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
                    <Typography variant="body2" sx={{ color: '#64748B' }}>
                      Manage staff/admin accounts and view registered students.
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<PersonAddAlt1OutlinedIcon />}
                      onClick={() =>
                        setStaffDialog({
                          open: true,
                          form: { fullName: '', email: '', phone: '', password: '', role: 'student' },
                          errors: {},
                          submitting: false,
                        })
                      }
                      sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                    >
                      Add User Account
                    </Button>
                  </Box>

                  <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: '12px' }}>
                    <Table size="small">
                      <TableHead sx={{ backgroundColor: '#F8FAFC' }}>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Phone</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                          {user.role === 'admin' && <TableCell align="right" sx={{ fontWeight: 700 }}>Action</TableCell>}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {users.map((u) => (
                          <TableRow key={u.id}>
                            <TableCell sx={{ fontWeight: 600 }}>{u.fullName}</TableCell>
                            <TableCell>{u.email}</TableCell>
                            <TableCell>{u.phone || '—'}</TableCell>
                            <TableCell>
                              <Chip
                                size="small"
                                label={u.role}
                                sx={{
                                  textTransform: 'capitalize',
                                  fontWeight: 600,
                                  backgroundColor:
                                    u.role === 'admin' ? '#064E3B' : u.role === 'staff' ? '#E0F2FE' : '#F1F5F9',
                                  color: u.role === 'admin' ? '#FFFFFF' : u.role === 'staff' ? '#075985' : '#334155',
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Chip
                                size="small"
                                label={u.isActive ? 'Active' : 'Inactive'}
                                sx={{
                                  backgroundColor: u.isActive ? '#DCFCE7' : '#FEE2E2',
                                  color: u.isActive ? '#166534' : '#991B1B',
                                  fontWeight: 600,
                                }}
                              />
                            </TableCell>
                            {user.role === 'admin' && (
                              <TableCell align="right">
                                {u.id !== user.id ? (
                                  <Button
                                    size="small"
                                    color={u.isActive ? 'error' : 'primary'}
                                    onClick={() => handleToggleUser(u)}
                                    sx={{ textTransform: 'none' }}
                                  >
                                    {u.isActive ? 'Deactivate' : 'Reactivate'}
                                  </Button>
                                ) : (
                                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                                    Current user
                                  </Typography>
                                )}
                              </TableCell>
                            )}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </>
          )}
        </Box>
      </Paper>

      {/* Verify / Reject Payment Dialog */}
      <Dialog
        open={reviewDialog.open}
        onClose={() => !reviewDialog.submitting && setReviewDialog((p) => ({ ...p, open: false }))}
        maxWidth="sm"
        fullWidth
      >
        <Box component="form" onSubmit={handleReviewSubmit}>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {reviewDialog.decision === 'approved' ? 'Verify Payment & Approve Enrollment' : 'Reject Payment / Revoke Enrollment'}
          </DialogTitle>
          <DialogContent dividers>
            {reviewDialog.enrollment && (
              <Box sx={{ mb: 2, p: 2, borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {reviewDialog.enrollment.studentName} ({reviewDialog.enrollment.studentEmail})
                </Typography>
                <Typography variant="body2" sx={{ color: '#475569', mt: 0.5 }}>
                  Course: <strong>{reviewDialog.enrollment.courseCode} — {reviewDialog.enrollment.courseTitle}</strong>
                </Typography>
                <Typography variant="caption" sx={{ color: '#334155', display: 'block', mt: 0.75 }}>
                  Submitted Payment: <strong>{formatNaira(reviewDialog.enrollment.paymentAmount)}</strong> via{' '}
                  {reviewDialog.enrollment.paymentMethod || 'N/A'} • Ref:{' '}
                  <code>{reviewDialog.enrollment.paymentReference || 'None provided'}</code>
                </Typography>
              </Box>
            )}
            {reviewDialog.error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {reviewDialog.error}
              </Alert>
            )}
            <TextField
              fullWidth
              multiline
              minRows={3}
              required={reviewDialog.decision === 'rejected'}
              label={reviewDialog.decision === 'approved' ? 'Verification Note (Optional)' : 'Reason for Rejection (Required)'}
              placeholder={
                reviewDialog.decision === 'approved'
                  ? 'e.g. Payment confirmed in TechnoXian account.'
                  : 'e.g. Transaction reference could not be matched — please double-check and resubmit.'
              }
              value={reviewDialog.remarks}
              onChange={(e) => setReviewDialog((p) => ({ ...p, remarks: e.target.value }))}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setReviewDialog((p) => ({ ...p, open: false }))} sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color={reviewDialog.decision === 'approved' ? 'primary' : 'error'}
              disabled={reviewDialog.submitting}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              {reviewDialog.submitting
                ? 'Saving...'
                : reviewDialog.decision === 'approved'
                ? 'Confirm Approval'
                : 'Confirm Rejection'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Course Create / Edit Dialog */}
      <Dialog
        open={courseDialog.open}
        onClose={() => !courseDialog.submitting && setCourseDialog((p) => ({ ...p, open: false }))}
        maxWidth="md"
        fullWidth
      >
        <Box component="form" noValidate onSubmit={handleSaveCourse}>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {courseDialog.form.id ? 'Edit Course' : 'Create New Course'}
          </DialogTitle>
          <DialogContent dividers>
            {courseDialog.errors.general && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {courseDialog.errors.general}
              </Alert>
            )}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField
                  required
                  fullWidth
                  label="Course Code"
                  placeholder="TX-ROB-101"
                  value={courseDialog.form.code}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, code: e.target.value } }))
                  }
                  error={Boolean(courseDialog.errors.code)}
                  helperText={courseDialog.errors.code}
                />
              </Grid>
              <Grid item xs={12} sm={8}>
                <TextField
                  required
                  fullWidth
                  label="Course Title"
                  placeholder="Introduction to Robotics & Arduino"
                  value={courseDialog.form.title}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, title: e.target.value } }))
                  }
                  error={Boolean(courseDialog.errors.title)}
                  helperText={courseDialog.errors.title}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  select
                  fullWidth
                  label="Category"
                  value={courseDialog.form.category}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, category: e.target.value } }))
                  }
                >
                  {COURSE_CATEGORIES.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  select
                  fullWidth
                  label="Learning Model"
                  value={courseDialog.form.learningModel}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, learningModel: e.target.value } }))
                  }
                >
                  <MenuItem value="Virtual">Virtual</MenuItem>
                  <MenuItem value="Hybrid">Hybrid</MenuItem>
                  <MenuItem value="In-Person">In-Person</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  select
                  fullWidth
                  label="Status"
                  value={courseDialog.form.status}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, status: e.target.value } }))
                  }
                >
                  <MenuItem value="published">Published (Visible to Students)</MenuItem>
                  <MenuItem value="draft">Draft (Hidden)</MenuItem>
                  <MenuItem value="archived">Archived</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  required
                  fullWidth
                  type="number"
                  label="Course Fee (₦)"
                  inputProps={{ min: 0, step: '0.01' }}
                  value={courseDialog.form.feeNgn}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, feeNgn: e.target.value } }))
                  }
                  error={Boolean(courseDialog.errors.feeNgn)}
                  helperText={courseDialog.errors.feeNgn}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Duration"
                  placeholder="8 Weeks"
                  value={courseDialog.form.duration}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, duration: e.target.value } }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="number"
                  label="Seat Capacity"
                  inputProps={{ min: 1 }}
                  value={courseDialog.form.capacity}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, capacity: e.target.value } }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Schedule (Optional)"
                  placeholder="Saturdays, 10:00 AM – 12:00 PM WAT"
                  value={courseDialog.form.schedule}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, schedule: e.target.value } }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Instructor Name"
                  value={courseDialog.form.instructorName}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, instructorName: e.target.value } }))
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  multiline
                  minRows={3}
                  label="Course Description"
                  value={courseDialog.form.description}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, description: e.target.value } }))
                  }
                  error={Boolean(courseDialog.errors.description)}
                  helperText={courseDialog.errors.description}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  minRows={2}
                  label="Payment Instructions for Students"
                  placeholder="Bank Name, Account Name, Account Number, and what students should include as their transfer narration."
                  value={courseDialog.form.paymentInstructions}
                  onChange={(e) =>
                    setCourseDialog((p) => ({ ...p, form: { ...p.form, paymentInstructions: e.target.value } }))
                  }
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setCourseDialog((p) => ({ ...p, open: false }))} sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={courseDialog.submitting} sx={{ textTransform: 'none', fontWeight: 600 }}>
              {courseDialog.submitting ? 'Saving...' : 'Save Course'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Add Staff / Admin Dialog */}
      <Dialog
        open={staffDialog.open}
        onClose={() => !staffDialog.submitting && setStaffDialog((p) => ({ ...p, open: false }))}
        maxWidth="xs"
        fullWidth
      >
        <Box component="form" noValidate onSubmit={handleCreateStaff}>
          <DialogTitle sx={{ fontWeight: 700 }}>Add Student / Staff Account</DialogTitle>
          <DialogContent dividers>
            {staffDialog.errors.general && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {staffDialog.errors.general}
              </Alert>
            )}
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Full Name"
                  value={staffDialog.form.fullName}
                  onChange={(e) =>
                    setStaffDialog((p) => ({ ...p, form: { ...p.form, fullName: e.target.value } }))
                  }
                  error={Boolean(staffDialog.errors.fullName)}
                  helperText={staffDialog.errors.fullName}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={staffDialog.form.email}
                  onChange={(e) =>
                    setStaffDialog((p) => ({ ...p, form: { ...p.form, email: e.target.value } }))
                  }
                  error={Boolean(staffDialog.errors.email)}
                  helperText={staffDialog.errors.email}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={staffDialog.form.phone}
                  onChange={(e) =>
                    setStaffDialog((p) => ({ ...p, form: { ...p.form, phone: e.target.value } }))
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  select
                  fullWidth
                  label="Role"
                  value={staffDialog.form.role}
                  onChange={(e) =>
                    setStaffDialog((p) => ({ ...p, form: { ...p.form, role: e.target.value } }))
                  }
                >
                  <MenuItem value="student">Student (Apply, Pay &amp; Access Approved Courses)</MenuItem>
                  <MenuItem value="staff">Staff (Manage Courses &amp; Verify Payments)</MenuItem>
                  {user.role === 'admin' && (
                    <MenuItem value="admin">Administrator (Full Access + User Management)</MenuItem>
                  )}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Temporary Password"
                  type="password"
                  value={staffDialog.form.password}
                  onChange={(e) =>
                    setStaffDialog((p) => ({ ...p, form: { ...p.form, password: e.target.value } }))
                  }
                  error={Boolean(staffDialog.errors.password)}
                  helperText={staffDialog.errors.password || 'At least 8 characters'}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setStaffDialog((p) => ({ ...p, open: false }))} sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={staffDialog.submitting} sx={{ textTransform: 'none', fontWeight: 600 }}>
              {staffDialog.submitting ? 'Creating...' : 'Create Account'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </PortalShell>
  );
}
