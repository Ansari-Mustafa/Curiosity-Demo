// Lightweight localStorage-backed store.
// First load: hydrates from window.SEED_DATA. Then user actions persist on top.
// Exposes a global `Store` with helpers; pages call Store.get(), Store.update(), etc.

(function () {
  const STORAGE_KEY = 'cia_mockup_state_v1';
  const ROLE_KEY = 'cia_mockup_role';

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) { /* fall through */ }
    return null;
  }

  function persist(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Persist failed', e);
    }
  }

  function hydrate() {
    const existing = load();
    if (!window.SEED_DATA) {
      throw new Error('seed.js must load before store.js');
    }
    const seed = JSON.parse(JSON.stringify(window.SEED_DATA));
    if (existing) {
      // Merge any new top-level keys added since last persist (forward-compat for new features)
      let dirty = false;
      Object.keys(seed).forEach((k) => {
        if (!(k in existing)) { existing[k] = seed[k]; dirty = true; }
      });
      if (dirty) persist(existing);
      return existing;
    }
    persist(seed);
    return seed;
  }

  let state = hydrate();

  const Store = {
    // ---- raw access ----
    get() { return state; },
    save() { persist(state); },
    reset() {
      localStorage.removeItem(STORAGE_KEY);
      state = hydrate();
      return state;
    },

    // ---- role ----
    getRole() { return localStorage.getItem(ROLE_KEY) || null; },
    setRole(role) { localStorage.setItem(ROLE_KEY, role); },
    clearRole() { localStorage.removeItem(ROLE_KEY); },

    // ---- entities ----
    subjects() { return state.subjects; },
    subject(id) { return state.subjects.find((s) => s.id === id); },
    topic(subjectId, topicId) {
      const s = this.subject(subjectId);
      return s ? s.topics.find((t) => t.id === topicId) : null;
    },
    classes() { return state.classes; },
    class(id) { return state.classes.find((c) => c.id === id); },
    teachers() { return state.teachers; },
    teacher(id) { return state.teachers.find((t) => t.id === id); },
    students() { return state.students; },
    student(id) { return state.students.find((s) => s.id === id); },
    studentsInClass(classId) { return state.students.filter((s) => s.classId === classId); },
    admins() { return state.admins; },
    admin(id) { return state.admins.find((a) => a.id === id); },
    papers() { return state.papers; },
    paper(id) { return state.papers.find((p) => p.id === id); },
    papersForSubject(subjectId) { return state.papers.filter((p) => p.subjectId === subjectId); },
    questions() { return state.questions; },
    question(id) { return state.questions.find((q) => q.id === id); },
    questionsForSubject(subjectId) { return state.questions.filter((q) => q.subjectId === subjectId); },
    questionsForTopics(topicIds) { return state.questions.filter((q) => topicIds.includes(q.topicId)); },
    quizzes() { return state.quizzes; },
    quiz(id) { return state.quizzes.find((q) => q.id === id); },
    quizzesForClass(classId) { return state.quizzes.filter((q) => q.classId === classId); },
    quizzesForStudent(studentId) {
      const s = this.student(studentId);
      if (!s) return [];
      return this.quizzesForClass(s.classId);
    },
    quizzesByTeacher(teacherId) { return state.quizzes.filter((q) => q.createdBy === teacherId); },
    attempts() { return state.attempts; },
    attempt(id) { return state.attempts.find((a) => a.id === id); },
    attemptsForStudent(studentId) { return state.attempts.filter((a) => a.studentId === studentId); },
    attemptsForQuiz(quizId) { return state.attempts.filter((a) => a.quizId === quizId); },
    attemptsForClass(classId) {
      const studentIds = this.studentsInClass(classId).map((s) => s.id);
      return state.attempts.filter((a) => studentIds.includes(a.studentId));
    },
    homeworks() { return state.homeworks; },
    homeworksForClass(classId) { return state.homeworks.filter((h) => h.classId === classId); },
    homeworksForStudent(studentId) {
      const s = this.student(studentId);
      if (!s) return [];
      return this.homeworksForClass(s.classId);
    },
    alerts() { return state.alerts; },
    alertsForRole(role) { return state.alerts.filter((a) => a.forRole === role); },
    reteachTriggers() { return state.reteachTriggers || []; },
    reteachTriggersForTeacher(teacherId) { return (state.reteachTriggers || []).filter((r) => r.teacherId === teacherId); },
    updateReteachStatus(id, status) {
      const r = (state.reteachTriggers || []).find((x) => x.id === id);
      if (r) r.status = status;
      this.save();
    },

    // ---- mutations ----
    addPaper(paper) {
      state.papers.unshift(paper);
      this.save();
    },
    updatePaper(id, patch) {
      const p = this.paper(id);
      if (p) Object.assign(p, patch);
      this.save();
    },
    addQuestions(questions) {
      state.questions.push(...questions);
      this.save();
    },
    addQuiz(quiz) {
      state.quizzes.unshift(quiz);
      this.save();
    },
    addAttempt(attempt) {
      state.attempts.unshift(attempt);
      this.save();
    },
    addHomework(hw) {
      state.homeworks.unshift(hw);
      this.save();
    },
    addTeacher(teacher) {
      state.teachers.push(teacher);
      this.save();
    },
    addAlert(alert) {
      state.alerts.unshift(alert);
      this.save();
    },

    // ---- analytics helpers ----
    studentMastery(studentId) {
      // Returns mastery percentage per topic across all subjects this student has attempted.
      const attempts = this.attemptsForStudent(studentId);
      const map = {};
      attempts.forEach((a) => {
        a.answers.forEach((ans) => {
          const q = this.question(ans.questionId);
          if (!q) return;
          if (!map[q.topicId]) map[q.topicId] = { topicId: q.topicId, subjectId: q.subjectId, correct: 0, total: 0 };
          map[q.topicId].total += 1;
          if (ans.correct) map[q.topicId].correct += 1;
        });
      });
      return Object.values(map).map((m) => ({ ...m, percent: m.total ? Math.round((m.correct / m.total) * 100) : 0 }));
    },
    classMastery(classId) {
      const studentIds = this.studentsInClass(classId).map((s) => s.id);
      const attempts = state.attempts.filter((a) => studentIds.includes(a.studentId));
      const map = {};
      attempts.forEach((a) => {
        a.answers.forEach((ans) => {
          const q = this.question(ans.questionId);
          if (!q) return;
          if (!map[q.topicId]) map[q.topicId] = { topicId: q.topicId, subjectId: q.subjectId, correct: 0, total: 0 };
          map[q.topicId].total += 1;
          if (ans.correct) map[q.topicId].correct += 1;
        });
      });
      return Object.values(map).map((m) => ({ ...m, percent: m.total ? Math.round((m.correct / m.total) * 100) : 0 }));
    },
    teacherClassAverage(teacherId) {
      const t = this.teacher(teacherId);
      if (!t) return 0;
      const attempts = state.attempts.filter((a) => {
        const stu = this.student(a.studentId);
        return stu && t.classIds.includes(stu.classId);
      });
      if (!attempts.length) return 0;
      return Math.round(attempts.reduce((sum, a) => sum + a.percent, 0) / attempts.length);
    },
    schoolAverage() {
      const attempts = state.attempts;
      if (!attempts.length) return 0;
      return Math.round(attempts.reduce((sum, a) => sum + a.percent, 0) / attempts.length);
    },
    syllabusCoverage(subjectId) {
      // Mock: based on # papers ingested + topics covered in quizzes
      const papers = this.papersForSubject(subjectId).filter((p) => p.status === 'extracted');
      const subj = this.subject(subjectId);
      if (!subj) return 0;
      const quizzes = state.quizzes.filter((q) => q.subjectId === subjectId);
      const coveredTopics = new Set();
      quizzes.forEach((qz) => qz.topicIds.forEach((tid) => coveredTopics.add(tid)));
      const topicsRatio = coveredTopics.size / subj.topics.length;
      const papersRatio = Math.min(1, papers.length / 6);
      return Math.round(((topicsRatio * 0.6) + (papersRatio * 0.4)) * 100);
    },

    // ---- id generator ----
    newId(prefix) {
      return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    },
  };

  window.Store = Store;
})();
