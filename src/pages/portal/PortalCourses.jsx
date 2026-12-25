import React, { useState, useEffect, useCallback } from 'react';
import {
  BookOpen,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  Circle,
  ExternalLink,
  Clock,
  Users,
  X,
  Loader2,
  Lock,
  ArrowLeft,
  Save,
  Search,
  Sparkles,
} from 'lucide-react';
import { portalApi, formatNaira } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const emptyCourse = {
  id: 0,
  code: '',
  title: '',
  category: 'Robotics',
  description: '',
  learningModel: 'Virtual',
  duration: '8 Weeks',
  feeNgn: 0,
  paymentInstructions: '',
  schedule: '',
  capacity: 30,
  status: 'published',
  instructorName: '',
};

const emptyLesson = {
  id: 0,
  moduleOrder: 1,
  title: '',
  summary: '',
  content: '',
  resourceUrl: '',
  durationMinutes: 45,
};

const PortalCourses = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [search, setSearch] = useState('');

  // Course detail / classroom view
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [courseDetail, setCourseDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Modals
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [savingCourse, setSavingCourse] = useState(false);

  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [lessonForm, setLessonForm] = useState(emptyLesson);
  const [savingLesson, setSavingLesson] = useState(false);

  const [applyModalCourse, setApplyModalCourse] = useState(null);
  const [applyForm, setApplyForm] = useState({
    paymentMethod: 'Bank Transfer',
    paymentAmount: '',
    paymentReference: '',
    paymentNote: '',
  });
  const [submittingApply, setSubmittingApply] = useState(false);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    const res = isStaff
      ? await portalApi.getStaffOverview()
      : await portalApi.getStudentOverview();
    if (res.ok) {
      setCourses(res.courses || []);
      setEnrollments(res.enrollments || []);
    } else {
      showToast(res.message || 'Could not load courses.', 'error');
    }
    setLoading(false);
  }, [isStaff, showToast]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const openCourseDetail = async (courseId) => {
    setActiveCourseId(courseId);
    setLoadingDetail(true);
    const res = await portalApi.getCourseDetail(courseId);
    if (res.ok) {
      setCourseDetail(res);
    } else {
      showToast(res.message || 'Could not open course details.', 'error');
      setActiveCourseId(null);
    }
    setLoadingDetail(false);
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    setSavingCourse(true);
    const res = await portalApi.saveCourse(courseForm);
    setSavingCourse(false);
    if (!res.ok) {
      showToast(res.message || 'Failed to save course.', 'error');
      return;
    }
    showToast(res.message || 'Course saved.', 'success');
    setCourseModalOpen(false);
    loadOverview();
    if (activeCourseId && activeCourseId === courseForm.id) {
      openCourseDetail(activeCourseId);
    }
  };

  const handleDeleteCourse = async (course) => {
    if (!window.confirm(`Delete course "${course.title}" and all its lessons?`)) return;
    const res = await portalApi.deleteCourse(course.id);
    if (!res.ok) {
      showToast(res.message || 'Failed to delete course.', 'error');
      return;
    }
    showToast('Course deleted.', 'success');
    if (activeCourseId === course.id) {
      setActiveCourseId(null);
      setCourseDetail(null);
    }
    loadOverview();
  };

  const handleSaveLesson = async (e) => {
    e.preventDefault();
    if (!activeCourseId) return;
    setSavingLesson(true);
    const res = await portalApi.saveLesson({ ...lessonForm, courseId: activeCourseId });
    setSavingLesson(false);
    if (!res.ok) {
      showToast(res.message || 'Failed to save lesson.', 'error');
      return;
    }
    showToast(res.message || 'Lesson saved.', 'success');
    setLessonModalOpen(false);
    openCourseDetail(activeCourseId);
    loadOverview();
  };

  const handleDeleteLesson = async (lessonId) => {
    if (!window.confirm('Delete this lesson module?')) return;
    const res = await portalApi.deleteLesson(lessonId);
    if (!res.ok) {
      showToast(res.message || 'Failed to delete lesson.', 'error');
      return;
    }
    showToast('Lesson removed.', 'success');
    openCourseDetail(activeCourseId);
    loadOverview();
  };

  const handleToggleLessonComplete = async (lessonId) => {
    const res = await portalApi.toggleLessonProgress(lessonId);
    if (!res.ok) {
      showToast(res.message || 'Could not update lesson progress.', 'error');
      return;
    }
    setCourseDetail((prev) => {
      if (!prev) return prev;
      const setIds = new Set(prev.completedLessonIds || []);
      if (res.completed) setIds.add(lessonId);
      else setIds.delete(lessonId);
      return { ...prev, completedLessonIds: Array.from(setIds) };
    });
    showToast(res.completed ? 'Lesson marked complete!' : 'Lesson marked incomplete.', 'success');
  };

  const handleApplyCourse = async (e) => {
    e.preventDefault();
    if (!applyModalCourse) return;
    setSubmittingApply(true);
    const res = await portalApi.applyCourse({
      courseId: applyModalCourse.id,
      paymentMethod: applyForm.paymentReference.trim() ? applyForm.paymentMethod : '',
      paymentAmount: applyForm.paymentReference.trim()
        ? Number(applyForm.paymentAmount || applyModalCourse.feeNgn || 0)
        : undefined,
      paymentReference: applyForm.paymentReference.trim(),
      paymentNote: applyForm.paymentNote.trim(),
    });
    setSubmittingApply(false);
    if (!res.ok) {
      showToast(res.message || 'Could not submit application.', 'error');
      return;
    }
    showToast(res.message || 'Course application submitted!', 'success');
    setApplyModalCourse(null);
    loadOverview();
  };

  const enrollmentMap = new Map(enrollments.map((e) => [e.courseId, e]));

  const filteredCourses = courses.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      (c.category || '').toLowerCase().includes(q)
    );
  });

  // Course Classroom / Lesson Manager View
  if (activeCourseId) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => {
            setActiveCourseId(null);
            setCourseDetail(null);
          }}
          className="inline-flex items-center gap-2 text-xs font-black text-primary hover:underline"
        >
          <ArrowLeft size={16} /> Back to All Courses
        </button>

        {loadingDetail || !courseDetail ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-[2rem] border border-border/60">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading course classroom...</p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-[2rem] border border-border/60 p-6 md:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-primary-dark text-[10px] font-black uppercase tracking-wider">
                      {courseDetail.course.code}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-bg-soft border border-border text-text-muted text-[10px] font-black uppercase">
                      {courseDetail.course.learningModel} &bull; {courseDetail.course.duration}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-[10px] font-black">
                      {formatNaira(courseDetail.course.feeNgn)}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black text-secondary">{courseDetail.course.title}</h2>
                  <p className="text-sm text-text-muted mt-2 leading-relaxed max-w-3xl">
                    {courseDetail.course.description}
                  </p>
                  <p className="text-xs font-bold text-secondary mt-3">
                    Instructor:{' '}
                    <span className="text-primary-dark">
                      {courseDetail.course.instructorName || 'TechnoXian Faculty'}
                    </span>
                    {courseDetail.course.schedule && (
                      <> &bull; Schedule: {courseDetail.course.schedule}</>
                    )}
                  </p>
                </div>

                {isStaff && !isReadOnly && (
                  <button
                    type="button"
                    onClick={() => {
                      setLessonForm({
                        ...emptyLesson,
                        moduleOrder: (courseDetail.lessons?.length || 0) + 1,
                      });
                      setLessonModalOpen(true);
                    }}
                    className="tx-btn tx-btn-primary px-5 py-3 text-xs shrink-0"
                  >
                    <Plus size={16} /> Add Lesson Module
                  </button>
                )}
              </div>
            </div>

            {courseDetail.accessLocked ? (
              <div className="bg-white rounded-[2rem] border border-amber-200 p-10 text-center space-y-3">
                <div className="h-14 w-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                  <Lock size={26} />
                </div>
                <h3 className="text-lg font-black text-secondary">Course Materials Locked</h3>
                <p className="text-xs font-medium text-text-muted max-w-md mx-auto">
                  Lessons and study resources unlock automatically once you apply, submit payment details, and receive approval from TechnoXian staff.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-secondary">
                    Course Curriculum &amp; Lessons ({courseDetail.lessons?.length || 0})
                  </h3>
                  {!isStaff && (courseDetail.lessons?.length || 0) > 0 && (
                    <span className="text-xs font-black text-primary">
                      {(courseDetail.completedLessonIds || []).length} / {courseDetail.lessons.length}{' '}
                      Completed
                    </span>
                  )}
                </div>

                {(courseDetail.lessons || []).length === 0 ? (
                  <div className="bg-white rounded-[2rem] border border-border/60 p-12 text-center text-xs font-bold text-text-muted">
                    No lessons have been uploaded for this course yet.
                  </div>
                ) : (
                  courseDetail.lessons.map((lesson) => {
                    const completed = (courseDetail.completedLessonIds || []).includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span className="h-9 w-9 rounded-xl bg-primary text-white text-xs font-black flex items-center justify-center shrink-0">
                              M{lesson.moduleOrder}
                            </span>
                            <div>
                              <h4 className="text-base font-black text-secondary">{lesson.title}</h4>
                              {lesson.summary && (
                                <p className="text-xs font-semibold text-text-muted mt-0.5">
                                  {lesson.summary}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {lesson.durationMinutes && (
                              <span className="px-2.5 py-1 rounded-full bg-bg-soft text-[11px] font-bold text-text-muted flex items-center gap-1">
                                <Clock size={12} /> {lesson.durationMinutes} min
                              </span>
                            )}
                            {!isStaff && (
                              <button
                                type="button"
                                onClick={() => handleToggleLessonComplete(lesson.id)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                                  completed
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-bg-soft text-text-muted hover:text-primary border border-border'
                                }`}
                              >
                                {completed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                                {completed ? 'Completed' : 'Mark Complete'}
                              </button>
                            )}
                            {isStaff && !isReadOnly && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setLessonForm({
                                      id: lesson.id,
                                      moduleOrder: lesson.moduleOrder,
                                      title: lesson.title,
                                      summary: lesson.summary || '',
                                      content: lesson.content || '',
                                      resourceUrl: lesson.resourceUrl || '',
                                      durationMinutes: lesson.durationMinutes || 45,
                                    });
                                    setLessonModalOpen(true);
                                  }}
                                  className="p-2 rounded-xl bg-bg-soft hover:bg-emerald-50 text-secondary hover:text-primary"
                                >
                                  <Edit3 size={15} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteLesson(lesson.id)}
                                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                                >
                                  <Trash2 size={15} />
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-bg-soft/70 border border-border/40 text-xs text-secondary leading-relaxed whitespace-pre-wrap">
                          {lesson.content}
                        </div>

                        {lesson.resourceUrl && (
                          <a
                            href={lesson.resourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-black text-primary hover:underline"
                          >
                            <ExternalLink size={14} /> Open Study Resource / Video Link
                          </a>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </>
        )}

        {/* Lesson Modal */}
        {lessonModalOpen && (
          <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl border border-border overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <h3 className="text-lg font-black text-secondary">
                  {lessonForm.id ? 'Edit Lesson Module' : 'Add New Lesson Module'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLessonModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleSaveLesson} className="p-6 space-y-4 overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                      Module #
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={lessonForm.moduleOrder}
                      onChange={(e) =>
                        setLessonForm({ ...lessonForm, moduleOrder: Number(e.target.value) })
                      }
                      className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                      Lesson Title
                    </label>
                    <input
                      type="text"
                      required
                      value={lessonForm.title}
                      onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                      placeholder="e.g. Introduction to Arduino Sensors"
                      className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                      Short Summary
                    </label>
                    <input
                      type="text"
                      value={lessonForm.summary}
                      onChange={(e) => setLessonForm({ ...lessonForm, summary: e.target.value })}
                      placeholder="Brief overview of what students will learn"
                      className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                      Duration (Mins)
                    </label>
                    <input
                      type="number"
                      min="5"
                      value={lessonForm.durationMinutes}
                      onChange={(e) =>
                        setLessonForm({ ...lessonForm, durationMinutes: Number(e.target.value) })
                      }
                      className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Resource / Video URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={lessonForm.resourceUrl}
                    onChange={(e) => setLessonForm({ ...lessonForm, resourceUrl: e.target.value })}
                    placeholder="https://drive.google.com/... or YouTube link"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Lesson Notes &amp; Content
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={lessonForm.content}
                    onChange={(e) => setLessonForm({ ...lessonForm, content: e.target.value })}
                    placeholder="Write full lesson instructions, lab steps, and notes..."
                    className="w-full bg-bg-soft border border-border rounded-xl p-3.5 text-xs font-medium"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setLessonModalOpen(false)}
                    className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingLesson}
                    className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                  >
                    {savingLesson ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                    Save Lesson
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Courses Catalog / Management Grid
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses by title, code, or category..."
            className="w-full bg-bg-soft border border-border/70 rounded-2xl pl-11 pr-4 py-3 text-xs font-semibold outline-none focus:border-primary"
          />
        </div>
        {isStaff && !isReadOnly && (
          <button
            type="button"
            onClick={() => {
              setCourseForm({ ...emptyCourse, instructorName: user?.fullName || '' });
              setCourseModalOpen(true);
            }}
            className="tx-btn tx-btn-primary px-6 py-3 text-xs"
          >
            <Plus size={16} /> Create New Course
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3">
          <Loader2 size={30} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted">Loading courses...</p>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-border/60 p-14 text-center">
          <BookOpen size={36} className="text-emerald-300 mx-auto mb-3" />
          <h3 className="text-base font-black text-secondary">No Courses Found</h3>
          <p className="text-xs text-text-muted mt-1">
            {isStaff
              ? 'Click "Create New Course" above to publish your first Robotics or STEM course.'
              : 'No published courses match your search right now.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const myEnroll = enrollmentMap.get(course.id);
            return (
              <div
                key={course.id}
                className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-primary-dark text-[10px] font-black uppercase tracking-wider">
                      {course.code}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        course.status === 'published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {course.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-secondary leading-snug">{course.title}</h3>
                  <p className="text-xs text-text-muted mt-2 line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-2 gap-2 text-[11px] font-bold text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <Sparkles size={13} className="text-primary" /> {course.learningModel}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-primary" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={13} className="text-primary" /> {course.lessonCount} Lessons
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={13} className="text-primary" /> {course.approvedCount}/
                      {course.capacity} Enrolled
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-text-muted">Course Fee</span>
                    <span className="text-base font-black text-primary">
                      {formatNaira(course.feeNgn)}
                    </span>
                  </div>

                  {isStaff ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openCourseDetail(course.id)}
                        className="tx-btn tx-btn-primary flex-1 py-2.5 text-xs"
                      >
                        Manage Lessons
                      </button>
                      {!isReadOnly && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setCourseForm({ ...emptyCourse, ...course });
                              setCourseModalOpen(true);
                            }}
                            className="p-2.5 rounded-xl bg-bg-soft hover:bg-emerald-50 text-secondary hover:text-primary border border-border/60"
                            title="Edit Course"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCourse(course)}
                            className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                            title="Delete Course"
                          >
                            <Trash2 size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  ) : myEnroll?.status === 'approved' ? (
                    <button
                      type="button"
                      onClick={() => openCourseDetail(course.id)}
                      className="tx-btn tx-btn-primary w-full py-2.5 text-xs"
                    >
                      Open Classroom ({myEnroll.completedLessons}/{myEnroll.lessonCount})
                    </button>
                  ) : myEnroll ? (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center text-[11px] font-black text-amber-800">
                      Status: {myEnroll.status.replace('_', ' ').toUpperCase()}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setApplyModalCourse(course);
                        setApplyForm({
                          paymentMethod: 'Bank Transfer',
                          paymentAmount: String(course.feeNgn || 0),
                          paymentReference: '',
                          paymentNote: '',
                        });
                      }}
                      className="tx-btn tx-btn-primary w-full py-2.5 text-xs"
                    >
                      Enroll / Apply Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Course Modal */}
      {courseModalOpen && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl border border-border overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h3 className="text-lg font-black text-secondary">
                {courseForm.id ? 'Edit Course' : 'Create New Course'}
              </h3>
              <button
                type="button"
                onClick={() => setCourseModalOpen(false)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveCourse} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Course Code
                  </label>
                  <input
                    type="text"
                    required
                    value={courseForm.code}
                    onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                    placeholder="TX-ROB-101"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Course Title
                  </label>
                  <input
                    type="text"
                    required
                    value={courseForm.title}
                    onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                    placeholder="Robotics & Embedded Systems Bootcamp"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={courseForm.category}
                    onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Learning Model
                  </label>
                  <select
                    value={courseForm.learningModel}
                    onChange={(e) => setCourseForm({ ...courseForm, learningModel: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  >
                    <option value="Virtual">Virtual</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="In-Person">In-Person</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Status
                  </label>
                  <select
                    value={courseForm.status}
                    onChange={(e) => setCourseForm({ ...courseForm, status: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Fee (NGN ₦)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={courseForm.feeNgn}
                    onChange={(e) => setCourseForm({ ...courseForm, feeNgn: Number(e.target.value) })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={courseForm.duration}
                    onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Capacity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={courseForm.capacity}
                    onChange={(e) =>
                      setCourseForm({ ...courseForm, capacity: Number(e.target.value) })
                    }
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Instructor Name
                  </label>
                  <input
                    type="text"
                    value={courseForm.instructorName}
                    onChange={(e) => setCourseForm({ ...courseForm, instructorName: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Schedule Summary
                  </label>
                  <input
                    type="text"
                    value={courseForm.schedule}
                    onChange={(e) => setCourseForm({ ...courseForm, schedule: e.target.value })}
                    placeholder="e.g. Saturdays 10:00 AM - 1:00 PM"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                  className="w-full bg-bg-soft border border-border rounded-xl p-3.5 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Payment Instructions (Bank Details / Transfer Note)
                </label>
                <textarea
                  rows={2}
                  value={courseForm.paymentInstructions}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, paymentInstructions: e.target.value })
                  }
                  placeholder="Account Name, Bank Name, Account Number..."
                  className="w-full bg-bg-soft border border-border rounded-xl p-3.5 text-xs font-medium"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCourseModalOpen(false)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCourse}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {savingCourse ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Apply Modal */}
      {applyModalCourse && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase text-primary">
                  {applyModalCourse.code}
                </p>
                <h3 className="text-lg font-black text-secondary">{applyModalCourse.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyModalCourse(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleApplyCourse} className="p-6 space-y-4">
              {applyModalCourse.paymentInstructions && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                  <p className="font-black uppercase text-[10px] text-primary-dark mb-1">
                    Payment Instructions ({formatNaira(applyModalCourse.feeNgn)})
                  </p>
                  <p className="whitespace-pre-wrap leading-relaxed">
                    {applyModalCourse.paymentInstructions}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Payment Method
                  </label>
                  <select
                    value={applyForm.paymentMethod}
                    onChange={(e) => setApplyForm({ ...applyForm, paymentMethod: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="POS / Card">POS / Card</option>
                    <option value="Online Transfer">Online Transfer</option>
                    <option value="Cash at Center">Cash at Center</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Amount Paid (₦)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={applyForm.paymentAmount}
                    onChange={(e) => setApplyForm({ ...applyForm, paymentAmount: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Transaction Reference / Receipt ID (Leave blank to pay later)
                </label>
                <input
                  type="text"
                  value={applyForm.paymentReference}
                  onChange={(e) => setApplyForm({ ...applyForm, paymentReference: e.target.value })}
                  placeholder="e.g. NIP-2026-9981234"
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Sender Name / Note (Optional)
                </label>
                <input
                  type="text"
                  value={applyForm.paymentNote}
                  onChange={(e) => setApplyForm({ ...applyForm, paymentNote: e.target.value })}
                  placeholder="Account holder name or extra transfer note"
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyModalCourse(null)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingApply}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {submittingApply && <Loader2 size={14} className="animate-spin" />}
                  Confirm Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalCourses;
