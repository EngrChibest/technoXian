import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Grid,
  LinearProgress,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';
import PortalShell from '../components/portal/PortalShell';
import EnrollmentStatusChip from '../components/portal/EnrollmentStatusChip';
import { useAuth } from '../context/AuthContext';
import { formatDateTime, formatNaira, portalApi } from '../utils/portalApi';

const PAYMENT_METHODS = [
  'Bank Transfer',
  'Online Transfer / USSD',
  'Card / POS Payment',
  'Cash / Office Deposit',
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [tab, setTab] = useState('my_courses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  // Catalog filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Apply / Payment modal state
  const [payDialog, setPayDialog] = useState({
    open: false,
    mode: 'apply', // 'apply' | 'submit_payment'
    course: null,
    enrollment: null,
  });
  const [payNowMode, setPayNowMode] = useState('now'); // 'now' | 'later'
  const [payForm, setPayForm] = useState({
    paymentMethod: 'Bank Transfer',
    paymentAmount: '',
    paymentReference: '',
    paymentNote: '',
  });
  const [payErrors, setPayErrors] = useState({});
  const [paySubmitting, setPaySubmitting] = useState(false);

  // Classroom view state (approved course only)
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [classroomLoading, setClassroomLoading] = useState(false);
  const [classroom, setClassroom] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);

  useEffect(() => {
    document.title = 'Student Dashboard | TechnoXian Nigeria';
  }, []);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login', { replace: true });
      } else if (user.role === 'admin' || user.role === 'staff') {
        navigate('/dashboard/staff', { replace: true });
      }
    }
  }, [authLoading, user, navigate]);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError('');
    const res = await portalApi.getStudentOverview();
    setLoading(false);
    if (res.ok) {
      setCourses(res.courses || []);
      setEnrollments(res.enrollments || []);
    } else {
      setError(res.message || 'Failed to load student dashboard.');
    }
  }, []);

  useEffect(() => {
    if (!authLoading && user && user.role === 'student') {
      loadOverview();
    }
  }, [authLoading, user, loadOverview]);

  const enrollmentByCourseId = useMemo(() => {
    const map = {};
    enrollments.forEach((e) => {
      map[e.courseId] = e;
    });
    return map;
  }, [enrollments]);

  const approvedEnrollments = useMemo(
    () => enrollments.filter((e) => e.status === 'approved'),
    [enrollments]
  );

  const pendingEnrollments = useMemo(
    () => enrollments.filter((e) => e.status === 'pending_payment' || e.status === 'payment_submitted'),
    [enrollments]
  );

  const totalCompletedLessons = useMemo(
    () => approvedEnrollments.reduce((sum, e) => sum + (e.completedLessons || 0), 0),
    [approvedEnrollments]
  );

  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.category).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((c) => {
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    });
  }, [courses, searchQuery, categoryFilter]);

  const openApplyDialog = (course) => {
    setPayErrors({});
    setPayNowMode('now');
    setPayForm({
      paymentMethod: 'Bank Transfer',
      paymentAmount: String(course.feeNgn ?? 0),
      paymentReference: '',
      paymentNote: '',
    });
    setPayDialog({ open: true, mode: 'apply', course, enrollment: null });
  };

  const openPaymentDialog = (enrollment) => {
    setPayErrors({});
    setPayNowMode('now');
    setPayForm({
      paymentMethod: enrollment.paymentMethod || 'Bank Transfer',
      paymentAmount: String(enrollment.paymentAmount ?? enrollment.courseFeeNgn ?? 0),
      paymentReference: enrollment.paymentReference || '',
      paymentNote: enrollment.paymentNote || '',
    });
    setPayDialog({
      open: true,
      mode: 'submit_payment',
      course: {
        id: enrollment.courseId,
        code: enrollment.courseCode,
        title: enrollment.courseTitle,
        feeNgn: enrollment.courseFeeNgn,
        paymentInstructions: enrollment.paymentInstructions,
      },
      enrollment,
    });
  };

  const closePayDialog = () => {
    if (paySubmitting) return;
    setPayDialog({ open: false, mode: 'apply', course: null, enrollment: null });
  };

  const handlePayDialogSubmit = async (e) => {
    e.preventDefault();
    setPayErrors({});
    setError('');
    setFeedback('');

    const submittingPayment = payDialog.mode === 'submit_payment' || payNowMode === 'now';
    if (submittingPayment) {
      const nextErrors = {};
      if (!payForm.paymentMethod) nextErrors.paymentMethod = 'Select a payment method.';
      if (!payForm.paymentReference.trim()) {
        nextErrors.paymentReference = 'Enter your payment reference or receipt ID.';
      }
      if (payForm.paymentAmount === '' || Number.isNaN(Number(payForm.paymentAmount)) || Number(payForm.paymentAmount) < 0) {
        nextErrors.paymentAmount = 'Enter a valid amount.';
      }
      if (Object.keys(nextErrors).length > 0) {
        setPayErrors(nextErrors);
        return;
      }
    }

    setPaySubmitting(true);
    let res;
    if (payDialog.mode === 'apply') {
      res = await portalApi.applyCourse({
        courseId: payDialog.course.id,
        ...(submittingPayment
          ? {
              paymentMethod: payForm.paymentMethod,
              paymentAmount: Number(payForm.paymentAmount),
              paymentReference: payForm.paymentReference.trim(),
              paymentNote: payForm.paymentNote.trim(),
            }
          : {}),
      });
    } else {
      res = await portalApi.submitPayment({
        enrollmentId: payDialog.enrollment.id,
        paymentMethod: payForm.paymentMethod,
        paymentAmount: Number(payForm.paymentAmount),
        paymentReference: payForm.paymentReference.trim(),
        paymentNote: payForm.paymentNote.trim(),
      });
    }
    setPaySubmitting(false);

    if (res.ok) {
      setFeedback(res.message);
      setPayDialog({ open: false, mode: 'apply', course: null, enrollment: null });
      setTab('applications');
      await loadOverview();
    } else {
      setPayErrors(res.errors || { general: res.message });
    }
  };

  const handleWithdraw = async (enrollmentId) => {
    setError('');
    setFeedback('');
    const res = await portalApi.withdrawApplication(enrollmentId);
    if (res.ok) {
      setFeedback(res.message);
      await loadOverview();
    } else {
      setError(res.message || 'Unable to withdraw application.');
    }
  };

  const openClassroom = async (courseId) => {
    setActiveCourseId(courseId);
    setClassroomLoading(true);
    setError('');
    const res = await portalApi.getCourseDetail(courseId);
    setClassroomLoading(false);
    if (res.ok) {
      setClassroom(res);
      setSelectedLessonId(res.lessons && res.lessons.length > 0 ? res.lessons[0].id : null);
    } else {
      setError(res.message || 'Unable to load course content.');
      setActiveCourseId(null);
    }
  };

  const handleToggleLesson = async (lessonId) => {
    const res = await portalApi.toggleLessonProgress(lessonId);
    if (res.ok && classroom) {
      const prevIds = classroom.completedLessonIds || [];
      const nextIds = res.completed
        ? Array.from(new Set([...prevIds, lessonId]))
        : prevIds.filter((id) => id !== lessonId);
      setClassroom({ ...classroom, completedLessonIds: nextIds });
      loadOverview();
    }
  };

  if (authLoading || !user) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // ---------- Approved Course Classroom View ----------
  if (activeCourseId !== null) {
    const lessons = classroom?.lessons || [];
    const announcements = classroom?.announcements || [];
    const completedIds = classroom?.completedLessonIds || [];
    const selectedLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0] || null;
    const progressPct = lessons.length > 0 ? Math.round((completedIds.length / lessons.length) * 100) : 0;

    return (
      <PortalShell
        title={classroom?.course?.title || 'Course Classroom'}
        subtitle={
          classroom?.course
            ? `${classroom.course.code} • ${classroom.course.learningModel} • Instructor: ${classroom.course.instructorName || 'TechnoXian Staff'}`
            : 'Loading course materials...'
        }
      >
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => {
            setActiveCourseId(null);
            setClassroom(null);
          }}
          sx={{ mb: 2.5, textTransform: 'none', fontWeight: 600 }}
        >
          Back to My Courses
        </Button>

        {classroomLoading ? (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <CircularProgress />
          </Box>
        ) : classroom?.accessLocked ? (
          <Alert severity="warning" sx={{ borderRadius: '12px' }}>
            Course lessons and announcements unlock once an administrator verifies your payment and approves your enrollment.
          </Alert>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F172A' }}>
                    Course Progress ({completedIds.length} of {lessons.length} lessons completed)
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#00A859' }}>
                    {progressPct}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={progressPct}
                  sx={{ height: 8, borderRadius: 4, backgroundColor: '#E2E8F0' }}
                />
              </Paper>
            </Grid>

            {/* Lessons syllabus sidebar */}
            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 2.5, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A', mb: 1.5 }}>
                  Course Modules ({lessons.length})
                </Typography>
                {lessons.length === 0 ? (
                  <Typography variant="body2" sx={{ color: '#64748B' }}>
                    Your instructor has not published lessons for this course yet. Check back soon!
                  </Typography>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {lessons.map((lesson) => {
                      const done = completedIds.includes(lesson.id);
                      const isSelected = selectedLesson && selectedLesson.id === lesson.id;
                      return (
                        <Box
                          key={lesson.id}
                          onClick={() => setSelectedLessonId(lesson.id)}
                          sx={{
                            p: 1.5,
                            borderRadius: '10px',
                            cursor: 'pointer',
                            border: '1px solid',
                            borderColor: isSelected ? '#00A859' : '#E2E8F0',
                            backgroundColor: isSelected ? '#ECFDF5' : '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                          }}
                        >
                          <Checkbox
                            size="small"
                            checked={done}
                            onClick={(ev) => ev.stopPropagation()}
                            onChange={() => handleToggleLesson(lesson.id)}
                          />
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="caption" sx={{ color: '#64748B', display: 'block', fontWeight: 600 }}>
                              Module {lesson.moduleOrder}
                              {lesson.durationMinutes ? ` • ${lesson.durationMinutes} min` : ''}
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#0F172A' }}>
                              {lesson.title}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                )}
              </Paper>

              <Paper elevation={0} sx={{ p: 2.5, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <CampaignOutlinedIcon sx={{ color: '#00A859' }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A' }}>
                    Announcements
                  </Typography>
                </Box>
                {announcements.length === 0 ? (
                  <Typography variant="body2" sx={{ color: '#64748B' }}>
                    No announcements posted yet.
                  </Typography>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
                    {announcements.map((a) => (
                      <Box key={a.id} sx={{ pb: 1.5, borderBottom: '1px solid #F1F5F9' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F172A' }}>
                          {a.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 0.75 }}>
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

            {/* Selected lesson content */}
            <Grid item xs={12} md={8}>
              <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
                {selectedLesson ? (
                  <>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                      <Box>
                        <Chip
                          size="small"
                          label={`Module ${selectedLesson.moduleOrder}`}
                          sx={{ mb: 1, backgroundColor: '#ECFDF5', color: '#047857', fontWeight: 600 }}
                        />
                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#0F172A' }}>
                          {selectedLesson.title}
                        </Typography>
                      </Box>
                      <Button
                        variant={completedIds.includes(selectedLesson.id) ? 'contained' : 'outlined'}
                        startIcon={<CheckCircleOutlineIcon />}
                        onClick={() => handleToggleLesson(selectedLesson.id)}
                        sx={{ textTransform: 'none', fontWeight: 600 }}
                      >
                        {completedIds.includes(selectedLesson.id) ? 'Completed' : 'Mark Complete'}
                      </Button>
                    </Box>

                    {selectedLesson.summary && (
                      <Typography variant="body2" sx={{ color: '#475569', mb: 2.5, fontStyle: 'italic' }}>
                        {selectedLesson.summary}
                      </Typography>
                    )}

                    <Divider sx={{ mb: 2.5 }} />

                    <Typography variant="body1" sx={{ color: '#1E293B', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                      {selectedLesson.content}
                    </Typography>

                    {selectedLesson.resourceUrl && (
                      <Box sx={{ mt: 3.5, pt: 2.5, borderTop: '1px solid #E2E8F0' }}>
                        <Button
                          variant="outlined"
                          component="a"
                          href={selectedLesson.resourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          endIcon={<OpenInNewIcon />}
                          sx={{ textTransform: 'none', fontWeight: 600 }}
                        >
                          Open Lesson Resource / Material
                        </Button>
                      </Box>
                    )}
                  </>
                ) : (
                  <Box sx={{ py: 5, textAlign: 'center' }}>
                    <MenuBookOutlinedIcon sx={{ fontSize: 44, color: '#94A3B8', mb: 1 }} />
                    <Typography variant="body1" sx={{ color: '#475569' }}>
                      Select a module on the left once your instructor adds course lessons.
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>
          </Grid>
        )}
      </PortalShell>
    );
  }

  // ---------- Main Student Dashboard View ----------
  return (
    <PortalShell
      title="Student Learning Dashboard"
      subtitle="Apply and submit payment for courses. Course content unlocks once an administrator verifies your payment."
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

      {/* KPI summary */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        {[
          { label: 'Approved Courses', value: approvedEnrollments.length, accent: '#00A859' },
          { label: 'Pending / Under Review', value: pendingEnrollments.length, accent: '#D97706' },
          { label: 'Lessons Completed', value: totalCompletedLessons, accent: '#0284C7' },
          { label: 'Courses Open to Apply', value: courses.length, accent: '#0F172A' },
        ].map((stat) => (
          <Grid item xs={6} md={3} key={stat.label}>
            <Paper elevation={0} sx={{ p: 2.5, borderRadius: '14px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>
                {stat.label}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: stat.accent, mt: 0.5 }}>
                {stat.value}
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
          <Tab value="my_courses" label={`My Courses (${approvedEnrollments.length})`} />
          <Tab value="applications" label={`Applications & Payments (${enrollments.length})`} />
          <Tab value="catalog" label={`Course Catalog (${courses.length})`} />
        </Tabs>

        <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          {loading ? (
            <Box sx={{ py: 6, textAlign: 'center' }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              {/* TAB 1: Approved Courses */}
              {tab === 'my_courses' && (
                approvedEnrollments.length === 0 ? (
                  <Box sx={{ py: 5, textAlign: 'center', maxWidth: 520, mx: 'auto' }}>
                    <MenuBookOutlinedIcon sx={{ fontSize: 48, color: '#94A3B8', mb: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 1 }}>
                      No approved courses yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', mb: 3 }}>
                      Browse the Course Catalog to apply and submit your payment reference. Once an administrator verifies your payment, your course will appear here.
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => setTab('catalog')}
                      sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px', px: 3 }}
                    >
                      Browse Course Catalog
                    </Button>
                  </Box>
                ) : (
                  <Grid container spacing={2.5}>
                    {approvedEnrollments.map((enrollment) => {
                      const pct =
                        enrollment.lessonCount > 0
                          ? Math.round((enrollment.completedLessons / enrollment.lessonCount) * 100)
                          : 0;
                      return (
                        <Grid item xs={12} md={6} key={enrollment.id}>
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
                                <Chip size="small" label={enrollment.courseCode} sx={{ fontWeight: 700 }} />
                                <EnrollmentStatusChip status={enrollment.status} />
                              </Box>
                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.5 }}>
                                {enrollment.courseTitle}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 2 }}>
                                {enrollment.courseCategory} • {enrollment.courseModel}
                                {enrollment.courseSchedule ? ` • ${enrollment.courseSchedule}` : ''}
                              </Typography>

                              <Box sx={{ mb: 2.5 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                  <Typography variant="caption" sx={{ color: '#475569', fontWeight: 600 }}>
                                    Progress: {enrollment.completedLessons} / {enrollment.lessonCount} lessons
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: '#00A859', fontWeight: 700 }}>
                                    {pct}%
                                  </Typography>
                                </Box>
                                <LinearProgress
                                  variant="determinate"
                                  value={pct}
                                  sx={{ height: 7, borderRadius: 4, backgroundColor: '#E2E8F0' }}
                                />
                              </Box>
                            </Box>

                            <Button
                              variant="contained"
                              fullWidth
                              onClick={() => openClassroom(enrollment.courseId)}
                              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                            >
                              Open Course Classroom
                            </Button>
                          </Paper>
                        </Grid>
                      );
                    })}
                  </Grid>
                )
              )}

              {/* TAB 2: Applications & Payments */}
              {tab === 'applications' && (
                enrollments.length === 0 ? (
                  <Box sx={{ py: 5, textAlign: 'center', maxWidth: 480, mx: 'auto' }}>
                    <ReceiptLongOutlinedIcon sx={{ fontSize: 48, color: '#94A3B8', mb: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 1 }}>
                      No course applications yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', mb: 2.5 }}>
                      Select a course from the catalog to apply and submit your payment proof for admin verification.
                    </Typography>
                    <Button variant="contained" onClick={() => setTab('catalog')} sx={{ textTransform: 'none', fontWeight: 600 }}>
                      Explore Courses
                    </Button>
                  </Box>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {enrollments.map((enrollment) => (
                      <Paper
                        key={enrollment.id}
                        elevation={0}
                        sx={{ p: 2.5, borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1.5 }}>
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.5 }}>
                              <Chip size="small" label={enrollment.courseCode} sx={{ fontWeight: 700 }} />
                              <EnrollmentStatusChip status={enrollment.status} />
                            </Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0F172A' }}>
                              {enrollment.courseTitle}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#64748B' }}>
                              Course Fee: <strong>{formatNaira(enrollment.courseFeeNgn)}</strong> • Applied {formatDateTime(enrollment.appliedAt)}
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {enrollment.status === 'approved' && (
                              <Button
                                size="small"
                                variant="contained"
                                onClick={() => openClassroom(enrollment.courseId)}
                                sx={{ textTransform: 'none', fontWeight: 600 }}
                              >
                                Open Course
                              </Button>
                            )}
                            {(enrollment.status === 'pending_payment' || enrollment.status === 'rejected') && (
                              <>
                                <Button
                                  size="small"
                                  variant="contained"
                                  onClick={() => openPaymentDialog(enrollment)}
                                  sx={{ textTransform: 'none', fontWeight: 600 }}
                                >
                                  {enrollment.status === 'rejected' ? 'Resubmit Payment' : 'Submit Payment Details'}
                                </Button>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  color="error"
                                  onClick={() => handleWithdraw(enrollment.id)}
                                  sx={{ textTransform: 'none' }}
                                >
                                  Withdraw
                                </Button>
                              </>
                            )}
                          </Box>
                        </Box>

                        {enrollment.paymentReference && (
                          <Box sx={{ mt: 1.5, pt: 1.5, borderTop: '1px dashed #CBD5E1' }}>
                            <Typography variant="caption" sx={{ color: '#334155', display: 'block' }}>
                              <strong>Submitted Payment:</strong> {formatNaira(enrollment.paymentAmount)} via {enrollment.paymentMethod} • Ref: <code>{enrollment.paymentReference}</code>
                              {enrollment.paymentSubmittedAt ? ` (${formatDateTime(enrollment.paymentSubmittedAt)})` : ''}
                            </Typography>
                            {enrollment.paymentNote && (
                              <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mt: 0.25 }}>
                                Note: {enrollment.paymentNote}
                              </Typography>
                            )}
                          </Box>
                        )}

                        {enrollment.status === 'payment_submitted' && (
                          <Alert severity="info" sx={{ mt: 1.5, py: 0.25, borderRadius: '8px' }}>
                            Payment reference received. An administrator is reviewing your payment; course lessons unlock immediately upon approval.
                          </Alert>
                        )}

                        {enrollment.status === 'rejected' && enrollment.adminRemarks && (
                          <Alert severity="error" sx={{ mt: 1.5, py: 0.25, borderRadius: '8px' }}>
                            <strong>Admin note:</strong> {enrollment.adminRemarks}
                          </Alert>
                        )}

                        {enrollment.status === 'approved' && enrollment.adminRemarks && (
                          <Alert severity="success" sx={{ mt: 1.5, py: 0.25, borderRadius: '8px' }}>
                            <strong>Verified by {enrollment.verifiedByName || 'Admin'}:</strong> {enrollment.adminRemarks}
                          </Alert>
                        )}
                      </Paper>
                    ))}
                  </Box>
                )
              )}

              {/* TAB 3: Course Catalog */}
              {tab === 'catalog' && (
                <>
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12} sm={8}>
                      <TextField
                        fullWidth
                        size="small"
                        placeholder="Search courses by title, code, or topic..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                          startAdornment: <SearchIcon sx={{ color: '#94A3B8', mr: 1 }} fontSize="small" />,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        select
                        fullWidth
                        size="small"
                        label="Category"
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                      >
                        {categories.map((cat) => (
                          <MenuItem key={cat} value={cat}>
                            {cat === 'all' ? 'All Categories' : cat}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>

                  {filteredCourses.length === 0 ? (
                    <Box sx={{ py: 5, textAlign: 'center' }}>
                      <Typography variant="body1" sx={{ color: '#64748B' }}>
                        {courses.length === 0
                          ? 'No courses have been published yet. Staff will publish upcoming courses here soon.'
                          : 'No courses match your search filter.'}
                      </Typography>
                    </Box>
                  ) : (
                    <Grid container spacing={2.5}>
                      {filteredCourses.map((course) => {
                        const existing = enrollmentByCourseId[course.id];
                        const isFull = course.approvedCount >= course.capacity && (!existing || existing.status !== 'approved');
                        return (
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
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1.25 }}>
                                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                    <Chip size="small" label={course.code} sx={{ fontWeight: 700 }} />
                                    <Chip size="small" label={course.category} variant="outlined" />
                                    <Chip size="small" label={course.learningModel} variant="outlined" />
                                  </Box>
                                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#00A859', whiteSpace: 'nowrap' }}>
                                    {formatNaira(course.feeNgn)}
                                  </Typography>
                                </Box>

                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 1 }}>
                                  {course.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#475569', mb: 2, lineHeight: 1.6 }}>
                                  {course.description}
                                </Typography>

                                <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mb: 2 }}>
                                  Duration: <strong>{course.duration}</strong> • Lessons: <strong>{course.lessonCount}</strong> • Seats: <strong>{course.approvedCount}/{course.capacity}</strong>
                                  {course.schedule ? ` • ${course.schedule}` : ''}
                                </Typography>
                              </Box>

                              <Box>
                                {existing ? (
                                  existing.status === 'approved' ? (
                                    <Button
                                      variant="contained"
                                      fullWidth
                                      onClick={() => openClassroom(course.id)}
                                      sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                                    >
                                      Open Course Classroom
                                    </Button>
                                  ) : existing.status === 'payment_submitted' ? (
                                    <Button
                                      variant="outlined"
                                      fullWidth
                                      onClick={() => setTab('applications')}
                                      sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                                    >
                                      Payment Under Admin Review
                                    </Button>
                                  ) : (
                                    <Button
                                      variant="contained"
                                      fullWidth
                                      onClick={() => openPaymentDialog(existing)}
                                      sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                                    >
                                      {existing.status === 'rejected' ? 'Resubmit Payment Details' : 'Complete Payment Submission'}
                                    </Button>
                                  )
                                ) : (
                                  <Button
                                    variant="contained"
                                    fullWidth
                                    disabled={isFull}
                                    onClick={() => openApplyDialog(course)}
                                    sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '10px' }}
                                  >
                                    {isFull ? 'Course Full' : 'Apply & Pay for Course'}
                                  </Button>
                                )}
                              </Box>
                            </Paper>
                          </Grid>
                        );
                      })}
                    </Grid>
                  )}
                </>
              )}
            </>
          )}
        </Box>
      </Paper>

      {/* Apply & Payment Submission Dialog */}
      <Dialog open={payDialog.open} onClose={closePayDialog} maxWidth="sm" fullWidth>
        <Box component="form" noValidate onSubmit={handlePayDialogSubmit}>
          <DialogTitle sx={{ fontWeight: 700 }}>
            {payDialog.mode === 'apply' ? 'Apply & Pay for Course' : 'Submit Course Payment Details'}
          </DialogTitle>
          <DialogContent dividers>
            {payDialog.course && (
              <Box sx={{ mb: 2.5, p: 2, borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#065F46' }}>
                  {payDialog.course.code} — {payDialog.course.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#047857', fontWeight: 700, mt: 0.5 }}>
                  Course Fee: {formatNaira(payDialog.course.feeNgn)}
                </Typography>
                {payDialog.course.paymentInstructions ? (
                  <Typography variant="caption" sx={{ color: '#064E3B', display: 'block', mt: 1, whiteSpace: 'pre-line' }}>
                    <strong>Payment Instructions:</strong>
                    {'\n'}
                    {payDialog.course.paymentInstructions}
                  </Typography>
                ) : (
                  <Typography variant="caption" sx={{ color: '#064E3B', display: 'block', mt: 1 }}>
                    Make payment using the official TechnoXian Nigeria payment channel, then submit your transfer reference below for admin verification.
                  </Typography>
                )}
              </Box>
            )}

            {payErrors.general && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {payErrors.general}
              </Alert>
            )}

            {payDialog.mode === 'apply' && (
              <RadioGroup
                value={payNowMode}
                onChange={(e) => setPayNowMode(e.target.value)}
                sx={{ mb: 2 }}
              >
                <FormControlLabel
                  value="now"
                  control={<Radio />}
                  label="I have paid — submit payment reference for verification now"
                />
                <FormControlLabel
                  value="later"
                  control={<Radio />}
                  label="Apply now and submit payment details later"
                />
              </RadioGroup>
            )}

            {(payDialog.mode === 'submit_payment' || payNowMode === 'now') && (
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    select
                    required
                    fullWidth
                    label="Payment Method"
                    value={payForm.paymentMethod}
                    onChange={(e) => setPayForm((p) => ({ ...p, paymentMethod: e.target.value }))}
                    error={Boolean(payErrors.paymentMethod)}
                    helperText={payErrors.paymentMethod}
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <MenuItem key={m} value={m}>
                        {m}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    label="Amount Paid (₦)"
                    type="number"
                    inputProps={{ min: 0, step: '0.01' }}
                    value={payForm.paymentAmount}
                    onChange={(e) => setPayForm((p) => ({ ...p, paymentAmount: e.target.value }))}
                    error={Boolean(payErrors.paymentAmount)}
                    helperText={payErrors.paymentAmount}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Transaction Reference / Receipt ID"
                    placeholder="e.g. TXN-20261222-849201"
                    value={payForm.paymentReference}
                    onChange={(e) => setPayForm((p) => ({ ...p, paymentReference: e.target.value }))}
                    error={Boolean(payErrors.paymentReference)}
                    helperText={payErrors.paymentReference || 'Enter the bank/transfer reference so an admin can verify your payment.'}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Payer Name / Payment Note (Optional)"
                    placeholder="Name on bank account, transfer date, or receipt link"
                    value={payForm.paymentNote}
                    onChange={(e) => setPayForm((p) => ({ ...p, paymentNote: e.target.value }))}
                  />
                </Grid>
              </Grid>
            )}

            <Alert severity="info" sx={{ mt: 2, borderRadius: '8px' }}>
              Course access is unlocked only after a TechnoXian administrator verifies your payment and approves your enrollment.
            </Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={closePayDialog} disabled={paySubmitting} sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={paySubmitting}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              {paySubmitting
                ? 'Submitting...'
                : payDialog.mode === 'submit_payment' || payNowMode === 'now'
                ? 'Submit for Admin Verification'
                : 'Save Course Application'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </PortalShell>
  );
}
