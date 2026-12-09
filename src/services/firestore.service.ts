/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { User, Submission, LearningProgress, Enrollment, Challenge, UserRole } from '../types';

export class FirestoreService {
  /**
   * Sync or fetch user profile from Firestore
   */
  public static async syncUserProfile(firebaseUser: {
    uid: string;
    displayName: string | null;
    email: string | null;
    photoURL: string | null;
  }): Promise<User> {
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    try {
      const snap = await getDoc(userDocRef);
      const isBootstrapAdmin = firebaseUser.email === 'nathaniatale@gmail.com';

      if (!snap.exists()) {
        const newUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Clean Code Scholar',
          email: firebaseUser.email || '',
          role: isBootstrapAdmin ? 'admin' : 'student',
          totalXp: 150,
          level: 1,
          learningStreak: 1,
          avatarUrl: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
          createdAt: new Date().toISOString(),
          lastActiveAt: new Date().toISOString(),
        };
        await setDoc(userDocRef, newUser);
        return newUser;
      } else {
        const existingData = snap.data() as User;
        const updatedRole: UserRole = isBootstrapAdmin ? 'admin' : (existingData.role || 'student');
        
        const updatedUser: User = {
          ...existingData,
          role: updatedRole,
          name: firebaseUser.displayName || existingData.name,
          email: firebaseUser.email || existingData.email,
          avatarUrl: firebaseUser.photoURL || existingData.avatarUrl,
          lastActiveAt: new Date().toISOString(),
        };
        
        await updateDoc(userDocRef, {
          role: updatedRole,
          lastActiveAt: new Date().toISOString(),
          avatarUrl: updatedUser.avatarUrl,
        });
        return updatedUser;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
      throw error;
    }
  }

  /**
   * Update user gamification stats (XP, Level, Streak)
   */
  public static async updateUserStats(userId: string, stats: { totalXp: number; level: number; learningStreak?: number }): Promise<void> {
    const userDocRef = doc(db, 'users', userId);
    try {
      await updateDoc(userDocRef, {
        totalXp: stats.totalXp,
        level: stats.level,
        ...(stats.learningStreak !== undefined ? { learningStreak: stats.learningStreak } : {}),
        lastActiveAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${userId}`);
    }
  }

  /**
   * Update user role (Admin feature)
   */
  public static async updateUserRole(userId: string, role: UserRole): Promise<void> {
    const userDocRef = doc(db, 'users', userId);
    try {
      await updateDoc(userDocRef, { role, lastActiveAt: new Date().toISOString() });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${userId}`);
    }
  }

  /**
   * Fetch all real registered users (for Admin dashboard)
   */
  public static async getAllUsers(): Promise<User[]> {
    const colRef = collection(db, 'users');
    try {
      const snap = await getDocs(colRef);
      return snap.docs.map(d => d.data() as User);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'users');
      return [];
    }
  }

