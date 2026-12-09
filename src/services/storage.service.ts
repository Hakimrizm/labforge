/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Storage Repository Service
 * Provides client persistence with in-memory fallback, initial seed hydration,
 * and standard CRUD interfaces for Users, Submissions, Enrollments, Progress, and AI Chats.
 */

import { User, Enrollment, LearningProgress, Submission, AIConversation, Challenge, UserAchievement } from '../types';
import { DEMO_USERS, SEED_CHALLENGES } from '../constants/seed-data';

const STORAGE_KEYS = {
  CURRENT_USER: 'labforge_current_user',
  ENROLLMENTS: 'labforge_enrollments',
  PROGRESS: 'labforge_progress',
  SUBMISSIONS: 'labforge_submissions',
  ACHIEVEMENTS: 'labforge_achievements',
  AI_CONVERSATIONS: 'labforge_ai_conversations',
  CUSTOM_CHALLENGES: 'labforge_custom_challenges',
  HAS_USED_AI: 'labforge_has_used_ai',
};

export class StorageService {
  /**
   * Safe localStorage accessor with SSR / In-Memory fallback
   */
  private static getItem<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (_) {
      return defaultValue;
    }
  }

  private static setItem<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage quota exceeded or unavailable:', e);
    }
  }

  // --- User Authentication & Session ---
  public static getCurrentUser(): User {
    const saved = this.getItem<User | null>(STORAGE_KEYS.CURRENT_USER, null);
    if (saved) return saved;
    // Default to Alex Vance (Student)
    const defaultUser = DEMO_USERS.student;
    this.setItem(STORAGE_KEYS.CURRENT_USER, defaultUser);
    return defaultUser;
  }

  public static setCurrentUser(user: User): void {
    this.setItem(STORAGE_KEYS.CURRENT_USER, user);
  }

  public static switchRole(role: 'student' | 'instructor' | 'admin'): User {
    const newUser = DEMO_USERS[role] || DEMO_USERS.student;
    this.setItem(STORAGE_KEYS.CURRENT_USER, newUser);
    return newUser;
  }

  // --- Enrollments ---
  public static getEnrollments(userId: string): Enrollment[] {
    const all = this.getItem<Enrollment[]>(STORAGE_KEYS.ENROLLMENTS, [
      {
        id: 'enr-1',
        userId: 'user-student-01',
        learningPathId: 'path-level-1',
        enrolledAt: '2026-09-02T10:00:00Z',
        status: 'active',
        progressPercentage: 66,
      },
      {
        id: 'enr-2',
        userId: 'user-student-01',
        learningPathId: 'path-level-2',
        enrolledAt: '2026-10-15T14:30:00Z',
        status: 'active',
        progressPercentage: 25,
      },
    ]);
    return all.filter(e => e.userId === userId);
  }

  public static enrollInPath(userId: string, pathId: string): Enrollment {
    const all = this.getItem<Enrollment[]>(STORAGE_KEYS.ENROLLMENTS, []);
    const existing = all.find(e => e.userId === userId && e.learningPathId === pathId);
    if (existing) return existing;

    const newEnrollment: Enrollment = {
      id: `enr-${Date.now()}`,
      userId,
      learningPathId: pathId,
      enrolledAt: new Date().toISOString(),
      status: 'active',
      progressPercentage: 0,
    };
    all.push(newEnrollment);
    this.setItem(STORAGE_KEYS.ENROLLMENTS, all);
    return newEnrollment;
  }

  // --- Lesson Progress ---
  public static getProgress(userId: string): LearningProgress[] {
    return this.getItem<LearningProgress[]>(STORAGE_KEYS.PROGRESS, [
      { id: 'prog-1', userId: 'user-student-01', lessonId: 'les-101', completed: true, completedAt: '2026-09-03T11:00:00Z' },
      { id: 'prog-2', userId: 'user-student-01', lessonId: 'les-102', completed: true, completedAt: '2026-09-05T15:20:00Z' },
    ]);
  }

  public static markLessonCompleted(userId: string, lessonId: string, score = 100): LearningProgress {
    const all = this.getItem<LearningProgress[]>(STORAGE_KEYS.PROGRESS, []);
    const existingIndex = all.findIndex(p => p.userId === userId && p.lessonId === lessonId);
    
    const record: LearningProgress = {
      id: existingIndex >= 0 ? all[existingIndex].id : `prog-${Date.now()}`,
      userId,
      lessonId,
      completed: true,
      completedAt: new Date().toISOString(),
      score,
    };

    if (existingIndex >= 0) {
      all[existingIndex] = record;
    } else {
      all.push(record);
    }

    this.setItem(STORAGE_KEYS.PROGRESS, all);
    return record;
  }

  // --- Submissions ---
  public static getSubmissions(userId: string): Submission[] {
    const all = this.getItem<Submission[]>(STORAGE_KEYS.SUBMISSIONS, [
      {
        id: 'sub-seed-1',
        userId: 'user-student-01',
        challengeId: 'ch-sum-two',
        sourceCode: `function sum(a, b) {\n  return a + b;\n}`,
        status: 'accepted',
        score: 100,
        passedTests: 4,
        totalTests: 4,
        runtimeMs: 12,
        submittedAt: '2026-09-04T16:20:00Z',
        testResults: [],
      },
      {
        id: 'sub-seed-2',
        userId: 'user-student-01',
        challengeId: 'ch-even-odd',
        sourceCode: `function isEven(n) {\n  return n % 2 === 0;\n}`,
        status: 'accepted',
        score: 100,
        passedTests: 4,
        totalTests: 4,
        runtimeMs: 9,
        submittedAt: '2026-09-06T12:00:00Z',
        testResults: [],
      },
    ]);
    return all.filter(s => s.userId === userId);
  }

  public static saveSubmission(submission: Submission): void {
    const all = this.getItem<Submission[]>(STORAGE_KEYS.SUBMISSIONS, []);
    all.unshift(submission); // newest first
    this.setItem(STORAGE_KEYS.SUBMISSIONS, all);
  }

  // --- Achievements ---
  public static getUserAchievements(userId: string): UserAchievement[] {
    return this.getItem<UserAchievement[]>(STORAGE_KEYS.ACHIEVEMENTS, [
      { achievementId: 'ach-first-step', earnedAt: '2026-09-04T16:20:00Z' },
      { achievementId: 'ach-code-explorer', earnedAt: '2026-09-02T10:00:00Z' },
    ]);
  }

  public static recordAchievement(userId: string, achievementId: string): void {
    const all = this.getItem<UserAchievement[]>(STORAGE_KEYS.ACHIEVEMENTS, []);
    if (!all.some(a => a.achievementId === achievementId)) {
      all.push({
        achievementId,
        earnedAt: new Date().toISOString(),
      });
      this.setItem(STORAGE_KEYS.ACHIEVEMENTS, all);
    }
  }

  // --- AI Conversations ---
  public static getAIConversations(): AIConversation[] {
    return this.getItem<AIConversation[]>(STORAGE_KEYS.AI_CONVERSATIONS, [
      {
        id: 'conv-default',
        title: 'JavaScript Closures & Lexical Scope',
        createdAt: '2026-11-08T14:00:00Z',
        messages: [
          {
            id: 'msg-1',
            role: 'assistant',
            content: "Hello Alex! I am your LabForge AI Tutor. I can help guide your thinking, explain compiler/runtime errors, and break down algorithms step-by-step. What concept or challenge would you like to explore today?",
            timestamp: '2026-11-08T14:00:00Z',
          },
        ],
      },
    ]);
  }

  public static saveAIConversations(conversations: AIConversation[]): void {
    this.setItem(STORAGE_KEYS.AI_CONVERSATIONS, conversations);
  }

  public static setHasUsedAiTutor(): void {
    this.setItem(STORAGE_KEYS.HAS_USED_AI, true);
  }

  public static getHasUsedAiTutor(): boolean {
    return this.getItem<boolean>(STORAGE_KEYS.HAS_USED_AI, false);
  }

  // --- Custom Challenges (Instructor Created) ---
  public static getAllChallenges(): Challenge[] {
    const custom = this.getItem<Challenge[]>(STORAGE_KEYS.CUSTOM_CHALLENGES, []);
    return [...SEED_CHALLENGES, ...custom];
  }

  public static saveCustomChallenge(challenge: Challenge): void {
    const custom = this.getItem<Challenge[]>(STORAGE_KEYS.CUSTOM_CHALLENGES, []);
    custom.push(challenge);
    this.setItem(STORAGE_KEYS.CUSTOM_CHALLENGES, custom);
  }
}
