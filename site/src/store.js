const STORE_KEY = 'quantum-from-scratch';

class Store {
  constructor() {
    this.data = this.load();
  }
  
  load() {
    try {
      const json = localStorage.getItem(STORE_KEY);
      if (!json) return this.getDefaults();
      
      const parsed = JSON.parse(json);
      // Deep merge with defaults to handle old/partial data
      return this.deepMerge(this.getDefaults(), parsed);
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
  
  getDefaults() {
    return {
      depthLevel: 'standard',
      completedLessons: {},
      quizScores: {},
      totalPoints: 0,
      streak: 0,
      lastVisit: null,
      certificates: [],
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
  
  setDepthLevel(level) {
    this.data.depthLevel = level;
    this.save();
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
  
  getDepthLevel() {
    return this.data.depthLevel || 'standard';
  }
  
  isCompleted(lessonId) {
    return !!this.data.completedLessons[lessonId];
  }
  
  getProgress() {
    const total = 120;
    const completed = Object.keys(this.data.completedLessons).length;
    return { total, completed, percent: Math.round((completed / total) * 100) };
  }
}

export const store = new Store();
