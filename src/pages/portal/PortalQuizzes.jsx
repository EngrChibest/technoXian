import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ClipboardCheck,
  Plus,
  Trash2,
  Edit3,
  Clock,
  Play,
  CheckCircle2,
  X,
  Loader2,
  Save,
  Users,
  Send,
} from 'lucide-react';
import { portalApi, formatDateTime } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const defaultQuestion = () => ({
  id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
  question: '',
  options: ['', '', '', ''],
  correctIndex: 0,
  points: 1,
});

const PortalQuizzes = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [quizzes, setQuizzes] = useState([]);
  const [courses, setCourses] = useState([]);

  // Staff Quiz Builder Modal
  const [builderOpen, setBuilderOpen] = useState(false);
  const [quizForm, setQuizForm] = useState({
    id: 0,
    courseId: 0,
    title: '',
    description: '',
    durationMinutes: 20,
    passMark: 50,
    status: 'published',
    allowRetake: false,
    questions: [defaultQuestion()],
  });
  const [savingQuiz, setSavingQuiz] = useState(false);

  // Staff Attempts Modal
  const [attemptsModalQuiz, setAttemptsModalQuiz] = useState(null);
  const [attemptsList, setAttemptsList] = useState([]);
  const [loadingAttempts, setLoadingAttempts] = useState(false);

  // Student Live CBT Player
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [attemptId, setAttemptId] = useState(null);
  const [answers, setAnswers] = useState({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [submittingExam, setSubmittingExam] = useState(false);
  const autoSubmittedRef = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [qRes, ovRes] = await Promise.all([
      portalApi.getQuizzes(),
      isStaff ? portalApi.getStaffOverview() : Promise.resolve({ ok: false }),
    ]);
    if (qRes.ok) setQuizzes(qRes.quizzes || []);
    else showToast(qRes.message || 'Could not load quizzes.', 'error');
    if (ovRes?.ok) setCourses(ovRes.courses || []);
    setLoading(false);
  }, [isStaff, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Countdown timer for active CBT quiz
  useEffect(() => {
    if (!activeQuiz || !attemptId) return undefined;
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            handleSubmitExam(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuiz, attemptId]);

  const handleSaveQuiz = async (e) => {
    e.preventDefault();
    setSavingQuiz(true);
    const res = await portalApi.saveQuiz(quizForm);
    setSavingQuiz(false);
    if (!res.ok) {
      showToast(res.message || 'Could not save quiz.', 'error');
      return;
    }
    showToast(res.message || 'CBT Quiz saved!', 'success');
    setBuilderOpen(false);
    loadData();
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm('Delete this CBT quiz and all student attempts?')) return;
    const res = await portalApi.deleteQuiz(quizId);
    if (!res.ok) {
      showToast(res.message || 'Failed to delete quiz.', 'error');
      return;
    }
    showToast('Quiz deleted.', 'success');
    loadData();
  };

  const openAttempts = async (quiz) => {
    setAttemptsModalQuiz(quiz);
    setLoadingAttempts(true);
    const res = await portalApi.getQuizAttempts(quiz.id);
    if (res.ok) setAttemptsList(res.attempts || []);
    setLoadingAttempts(false);
  };

  const handleStartQuiz = async (quiz) => {
    const res = await portalApi.startQuizAttempt(quiz.id);
    if (!res.ok) {
      showToast(res.message || 'Could not start assessment.', 'error');
      return;
    }
    autoSubmittedRef.current = false;
    setActiveQuiz(quiz);
    setAttemptId(res.attemptId);
    setAnswers(res.answers || {});
    setRemainingSeconds(res.remainingSeconds || quiz.durationMinutes * 60);
    if (res.resumed) {
      showToast('Resumed your in-progress quiz with saved answers!', 'info');
    }
  };

  const handleSelectOption = (questionId, optionIdx) => {
    const next = { ...answers, [questionId]: optionIdx };
    setAnswers(next);
    if (attemptId) {
      portalApi.saveQuizProgress(attemptId, next);
    }
  };

  const handleSubmitExam = async (isAuto = false) => {
    if (!attemptId || submittingExam) return;
    if (!isAuto && !window.confirm('Submit your assessment now? You can submit early at any time.')) {
      return;
    }
    setSubmittingExam(true);
    const res = await portalApi.submitQuizAttempt(attemptId, answers);
    setSubmittingExam(false);
    if (!res.ok) {
      showToast(res.message || 'Could not submit exam. Please try again.', 'error');
      return;
    }
    showToast(
      `Submitted! Score: ${res.score}/${res.totalPoints} (${res.percentage}%) — ${
        res.passed ? 'PASSED' : 'Completed'
      }`,
      res.passed ? 'success' : 'info',
      6000
    );
    setActiveQuiz(null);
    setAttemptId(null);
    setAnswers({});
    loadData();
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Active Student CBT Player View
  if (activeQuiz) {
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-[2rem] border border-primary/40 p-6 shadow-md sticky top-24 z-30 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black uppercase text-primary">
              {activeQuiz.courseCode} &bull; Live CBT Assessment
            </span>
            <h3 className="text-lg font-black text-secondary">{activeQuiz.title}</h3>
            <p className="text-xs font-bold text-text-muted">
              Answered {answeredCount} of {activeQuiz.questions.length} &bull; Auto-saving enabled
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className={`px-4 py-2.5 rounded-2xl font-mono font-black text-sm flex items-center gap-2 border ${
                remainingSeconds < 120
                  ? 'bg-red-50 text-red-700 border-red-200 animate-pulse'
                  : 'bg-emerald-50 text-primary-dark border-emerald-200'
              }`}
            >
              <Clock size={16} /> {formatTimer(remainingSeconds)}
            </div>
            <button
              type="button"
              onClick={() => handleSubmitExam(false)}
              disabled={submittingExam}
              className="tx-btn tx-btn-primary px-6 py-3 text-xs"
            >
              {submittingExam ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              Submit Now
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {activeQuiz.questions.map((q, idx) => (
            <div
              key={q.id}
              className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-4"
            >
              <div className="flex items-start gap-3">
                <span className="h-8 w-8 rounded-xl bg-primary text-white text-xs font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-black text-secondary leading-snug">{q.question}</p>
                  <p className="text-[10px] font-bold text-text-muted mt-0.5">
                    {q.points} point{q.points > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-0 sm:pl-11">
                {(q.options || []).map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`p-3.5 rounded-2xl border text-left text-xs font-bold transition-all flex items-center gap-3 ${
                        selected
                          ? 'bg-emerald-50 border-primary text-primary-dark shadow-sm'
                          : 'bg-bg-soft border-border/60 text-secondary hover:border-primary/50'
                      }`}
                    >
                      <span
                        className={`h-6 w-6 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 ${
                          selected ? 'bg-primary text-white' : 'bg-white text-text-muted border border-border'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-secondary flex items-center gap-2">
            <ClipboardCheck size={20} className="text-primary" /> CBT Quizzes &amp; Assessments
          </h3>
          <p className="text-xs font-medium text-text-muted mt-0.5">
            Timed computer-based tests with auto-save, seamless disconnect resume, early submission, and instant grading.
          </p>
        </div>
        {isStaff && !isReadOnly && (
          <button
            type="button"
            onClick={() => {
              setQuizForm({
                id: 0,
                courseId: courses[0]?.id || 0,
                title: '',
                description: '',
                durationMinutes: 20,
                passMark: 50,
                status: 'published',
                allowRetake: false,
                questions: [defaultQuestion()],
              });
              setBuilderOpen(true);
            }}
            className="tx-btn tx-btn-primary px-5 py-3 text-xs shrink-0"
          >
            <Plus size={16} /> Create CBT Quiz
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-2">
          <Loader2 size={28} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted">Loading assessments...</p>
        </div>
      ) : quizzes.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-border/60 p-14 text-center">
          <ClipboardCheck size={36} className="text-emerald-300 mx-auto mb-3" />
          <p className="text-sm font-black text-secondary">No CBT Quizzes Available</p>
          <p className="text-xs text-text-muted mt-1">
            {isStaff
              ? 'Create a quiz for any course to assess student understanding.'
              : 'Quizzes for your approved courses will appear here when published.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {quizzes.map((quiz) => {
            const attempt = quiz.latestAttempt;
            const canTake =
              !isStaff &&
              quiz.status === 'published' &&
              (!attempt || attempt.status === 'in_progress' || quiz.allowRetake);
            return (
              <div
                key={quiz.id}
                className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-primary-dark text-[10px] font-black uppercase">
                      {quiz.courseCode}
                    </span>
                    <span className="text-[10px] font-black uppercase text-text-muted">
                      {quiz.durationMinutes} mins &bull; {quiz.questionCount} Qs
                    </span>
                  </div>
                  <h4 className="text-base font-black text-secondary">{quiz.title}</h4>
                  {quiz.description && (
                    <p className="text-xs text-text-muted mt-1.5 line-clamp-2">{quiz.description}</p>
                  )}
                  <p className="text-[11px] font-bold text-text-muted mt-3">
                    Pass Mark: <span className="text-secondary">{quiz.passMark}%</span>
                    {isStaff && (
                      <>
                        {' '}
                        &bull; Submissions: <span className="text-primary">{quiz.submissionCount}</span>
                      </>
                    )}
                  </p>
                </div>

                {isStaff ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openAttempts(quiz)}
                      className="tx-btn tx-btn-outline flex-1 py-2.5 text-xs"
                    >
                      <Users size={14} /> Results ({quiz.submissionCount})
                    </button>
                    {!isReadOnly && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setQuizForm({
                              id: quiz.id,
                              courseId: quiz.courseId,
                              title: quiz.title,
                              description: quiz.description || '',
                              durationMinutes: quiz.durationMinutes,
                              passMark: quiz.passMark,
                              status: quiz.status,
                              allowRetake: Boolean(quiz.allowRetake),
                              questions:
                                quiz.questions?.length > 0 ? quiz.questions : [defaultQuestion()],
                            });
                            setBuilderOpen(true);
                          }}
                          className="p-2.5 rounded-xl bg-bg-soft hover:bg-emerald-50 text-secondary hover:text-primary border border-border/60"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteQuiz(quiz.id)}
                          className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {attempt?.status === 'submitted' && (
                      <div
                        className={`p-3 rounded-xl border text-xs font-black flex items-center justify-between ${
                          attempt.passed
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-amber-50 border-amber-200 text-amber-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 size={14} /> Score: {attempt.score}/{attempt.totalPoints}
                        </span>
                        <span>{attempt.percentage}%</span>
                      </div>
                    )}
                    {canTake && (
                      <button
                        type="button"
                        onClick={() => handleStartQuiz(quiz)}
                        className="tx-btn tx-btn-primary w-full py-2.5 text-xs"
                      >
                        <Play size={14} />
                        {attempt?.status === 'in_progress'
                          ? 'Resume In-Progress Quiz'
                          : attempt?.status === 'submitted'
                          ? 'Retake Quiz'
                          : 'Start CBT Quiz'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Staff CBT Quiz Builder Modal */}
      {builderOpen && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl border border-border overflow-hidden max-h-[92vh] flex flex-col">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h3 className="text-lg font-black text-secondary">
                {quizForm.id ? 'Edit CBT Quiz' : 'Create CBT Quiz'}
              </h3>
              <button
                type="button"
                onClick={() => setBuilderOpen(false)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveQuiz} className="p-6 space-y-5 overflow-y-auto custom-scrollbar">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Course
                  </label>
                  <select
                    required
                    value={quizForm.courseId}
                    onChange={(e) => setQuizForm({ ...quizForm, courseId: Number(e.target.value) })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  >
                    <option value={0}>Select Course...</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Quiz Title
                  </label>
                  <input
                    type="text"
                    required
                    value={quizForm.title}
                    onChange={(e) => setQuizForm({ ...quizForm, title: e.target.value })}
                    placeholder="Module 1 Robotics Assessment"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Duration (Min)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="240"
                    value={quizForm.durationMinutes}
                    onChange={(e) =>
                      setQuizForm({ ...quizForm, durationMinutes: Number(e.target.value) })
                    }
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Pass Mark (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={quizForm.passMark}
                    onChange={(e) => setQuizForm({ ...quizForm, passMark: Number(e.target.value) })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Status
                  </label>
                  <select
                    value={quizForm.status}
                    onChange={(e) => setQuizForm({ ...quizForm, status: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2 text-xs font-bold"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 text-xs font-bold text-secondary cursor-pointer pb-2">
                    <input
                      type="checkbox"
                      checked={quizForm.allowRetake}
                      onChange={(e) => setQuizForm({ ...quizForm, allowRetake: e.target.checked })}
                    />
                    Allow Retake
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase text-secondary tracking-wider">
                    Questions ({quizForm.questions.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setQuizForm({
                        ...quizForm,
                        questions: [...quizForm.questions, defaultQuestion()],
                      })
                    }
                    className="text-xs font-black text-primary hover:underline flex items-center gap-1"
                  >
                    <Plus size={14} /> Add Question
                  </button>
                </div>

                {quizForm.questions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-bg-soft border border-border/60 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black text-primary uppercase">
                        Question {qIdx + 1}
                      </span>
                      {quizForm.questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setQuizForm({
                              ...quizForm,
                              questions: quizForm.questions.filter((_, i) => i !== qIdx),
                            })
                          }
                          className="text-red-500 text-xs font-bold hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      required
                      value={q.question}
                      onChange={(e) => {
                        const next = [...quizForm.questions];
                        next[qIdx] = { ...q, question: e.target.value };
                        setQuizForm({ ...quizForm, questions: next });
                      }}
                      placeholder="Enter question prompt..."
                      className="w-full bg-white border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                    />
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`correct_${q.id}`}
                            checked={q.correctIndex === oIdx}
                            onChange={() => {
                              const next = [...quizForm.questions];
                              next[qIdx] = { ...q, correctIndex: oIdx };
                              setQuizForm({ ...quizForm, questions: next });
                            }}
                            title="Mark as correct answer"
                          />
                          <input
                            type="text"
                            required
                            value={opt}
                            onChange={(e) => {
                              const next = [...quizForm.questions];
                              const nextOpts = [...q.options];
                              nextOpts[oIdx] = e.target.value;
                              next[qIdx] = { ...q, options: nextOpts };
                              setQuizForm({ ...quizForm, questions: next });
                            }}
                            placeholder={`Option ${String.fromCharCode(65 + oIdx)}`}
                            className="flex-1 bg-white border border-border rounded-xl px-3 py-2 text-xs font-semibold"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-text-muted font-semibold">
                      Select the radio button next to the correct option.
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setBuilderOpen(false)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingQuiz}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {savingQuiz ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Save Quiz
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Staff Quiz Submissions Modal */}
      {attemptsModalQuiz && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl border border-border overflow-hidden max-h-[85vh] flex flex-col">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-secondary">{attemptsModalQuiz.title}</h3>
                <p className="text-xs text-text-muted">Student CBT Submissions</p>
              </div>
              <button
                type="button"
                onClick={() => setAttemptsModalQuiz(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              {loadingAttempts ? (
                <div className="py-12 flex justify-center">
                  <Loader2 size={24} className="animate-spin text-primary" />
                </div>
              ) : attemptsList.length === 0 ? (
                <p className="text-xs font-bold text-text-muted text-center py-10">
                  No students have attempted this quiz yet.
                </p>
              ) : (
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-bg-soft text-[10px] font-black uppercase text-text-muted">
                      <th className="p-3">Student</th>
                      <th className="p-3">Score</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {attemptsList.map((a) => (
                      <tr key={a.id}>
                        <td className="p-3">
                          <p className="font-black text-secondary">{a.studentName}</p>
                          <p className="text-[10px] text-text-muted">{a.portalCode}</p>
                        </td>
                        <td className="p-3 font-black text-primary">
                          {a.score}/{a.totalPoints} ({a.percentage}%)
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              a.status === 'in_progress'
                                ? 'bg-amber-50 text-amber-700'
                                : a.passed
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            {a.status === 'in_progress'
                              ? 'In Progress'
                              : a.passed
                              ? 'Passed'
                              : 'Failed'}
                          </span>
                        </td>
                        <td className="p-3 text-text-muted">
                          {a.submittedAt ? formatDateTime(a.submittedAt) : 'Active'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalQuizzes;
