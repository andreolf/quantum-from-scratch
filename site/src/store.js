// LocalStorage-backed progress store
const STORE_KEY = 'qfs-progress';
const INITIAL_STATE = {
  points: 0,
  lessons: {}, // lessonId: { done: bool, quiz: bool, depth: 'standard'|'5'|'deeper' }
  tests: {}, // phaseId: { passed: bool, score: number }
  lastVisit: Date.now(),
  streak: { current: 0, longest: 0, lastDate: null },
  depthPreference: 'standard', // 'like5'|'standard'|'deeper'
  onboarded: false,
  certificate: null // { issued: timestamp, code: string }
};

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return { ...INITIAL_STATE };
    const data = JSON.parse(raw);
    return { ...INITIAL_STATE, ...data };
  } catch {
    return { ...INITIAL_STATE };
  }
}

function save(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save progress:', e);
  }
}

let state = load();
const listeners = new Set();

export const store = {
  get() { return state; },
  
  set(updates) {
    state = { ...state, ...updates, lastVisit: Date.now() };
    save(state);
    listeners.forEach(fn => fn(state));
  },
  
  completeLesson(lessonId, earnedPoints = 10) {
    const lessons = { ...state.lessons };
    if (!lessons[lessonId]) lessons[lessonId] = {};
    if (lessons[lessonId].done) return; // already done, don't add points twice
    lessons[lessonId].done = true;
    this.set({ 
      lessons, 
      points: state.points + earnedPoints 
    });
    this.updateStreak();
  },
  
  completeQuiz(lessonId, earnedPoints = 5) {
    const lessons = { ...state.lessons };
    if (!lessons[lessonId]) lessons[lessonId] = {};
    if (lessons[lessonId].quiz) return;
    lessons[lessonId].quiz = true;
    this.set({ 
      lessons, 
      points: state.points + earnedPoints 
    });
  },
  
  passTest(phaseId, score, earnedPoints = 20) {
    const tests = { ...state.tests };
    if (tests[phaseId]?.passed) return;
    tests[phaseId] = { passed: true, score };
    this.set({ 
      tests, 
      points: state.points + earnedPoints 
    });
  },
  
  setDepth(lessonId, depth) {
    const lessons = { ...state.lessons };
    if (!lessons[lessonId]) lessons[lessonId] = {};
    lessons[lessonId].depth = depth;
    this.set({ lessons });
  },
  
  setDepthPreference(depth) {
    this.set({ depthPreference: depth });
  },
  
  updateStreak() {
    const today = new Date().toDateString();
    const { streak } = state;
    const lastDate = streak.lastDate ? new Date(streak.lastDate).toDateString() : null;
    
    if (lastDate === today) return; // already visited today
    
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    let newCurrent = 1;
    
    if (lastDate === yesterday) {
      newCurrent = (streak.current || 0) + 1;
    }
    
    this.set({
      streak: {
        current: newCurrent,
        longest: Math.max(newCurrent, streak.longest || 0),
        lastDate: Date.now()
      }
    });
  },
  
  issueCertificate() {
    if (state.certificate) return state.certificate;
    const code = generateCertCode();
    const cert = { issued: Date.now(), code };
    this.set({ certificate: cert });
    return cert;
  },
  
  reset() {
    state = { ...INITIAL_STATE };
    save(state);
    listeners.forEach(fn => fn(state));
  },
  
  on(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  
  streak() {
    return state.streak.current || 0;
  }
};

function generateCertCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no ambiguous chars
  let code = 'QFS-';
  for (let i = 0; i < 12; i++) {
    if (i > 0 && i % 4 === 0) code += '-';
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
