const STORE_KEY = 'quantum-from-scratch';

class Store {
  constructor() {
    this.data = this.load();
  }
  
  load() {
    try {
      const json = localStorage.getItem(STORE_KEY);
      return json ? JSON.parse(json) : this.getDefaults();
    } catch {
      return this.getDefaults();
    }
  }
  
  getDefaults() {
    return {
      depthLevel: 'standard',
      completedLessons: {},
      quizScores: {},
      totalPoints: 0,
      streak: 0,
      lastVisit: null,
      certificates: []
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
