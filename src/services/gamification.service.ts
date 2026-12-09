/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Gamification Service
 * Handles XP arithmetic, level advancement thresholds, learning streaks, and achievement triggers.
 */

import { Achievement, Submission, User } from '../types';
import { SEED_ACHIEVEMENTS } from '../constants/seed-data';

export interface XpAwardResult {
  earnedXp: number;
  basePoints: number;
  streakBonus: number;
  firstTryBonus: number;
  newTotalXp: number;
  currentLevel: number;
  nextLevelXp: number;
  levelUp: boolean;
}

export class GamificationService {
  /**
   * Calculates level based on quadratic XP progression.
   * Level 1: 0 XP
   * Level 2: 100 XP
   * Level 3: 400 XP
   * Level 4: 900 XP
   * Level 5: 1600 XP
   */
  public static calculateLevel(totalXp: number): number {
    if (totalXp <= 0) return 1;
    return Math.floor(Math.sqrt(totalXp / 100)) + 1;
  }

  /**
   * Calculates XP required to achieve the subsequent level.
   */
  public static getNextLevelXp(currentLevel: number): number {
    return Math.pow(currentLevel, 2) * 100;
  }

  /**
   * Calculates XP required for the current level's baseline.
   */
  public static getCurrentLevelBaseXp(currentLevel: number): number {
    return Math.pow(currentLevel - 1, 2) * 100;
  }

  /**
   * Computes XP gain for a challenge submission.
   */
  public static evaluateChallengeXp(
    score: number, // 0 - 100
    streakDays: number,
    isFirstSolve: boolean
  ): { earnedXp: number; basePoints: number; streakBonus: number; firstTryBonus: number } {
    const basePoints = Math.round((score / 100) * 120);
    const firstTryBonus = isFirstSolve && score === 100 ? 50 : 0;
    
    // Streak multiplier: 5% per streak day up to maximum 50%
    const streakMultiplier = Math.min(0.50, Math.max(0, streakDays * 0.05));
    const streakBonus = Math.round(basePoints * streakMultiplier);

    const earnedXp = basePoints + firstTryBonus + streakBonus;

    return {
      earnedXp,
      basePoints,
      streakBonus,
      firstTryBonus,
    };
  }

  /**
   * Evaluates state against achievement criteria and returns newly earned achievements.
   */
  public static evaluateAchievements(
    user: User,
    existingAchievementIds: string[],
    submissions: Submission[],
    hasUsedAiTutor: boolean,
    enrolledPathsCount: number
  ): Achievement[] {
    const existingSet = new Set(existingAchievementIds);
    const newlyEarned: Achievement[] = [];

    const acceptedSubmissions = submissions.filter(s => s.status === 'accepted');

    for (const achievement of SEED_ACHIEVEMENTS) {
      if (existingSet.has(achievement.id)) continue;

      let qualified = false;

      switch (achievement.id) {
        case 'ach-first-step':
          qualified = submissions.length >= 1;
          break;

        case 'ach-code-explorer':
          qualified = enrolledPathsCount >= 1;
          break;

        case 'ach-debugging-apprentice':
          qualified = hasUsedAiTutor;
          break;

        case 'ach-function-master':
          qualified = acceptedSubmissions.length >= 3;
          break;

        case 'ach-algorithm-thinker':
          qualified = submissions.some(s => s.challengeId === 'ch-binary-search' && s.status === 'accepted');
          break;

        case 'ach-problem-solver':
          qualified = submissions.some(s => s.score === 100);
          break;

        case 'ach-consistent-learner':
          qualified = user.learningStreak >= 3;
          break;
      }

      if (qualified) {
        newlyEarned.push(achievement);
      }
    }

    return newlyEarned;
  }
}
