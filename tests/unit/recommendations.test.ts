/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Unit Tests: Adaptive Recommendation Engine
 */

import { describe, it, expect } from 'vitest';
import { AdaptiveLearningService } from '../../src/services/adaptive-learning.service';

describe('AdaptiveLearningService — Recommendations', () => {
  it('recommends loops fundamentals when student experiences multiple loop failures', () => {
    const performances = [
      {
        skillId: 'skill-loops',
        skillName: 'Loops & Iteration',
        category: 'Fundamentals',
        quizScore: 40,
        codingScore: 30,
        consistencyScore: 50,
        failedCount: 3,
        successCount: 1,
      },
    ];

    const recs = AdaptiveLearningService.generateRecommendations(performances);
    const loopsRec = recs.find(r => r.id === 'rec-loops-fundamentals');
    expect(loopsRec).toBeDefined();
    expect(loopsRec?.priority).toBe('high');
    expect(loopsRec?.reason).toContain('loop boundaries');
  });

  it('recommends advanced algorithms when student demonstrates high mastery in algorithms', () => {
    const performances = [
      {
        skillId: 'skill-algorithms',
        skillName: 'Algorithms & Search',
        category: 'Algorithms',
        quizScore: 90,
        codingScore: 85,
        consistencyScore: 90,
        failedCount: 0,
        successCount: 5,
      },
    ];

    const recs = AdaptiveLearningService.generateRecommendations(performances);
    const advRec = recs.find(r => r.id === 'rec-binary-search-adv');
    expect(advRec).toBeDefined();
    expect(advRec?.difficulty).toBe('Advanced');
  });
});