  /**
   * Save a real code execution submission
   */
  public static async saveSubmission(submission: Submission): Promise<void> {
    const subDocRef = doc(db, 'submissions', submission.id);
    try {
      await setDoc(subDocRef, {
        id: submission.id,
        userId: submission.userId,
        challengeId: submission.challengeId,
        code: submission.sourceCode,
        language: 'javascript',
        status: submission.status,
        testsPassed: submission.passedTests,
        totalTests: submission.totalTests,
        executionTimeMs: submission.runtimeMs,
        score: submission.score,
        createdAt: submission.submittedAt,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `submissions/${submission.id}`);
    }
  }

  /**
   * Fetch user submissions
   */
  public static async getUserSubmissions(userId: string): Promise<Submission[]> {
    const colRef = collection(db, 'submissions');
    const q = query(colRef, where('userId', '==', userId));
    try {
      const snap = await getDocs(q);
      return snap.docs.map(d => {
        const data = d.data();
        return {
          id: data.id,
          userId: data.userId,
          challengeId: data.challengeId,
          sourceCode: data.code,
          status: data.status,
          passedTests: data.testsPassed,
          totalTests: data.totalTests,
          runtimeMs: data.executionTimeMs,
          score: data.score,
          submittedAt: data.createdAt,
          testResults: [],
        } as Submission;
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'submissions');
      return [];
    }
  }

  /**
   * Save or update lesson completion progress
   */
  public static async saveLessonProgress(userId: string, lessonId: string, score: number): Promise<LearningProgress> {
    const docId = `${userId}_${lessonId}`;
    const progDocRef = doc(db, 'progress', docId);
    const progressItem: LearningProgress = {
      id: docId,
      userId,
      lessonId,
      completed: true,
      completedAt: new Date().toISOString(),
      score,
    };

    try {
      await setDoc(progDocRef, {
        id: docId,
        userId,
        lessonId,
        completed: true,
        quizScore: score,
        completedAt: progressItem.completedAt,
      });
      return progressItem;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `progress/${docId}`);
      return progressItem;
    }
  }

  /**
   * Fetch user progress
   */
  public static async getUserProgress(userId: string): Promise<LearningProgress[]> {
    const colRef = collection(db, 'progress');
    const q = query(colRef, where('userId', '==', userId));
    try {
      const snap = await getDocs(q);
      return snap.docs.map(d => {
        const data = d.data();
        return {
          id: data.id,
          userId: data.userId,
          lessonId: data.lessonId,
          completed: data.completed,
          completedAt: data.completedAt,
          score: data.quizScore || 100,
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'progress');
      return [];
    }
  }

  /**
   * Enroll in pathway
   */
  public static async enrollPath(userId: string, pathId: string): Promise<Enrollment> {
    const docId = `${userId}_${pathId}`;
    const enrDocRef = doc(db, 'enrollments', docId);
    const enrollmentItem: Enrollment = {
      id: docId,
      userId,
      learningPathId: pathId,
      enrolledAt: new Date().toISOString(),
      status: 'active',
      progressPercentage: 0,
    };

    try {
      await setDoc(enrDocRef, {
        id: docId,
        userId,
        learningPathId: pathId,
        enrolledAt: enrollmentItem.enrolledAt,
        progressPercentage: 0,
      });
      return enrollmentItem;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `enrollments/${docId}`);
      return enrollmentItem;
    }
  }

  /**
   * Fetch user enrollments
   */
  public static async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    const colRef = collection(db, 'enrollments');
    const q = query(colRef, where('userId', '==', userId));
    try {
      const snap = await getDocs(q);
      return snap.docs.map(d => {
        const data = d.data();
        return {
          id: data.id,
          userId: data.userId,
          learningPathId: data.learningPathId,
          enrolledAt: data.enrolledAt,
          status: 'active',
          progressPercentage: data.progressPercentage || 0,
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'enrollments');
      return [];
    }
  }

  /**
   * Save instructor challenge to Firestore
   */
  public static async saveChallenge(challenge: Challenge): Promise<void> {
    const chDocRef = doc(db, 'challenges', challenge.id);
    try {
      await setDoc(chDocRef, {
        id: challenge.id,
        title: challenge.title,
        slug: challenge.slug,
        description: challenge.description,
        difficulty: challenge.difficulty,
        category: challenge.category,
        starterCode: challenge.starterCode,
        authorId: auth.currentUser?.uid || 'instructor-system',
        published: true,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `challenges/${challenge.id}`);
    }
  }

  /**
   * Fetch custom challenges authored in Firestore
   */
  public static async getCustomChallenges(): Promise<Challenge[]> {
    const colRef = collection(db, 'challenges');
    try {
      const snap = await getDocs(colRef);
      return snap.docs.map(d => {
        const data = d.data();
        return {
          id: data.id,
          title: data.title,
          slug: data.slug || data.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          description: data.description,
          difficulty: data.difficulty,
          category: data.category || 'Instructor Lab',
          starterCode: data.starterCode,
          constraints: ['Execution timeout 2500ms'],
          examples: [],
          hints: ['Check boundary conditions carefully.'],
          testCases: [
            {
              id: `tc-${data.id}-1`,
              challengeId: data.id,
              name: 'Primary Assertion',
              input: '[1, 2]',
              expectedOutput: '3',
              isHidden: false,
              points: 50,
            },
            {
              id: `tc-${data.id}-2`,
              challengeId: data.id,
              name: 'Hidden Boundary Assertion',
              input: '[10, 20]',
              expectedOutput: '30',
              isHidden: true,
              points: 50,
            },
          ],
          published: true,
          tags: ['Custom', data.difficulty],
        } as Challenge;
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'challenges');
      return [];
    }
  }
}
