import { store } from '../store.js';
import { renderPhaseTest } from '../quiz.js';

export async function renderPhaseTestView(container, phaseId) {
  try {
    const base = import.meta.env.BASE_URL || '/';
    const response = await fetch(`${base}phase-tests/phase-${phaseId.toString().padStart(2, '0')}.json`);
    if (!response.ok) {
      container.innerHTML = '<div class="wrap"><h1>Test not found</h1></div>';
      return;
    }
    
    const testData = await response.json();
    
    // Render the phase test using the quiz module's renderPhaseTest function
    await renderPhaseTest(container, phaseId, testData.questions, testData.title, testData.description, testData.passThreshold);
    
  } catch (e) {
    console.error('Error loading phase test:', e);
    container.innerHTML = '<div class="wrap"><h1>Error loading test</h1></div>';
  }
}
