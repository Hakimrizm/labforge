/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Unit Tests: Adaptive Learning Mastery Calculation
 * Informind Fest Vol. II — Clean Code Standards
 */

import { describe, it, expect } from 'vitest';
import { AdaptiveLearningService } from '../../src/services/adaptive-learning.service';

describe('AdaptiveLearningService — Mastery Formula', () => {
  it('correctly applies the 0.40 * Quiz + 0.40 * Coding + 0.20 * Consistency formula', () => {
    // 0.4 * 80 (32) + 0.4 * 90 (36) + 0.2 * 70 (14) = 82
    const score = AdaptiveLearningService.calculateMasteryScore({
      quizScore: 80,
      codingAssessmentScore: 90,
      learningConsistency: 70,
    });
    expect(score).toBe(82);
  });

  it('clamps values within the range [0, 100]', () => {
    const perfectScore = AdaptiveLearningService.calculateMasteryScore({
      quizScore: 120, // should clamp to 100
      codingAssessmentScore: 100,
      learningConsistency: 100,
    });
    expect(perfectScore).toBe(100);

    const zeroScore = AdaptiveLearningService.calculateMasteryScore({
      quizScore: -10,
      codingAssessmentScore: -5,
      learningConsistency: 0,
    });
    expect(zeroScore).toBe(0);
  });

  it('categorizes mastery into correct tiers', () => {
    expect(AdaptiveLearningService.getMasteryCategory(90)).toBe('Advanced');
    expect(AdaptiveLearningService.getMasteryCategory(85)).toBe('Advanced');
    expect(AdaptiveLearningService.getMasteryCategory(75)).toBe('Competent');
    expect(AdaptiveLearningService.getMasteryCategory(70)).toBe('Competent');
    expect(AdaptiveLearningService.getMasteryCategory(60)).toBe('Developing');
    expect(AdaptiveLearningService.getMasteryCategory(50)).toBe('Developing');
    expect(AdaptiveLearningService.getMasteryCategory(45)).toBe('Beginner');
    expect(AdaptiveLearningService.getMasteryCategory(0)).toBe('Beginner');
  });
});
