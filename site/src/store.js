import { TOTAL_LESSONS, countsTowardCourse } from './course.js';

const STORE_KEY = 'quantum-from-scratch';

class Store {
  constructor() {
    this.data = this.load();
    // Persist a migrated old depth level straight away
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw && !/"mode":/.test(raw)) this.save();
    } catch { /* storage unavailable */ }
  }
  
  load() {
    try {
      const json = localStorage.getItem(STORE_KEY);
      if (!json) return this.getDefaults();
      
      const parsed = JSON.parse(json);
      // Deep merge with defaults to handle old/partial data
      return Store.migrate(this.deepMerge(this.getDefaults(), parsed), parsed);
    } catch {
      return this.getDefaults();
    }
  }
  
  deepMerge(defaults, data) {
    const result = { ...defaults };
    for (const key in data) {
      if (data[key] !== null && data[key] !== undefined) {
        if (typeof data[key] === 'object' && !Array.isArray(data[key]) && typeof result[key] === 'object' && !Array.isArray(result[key])) {
          result[key] = { ...result[key], ...data[key] };
        } else {
          result[key] = data[key];
        }
      }
    }
    return result;
  }
  
  // Two reading modes replaced the old three depth levels (Dec 2026).
  // like5 -> beginner; standard -> advanced; deeper -> advanced with the
  // Go deeper boxes opened. Progress, scores and points are untouched.
  static migrate(data, raw) {
    if (raw && (raw.mode === 'beginner' || raw.mode === 'advanced')) {
      delete data.depthLevel;
      return data;
    }
    const old = raw && raw.depthLevel;
    // Someone with an old depth level keeps it; anyone new starts in Beginner.
    data.mode = old === 'standard' || old === 'deeper' ? 'advanced' : 'beginner';
    if (old === 'deeper') data.openDeeper = true;
    delete data.depthLevel;
    return data;
  }

  getDefaults() {
    return {
      mode: 'beginner',
      openDeeper: false,
      completedLessons: {},
      quizScores: {},
      totalPoints: 0,
      streak: 0,
      lastVisit: null,
      certificates: [],
      stageCertificates: {},
      learnerName: '',
      skippedPhases: {}
    };
  }
  
  save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  }
  
  get(key) {
    return this.data[key];
  }
  
  set(key, value) {
    this.data[key] = value;
    this.save();
  }
  
  completeLesson(lessonId, points) {
    if (!this.data.completedLessons[lessonId]) {
      this.data.completedLessons[lessonId] = { completedAt: Date.now(), points };
      this.data.totalPoints += points;
      this.updateStreak();
      this.save();
    }
  }
  
  setQuizScore(lessonId, score, maxScore) {
    this.data.quizScores[lessonId] = { score, maxScore, attemptedAt: Date.now() };
    this.save();
  }
  
  updateStreak() {
    const now = Date.now();
    const last = this.data.lastVisit;
    const oneDay = 24 * 60 * 60 * 1000;
    
    if (!last || now - last > oneDay * 2) {
      this.data.streak = 1;
    } else if (now - last > oneDay * 0.5) {
      this.data.streak += 1;
    }
    
    this.data.lastVisit = now;
  }
  
  reset() {
    this.data = this.getDefaults();
    this.save();
  }
  
  setMode(mode) {
    this.data.mode = mode === 'advanced' ? 'advanced' : 'beginner';
    this.save();
  }

  getMode() {
    return this.data.mode === 'advanced' ? 'advanced' : 'beginner';
  }
  
  skipPhase(phaseNum, lessonId) {
    this.data.skippedPhases[phaseNum] = {
      skippedAt: Date.now(),
      selfCheckLesson: lessonId
    };
    this.save();
  }
  
  isPhaseSkipped(phaseNum) {
    return !!this.data.skippedPhases[phaseNum];
  }
  
  isCompleted(lessonId) {
    return !!this.data.completedLessons[lessonId];
  }
  
  getProgress() {
    // Optional test-outs are not lessons, so old self-check completions don't count
    const total = TOTAL_LESSONS;
    const completed = Object.keys(this.data.completedLessons).filter(countsTowardCourse).length;
    return { total, completed, percent: Math.round((completed / total) * 100) };
  }
}

export const store = new Store();
