/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Domain Types & Interfaces
 * Informind Fest Vol. II — Clean Code Competition
 */

export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  totalXp: number;
  level: number;
  learningStreak: number;
  lastActiveAt: string;
  createdAt: string;
}

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LearningPath {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: Difficulty;
  estimatedDuration: string;
  modulesCount: number;
  lessonsCount: number;
  category: string;
  published: boolean;
  learningObjectives: string[];
  prerequisites: string[];
}

export interface Module {
  id: string;
  learningPathId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  slug: string;
  order: number;
  durationMinutes: number;
  learningObjectives: string[];
  content: string; // Markdown / Structured text with explanation
  codeSnippet: string;
  keyTakeaways: string[];
  relatedChallengeId?: string;
  quiz?: Quiz;
  published: boolean;
}

export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningProgress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  score?: number;
}

export interface Enrollment {
  id: string;
  userId: string;
  learningPathId: string;
  enrolledAt: string;
  status: 'active' | 'completed';
  progressPercentage: number;
}

export interface TestCase {
  id: string;
  challengeId: string;
  name: string;
  input: string; // Serialized argument representation e.g. "[2, 5]"
  expectedOutput: string; // Serialized expected value e.g. "7"
  isHidden: boolean;
  points: number;
}

export interface Challenge {
  id: string;
  moduleId?: string;
  learningPathId?: string;
  title: string;
  slug: string;
  description: string;
  difficulty: Difficulty;
  category: string;
  starterCode: string;
  solutionCode?: string;
  constraints: string[];
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  hints: string[];
  testCases: TestCase[];
  published: boolean;
  tags: string[];
}

export type SubmissionStatus = 'accepted' | 'wrong_answer' | 'runtime_error' | 'time_limit_exceeded';

export interface TestResult {
  testCaseId: string;
  name: string;
  passed: boolean;
  actualOutput?: string;
  expectedOutput: string;
  input: string;
  executionTimeMs: number;
  errorMessage?: string;
  isHidden: boolean;
}

export interface Submission {
  id: string;
  userId: string;
  challengeId: string;
  sourceCode: string;
  status: SubmissionStatus;
  score: number; // 0 - 100
  passedTests: number;
  totalTests: number;
  runtimeMs: number;
  submittedAt: string;
  testResults: TestResult[];
}

export type MasteryCategory = 'Beginner' | 'Developing' | 'Competent' | 'Advanced';

export interface Skill {
  id: string;
  name: string;
  description: string;
  category: 'Fundamentals' | 'Functions' | 'DataStructures' | 'Async' | 'Algorithms';
}

export interface SkillMastery {
  skillId: string;
  skillName: string;
  category: string;
  masteryScore: number; // 0 - 100
  level: MasteryCategory;
  testsPassed: number;
  totalTests: number;
  lastAssessedAt: string;
}

export interface Recommendation {
  id: string;
  title: string;
  type: 'lesson' | 'challenge';
  targetId: string;
  reason: string;
  skillCategory: string;
  difficulty: Difficulty;
  priority: 'high' | 'medium' | 'low';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  category: 'milestone' | 'skill' | 'streak' | 'challenge';
  requirement: string;
}

export interface UserAchievement {
  achievementId: string;
  earnedAt: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  contextSnippet?: string;
  isStreaming?: boolean;
}

export interface AIConversation {
  id: string;
  title: string;
  createdAt: string;
  messages: AIMessage[];
}

export interface PlatformStats {
  totalLearners: number;
  totalSubmissions: number;
  activeChallenges: number;
  codePassRate: number;
  averageMastery: number;
}
