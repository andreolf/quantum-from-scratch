import { test, expect } from '@playwright/test';
import { globSync } from 'glob';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Test that every lab in LAB_REGISTRY appears in at least one lesson and mounts
test.describe('Lab coverage', () => {
  test('Every lab in LAB_REGISTRY appears in at least one lesson', async () => {
    // Read LAB_REGISTRY from lesson.js
    const lessonJsPath = path.resolve(__dirname, '../src/views/lesson.js');
    const lessonJs = fs.readFileSync(lessonJsPath, 'utf8');
    
    // Extract lab IDs from LAB_REGISTRY
    const labIdMatches = lessonJs.matchAll(/'([^']+)': \(\) => import\('\.\.\//g);
    const registeredLabs = Array.from(labIdMatches, m => m[1]);
    
    expect(registeredLabs.length).toBeGreaterThan(0);
    
    // Find all lesson markdown files
    const lessonsDir = path.resolve(__dirname, '../../lessons');
    const lessonFiles = globSync(path.join(lessonsDir, 'p??-l??.md')).sort();
    
    // For each lab, count how many lessons have it
    const labOccurrences = {};
    for (const labId of registeredLabs) {
      labOccurrences[labId] = [];
    }
    
    for (const lessonFile of lessonFiles) {
      const content = fs.readFileSync(lessonFile, 'utf8');
      for (const labId of registeredLabs) {
        if (content.includes(`id="${labId}"`)) {
          const basename = path.basename(lessonFile, '.md');
          labOccurrences[labId].push(basename);
        }
      }
    }
    
    // Check that each lab appears at least once (may be reused across lessons)
    for (const [labId, lessons] of Object.entries(labOccurrences)) {
      expect(lessons.length, `Lab ${labId} should appear in at least 1 lesson, found in ${lessons.length}: ${lessons.join(', ')}`).toBeGreaterThanOrEqual(1);
    }
  });
});
