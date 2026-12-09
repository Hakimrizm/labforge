/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Unit Tests: Gamification & Progression Mechanics
 */

import { describe, it, expect } from 'vitest';
import { GamificationService } from '../../src/services/gamification.service';
import { DEMO_USERS } from '../../src/constants/seed-data';

describe('GamificationService', () => {
  it('calculates quadratic progression levels correctly', () => {
    expect(GamificationService.calculateLevel(0)).toBe(1);
    expect(GamificationService.calculateLevel(99)).toBe(1);
    expect(GamificationService.calculateLevel(100)).toBe(2);
    expect(GamificationService.calculateLevel(400)).toBe(3);
    expect(GamificationService.calculateLevel(900)).toBe(4);
    expect(GamificationService.calculateLevel(1600)).toBe(5);
  });

  it('calculates XP gain including streak multipliers and first try bonuses', () => {
    // 100% score -> 120 base points. 5-day streak -> 25% streak bonus (30 XP). First solve -> 50 XP bonus. Total: 200 XP
    const res = GamificationService.evaluateChallengeXp(100, 5, true);
    expect(res.basePoints).toBe(120);
    expect(res.firstTryBonus).toBe(50);
    expect(res.streakBonus).toBe(30);
    expect(res.earnedXp).toBe(200);
  });

  it('awards First Step achievement on initial submission', () => {
    const user = { ...DEMO_USERS.student };
    const earned = GamificationService.evaluateAchievements(
      user,
      [], // no previous achievements
      [
        {
          id: 'sub-1',
          userId: user.id,
          challengeId: 'ch-sum-two',
          sourceCode: 'function sum() {}',
          status: 'accepted',
          score: 100,
          passedTests: 4,
          totalTests: 4,
          runtimeMs: 10,
          submittedAt: new Date().toISOString(),
          testResults: [],
        },
      ],
      false,
      0
    );

    const hasFirstStep = earned.some(a => a.id === 'ach-first-step');
    expect(hasFirstStep).toBe(true);
  });
});
