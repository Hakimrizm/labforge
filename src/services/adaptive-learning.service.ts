/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Adaptive Learning Engine Service
 * Informind Fest Vol. II — Clean Code Architecture
 * 
 * Formula:
 * Mastery Score = (0.40 * Quiz Score) + (0.40 * Coding Assessment) + (0.20 * Learning Consistency)
 */

import { MasteryCategory, Recommendation, SkillMastery } from '../types';

export interface MasteryInput {
  quizScore: number; // 0 - 100
  codingAssessmentScore: number; // 0 - 100
  learningConsistency: number; // 0 - 100 (e.g., streak ratio / regularity)
}

export interface TopicPerformance {
  skillId: string;
  skillName: string;
  category: string;
  quizScore: number;
  codingScore: number;
  consistencyScore: number;
  failedCount: number;
  successCount: number;
}

export class AdaptiveLearningService {
  /**
   * Calculates the normalized mastery score using the official LabForge formula.
   * All parameters must be in the range [0, 100].
   */
  public static calculateMasteryScore(input: MasteryInput): number {
    const quiz = Math.min(100, Math.max(0, input.quizScore));
    const coding = Math.min(100, Math.max(0, input.codingAssessmentScore));
    const consistency = Math.min(100, Math.max(0, input.learningConsistency));

    const weightedScore = (0.40 * quiz) + (0.40 * coding) + (0.20 * consistency);
    return Math.round(weightedScore * 10) / 10;
  }

  /**
   * Categorizes numerical mastery into progressive pedagogical tiers.
   */
  public static getMasteryCategory(score: number): MasteryCategory {
    if (score >= 85) return 'Advanced';
    if (score >= 70) return 'Competent';
    if (score >= 50) return 'Developing';
    return 'Beginner';
  }

  /**
   * Computes comprehensive skill mastery records across all curriculum topics.
   */
  public static computeSkillMasteries(performances: TopicPerformance[]): SkillMastery[] {
    return performances.map((perf) => {
      const score = this.calculateMasteryScore({
        quizScore: perf.quizScore,
        codingAssessmentScore: perf.codingScore,
        learningConsistency: perf.consistencyScore,
      });

      return {
        skillId: perf.skillId,
        skillName: perf.skillName,
        category: perf.category,
        masteryScore: score,
        level: this.getMasteryCategory(score),
        testsPassed: perf.successCount,
        totalTests: perf.successCount + perf.failedCount,
        lastAssessedAt: new Date().toISOString(),
      };
    });
  }

  /**
   * Rule-based adaptive learning recommendation engine.
   * Analyzes failed test cases, topic weaknesses, and competencies to output explainable recommendations.
   */
  public static generateRecommendations(performances: TopicPerformance[]): Recommendation[] {
    const recommendations: Recommendation[] = [];

    for (const perf of performances) {
      const mastery = this.calculateMasteryScore({
        quizScore: perf.quizScore,
        codingAssessmentScore: perf.codingScore,
        learningConsistency: perf.consistencyScore,
      });

      // Rule 1: Repeated loop failures
      if (perf.skillId === 'skill-loops' && (perf.failedCount >= 2 || mastery < 55)) {
        recommendations.push({
          id: 'rec-loops-fundamentals',
          title: 'Deterministic Loops & Boundary Safety',
          type: 'lesson',
          targetId: 'les-103',
          skillCategory: 'Fundamentals',
          difficulty: 'Beginner',
          priority: 'high',
          reason: `Detected difficulty with loop boundaries (${perf.failedCount} failed attempts). Reinforce iteration limits to avoid off-by-one errors.`,
        });
        recommendations.push({
          id: 'rec-loops-challenge',
          title: 'Practice: Reverse a String with Bounded Iteration',
          type: 'challenge',
          targetId: 'ch-reverse-str',
          skillCategory: 'Loops & Strings',
          difficulty: 'Beginner',
          priority: 'high',
          reason: 'Targeted coding exercise to solidify decrementing loop boundaries.',
        });
      }

      // Rule 2: Functions / Pure Functions weakness
      if (perf.skillId === 'skill-functions' && (perf.failedCount >= 2 || mastery < 60)) {
        recommendations.push({
          id: 'rec-functions-srp',
          title: 'Pure Functions & Single Responsibility',
          type: 'lesson',
          targetId: 'les-201',
          skillCategory: 'Functions',
          difficulty: 'Intermediate',
          priority: 'high',
          reason: `Coding assessments indicate state mutation side-effects. Review mathematical function purity and explicit return contracts.`,
        });
        recommendations.push({
          id: 'rec-functions-challenge',
          title: 'Practice: Count Array Elements with Pure Helpers',
          type: 'challenge',
          targetId: 'ch-count-elements',
          skillCategory: 'Arrays & Collections',
          difficulty: 'Intermediate',
          priority: 'medium',
          reason: 'Solidify parameter immutability and counting logic.',
        });
      }

      // Rule 3: High mastery detected -> Challenge with Advanced Algorithms
      if (mastery >= 80 && perf.skillId === 'skill-algorithms') {
        recommendations.push({
          id: 'rec-binary-search-adv',
          title: 'Advanced: Implement Binary Search O(log n)',
          type: 'challenge',
          targetId: 'ch-binary-search',
          skillCategory: 'Algorithms & Search',
          difficulty: 'Advanced',
          priority: 'medium',
          reason: `High mastery demonstrated in data structures (${mastery}%). Advance to logarithmic divide-and-conquer searching.`,
        });
      }
    }

    // Fallback recommendation if learner is starting fresh
    if (recommendations.length === 0) {
      recommendations.push({
        id: 'rec-default-start',
        title: 'Variables & The Principle of Immutability',
        type: 'lesson',
        targetId: 'les-101',
        skillCategory: 'Fundamentals',
        difficulty: 'Beginner',
        priority: 'high',
        reason: 'Recommended starting point for mastering clean variable declarations.',
      });
      recommendations.push({
        id: 'rec-default-challenge',
        title: 'Sum Two Numbers Challenge',
        type: 'challenge',
        targetId: 'ch-sum-two',
        skillCategory: 'Fundamentals',
        difficulty: 'Beginner',
        priority: 'high',
        reason: 'First milestone challenge to test basic parameter handling.',
      });
    }

    return recommendations;
  }
}
