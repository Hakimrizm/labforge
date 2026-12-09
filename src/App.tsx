/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE — Full-Stack Interactive Programming Learning Platform
 * Informind Fest Vol. II — Clean Code Competition
 */

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  User, 
  Enrollment, 
  LearningProgress, 
  Submission, 
  UserAchievement, 
  Challenge 
} from './types';
import { StorageService } from './services/storage.service';
import { GamificationService } from './services/gamification.service';
import { ToastProvider, useToast } from './components/ui/Toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { auth } from './services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { FirestoreService } from './services/firestore.service';

// Pages
import { LandingPage } from './features/landing/LandingPage';
import { StudentDashboard } from './features/dashboard/StudentDashboard';
import { LearningPathsPage } from './features/learning-paths/LearningPathsPage';
import { LearningPathDetailPage } from './features/learning-paths/LearningPathDetailPage';
import { LessonDetailPage } from './features/lessons/LessonDetailPage';
import { CodingLabPage } from './features/coding-lab/CodingLabPage';
import { AiTutorPage } from './features/ai-tutor/AiTutorPage';
import { AnalyticsPage } from './features/analytics/AnalyticsPage';
import { AchievementsPage } from './features/achievements/AchievementsPage';
import { InstructorDashboard } from './features/instructor/InstructorDashboard';
import { AdminDashboard } from './features/admin/AdminDashboard';
import { AuthModal } from './features/auth/AuthModal';
import { AccessGuard } from './components/layout/AccessGuard';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

import { SEED_LEARNING_PATHS, SEED_LESSONS } from './constants/seed-data';

function MainApp() {
  const { showToast } = useToast();
  const { t } = useLanguage();

  const [currentUser, setCurrentUser] = useState<User>(() => StorageService.getCurrentUser());
  // Start on landing page by default or current URL pathname
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const p = window.location.pathname;
    return (!p || p === '') ? '/' : p;
  });
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => StorageService.getEnrollments(currentUser.id));
  const [progress, setProgress] = useState<LearningProgress[]>(() => StorageService.getProgress(currentUser.id));
  const [submissions, setSubmissions] = useState<Submission[]>(() => StorageService.getSubmissions(currentUser.id));
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>(() => StorageService.getUserAchievements(currentUser.id));
  const [challenges, setChallenges] = useState<Challenge[]>(() => StorageService.getAllChallenges());

  // AI Tutor Context passing
  const [aiSnippet, setAiSnippet] = useState<string>('');
  const [aiContextTitle, setAiContextTitle] = useState<string>('');
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  // Listen to real Firebase Authentication & sync with Cloud Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const realUser = await FirestoreService.syncUserProfile({
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL,
          });
          setCurrentUser(realUser);
          StorageService.setCurrentUser(realUser);

          // Fetch real user's remote data from Firestore
          const [cloudSubs, cloudEnrs, cloudProg, customChalls] = await Promise.all([
            FirestoreService.getUserSubmissions(realUser.id),
            FirestoreService.getUserEnrollments(realUser.id),
            FirestoreService.getUserProgress(realUser.id),
            FirestoreService.getCustomChallenges(),
          ]);

          if (cloudSubs && cloudSubs.length > 0) setSubmissions(cloudSubs);
          if (cloudEnrs && cloudEnrs.length > 0) setEnrollments(cloudEnrs);
          if (cloudProg && cloudProg.length > 0) setProgress(cloudProg);
          if (customChalls && customChalls.length > 0) {
            setChallenges(prev => {
              const map = new Map(prev.map(c => [c.id, c]));
              customChalls.forEach(c => map.set(c.id, c));
              return Array.from(map.values());
            });
          }
        } catch (err) {
          console.warn('Real user Firebase sync error:', err);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Sync state whenever user switches roles or user ID changes
  useEffect(() => {
    setEnrollments(StorageService.getEnrollments(currentUser.id));
    setProgress(StorageService.getProgress(currentUser.id));
    setSubmissions(StorageService.getSubmissions(currentUser.id));
    setUserAchievements(StorageService.getUserAchievements(currentUser.id));
  }, [currentUser.id, currentUser.role]);

  // Handle URL history state
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path && path !== '/') {
        setCurrentPath(path);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.history.pushState(null, '', path);
    } catch (_) {
      // safe fallback
    }
  };

  // Handle challenge submission persistence & gamification triggers
  const handleSaveSubmission = (submission: Submission) => {
    StorageService.saveSubmission(submission);
    setSubmissions((prev) => [submission, ...prev]);

    // Calculate XP
    const isFirstSolve = !submissions.some(s => s.challengeId === submission.challengeId && s.status === 'accepted');
    const xpResult = GamificationService.evaluateChallengeXp(
      submission.score,
      currentUser.learningStreak,
      isFirstSolve
    );

    const newTotalXp = currentUser.totalXp + xpResult.earnedXp;
    const newLevel = GamificationService.calculateLevel(newTotalXp);
    const hasLeveledUp = newLevel > currentUser.level;

    const updatedUser: User = {
      ...currentUser,
      totalXp: newTotalXp,
      level: newLevel,
    };
    setCurrentUser(updatedUser);
    StorageService.setCurrentUser(updatedUser);

    // Persist real submission and stats to Cloud Firestore if signed in
    if (auth.currentUser) {
      FirestoreService.saveSubmission(submission).catch(err => console.warn('Firestore submission sync:', err));
      FirestoreService.updateUserStats(currentUser.id, {
        totalXp: newTotalXp,
        level: newLevel,
        learningStreak: currentUser.learningStreak,
      }).catch(err => console.warn('Firestore user stats sync:', err));
    }

    showToast(`+${xpResult.earnedXp} XP Awarded`, `Base: ${xpResult.basePoints} XP • Streak Bonus: +${xpResult.streakBonus} XP`, 'xp');

    if (hasLeveledUp) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      showToast(`🎉 Level Up! You reached Level ${newLevel}!`, 'Keep forging clean code!', 'success');
    }

    // Check achievement triggers
    const newlyEarned = GamificationService.evaluateAchievements(
      updatedUser,
      userAchievements.map(ua => ua.achievementId),
      [submission, ...submissions],
      StorageService.getHasUsedAiTutor(),
      enrollments.length
    );

    if (newlyEarned.length > 0) {
      for (const ach of newlyEarned) {
        StorageService.recordAchievement(updatedUser.id, ach.id);
        setUserAchievements((prev) => [...prev, { achievementId: ach.id, earnedAt: new Date().toISOString() }]);
        showToast(`🏆 Badge Unlocked: ${ach.name}!`, ach.description, 'success');
      }
    }
  };

  // Handle lesson completion
  const handleMarkLessonCompleted = (lessonId: string, score = 100) => {
    const updatedRecord = StorageService.markLessonCompleted(currentUser.id, lessonId, score);
    setProgress((prev) => {
      const idx = prev.findIndex(p => p.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = updatedRecord;
        return copy;
      }
      return [...prev, updatedRecord];
    });

    // Award lesson completion XP
    const newTotalXp = currentUser.totalXp + 75;
    const newLevel = GamificationService.calculateLevel(newTotalXp);
    const updatedUser = { ...currentUser, totalXp: newTotalXp, level: newLevel };
    setCurrentUser(updatedUser);
    StorageService.setCurrentUser(updatedUser);

    // Persist to Cloud Firestore if signed in
    if (auth.currentUser) {
      FirestoreService.saveLessonProgress(currentUser.id, lessonId, score).catch(err => console.warn('Firestore lesson progress:', err));
      FirestoreService.updateUserStats(currentUser.id, {
        totalXp: newTotalXp,
        level: newLevel,
      }).catch(err => console.warn('Firestore user stats:', err));
    }

    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    showToast('Lesson Cleared! +75 XP', 'Great job! Concept registered in your knowledge graph.', 'success');
  };

  // Handle enrollment
  const handleEnroll = (pathId: string) => {
    const newEnr = StorageService.enrollInPath(currentUser.id, pathId);
    setEnrollments((prev) => {
      if (prev.some(e => e.learningPathId === pathId)) return prev;
      return [...prev, newEnr];
    });

    // Persist to Cloud Firestore if signed in
    if (auth.currentUser) {
      FirestoreService.enrollPath(currentUser.id, pathId).catch(err => console.warn('Firestore enroll path:', err));
    }

    showToast('Path Enrolled', 'You have started this curriculum track. Good luck!', 'info');
  };

  // Ask AI Tutor with code context
  const handleAskAi = (snippet: string, contextTitle: string) => {
    setAiSnippet(snippet);
    setAiContextTitle(contextTitle);
    handleNavigate('/ai-tutor');
  };

  // Route Resolver
  const renderContent = () => {
    if (currentPath === '/') {
      return <LandingPage onNavigate={handleNavigate} />;
    }

    if (currentPath === '/dashboard') {
      return (
        <StudentDashboard
          user={currentUser}
          enrollments={enrollments}
          progress={progress}
          submissions={submissions}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentPath === '/learning-paths') {
      return (
        <LearningPathsPage
          enrollments={enrollments}
          onNavigate={handleNavigate}
          onEnroll={handleEnroll}
        />
      );
    }

    if (currentPath.startsWith('/learning-paths/')) {
      const pathId = currentPath.split('/')[2];
      const targetPath = SEED_LEARNING_PATHS.find(p => p.id === pathId) || SEED_LEARNING_PATHS[0];
      const targetEnrollment = enrollments.find(e => e.learningPathId === targetPath.id);

      return (
        <LearningPathDetailPage
          path={targetPath}
          enrollment={targetEnrollment}
          progress={progress}
          onNavigate={handleNavigate}
          onEnroll={handleEnroll}
        />
      );
    }

    if (currentPath.startsWith('/lessons/')) {
      const lessonId = currentPath.split('/')[2];
      const targetLesson = SEED_LESSONS.find(l => l.id === lessonId) || SEED_LESSONS[0];
      const isCompleted = progress.some(p => p.lessonId === targetLesson.id && p.completed);

      return (
        <LessonDetailPage
          lesson={targetLesson}
          isCompleted={isCompleted}
          onMarkCompleted={handleMarkLessonCompleted}
          onNavigate={handleNavigate}
          onAskAi={handleAskAi}
        />
      );
    }

    if (currentPath.startsWith('/coding-lab')) {
      const parts = currentPath.split('/');
      const challengeId = parts[2] || challenges[0].id;

      return (
        <CodingLabPage
          challenges={challenges}
          selectedChallengeId={challengeId}
          onSelectChallenge={(id) => handleNavigate(`/coding-lab/${id}`)}
          onSaveSubmission={handleSaveSubmission}
          onAskAi={handleAskAi}
        />
      );
    }

    if (currentPath === '/ai-tutor') {
      return (
        <AiTutorPage
          initialCodeSnippet={aiSnippet}
          initialContextTitle={aiContextTitle}
        />
      );
    }

    if (currentPath === '/analytics') {
      return (
        <AnalyticsPage
          user={currentUser}
          submissions={submissions}
          progress={progress}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentPath === '/achievements') {
      return (
        <AchievementsPage
          user={currentUser}
          userAchievements={userAchievements}
        />
      );
    }

    if (currentPath.startsWith('/instructor')) {
      if (currentUser.role !== 'instructor' && currentUser.role !== 'admin') {
        return (
          <AccessGuard
            requiredRole="instructor"
            currentUser={currentUser}
            onUserChange={setCurrentUser}
            onNavigate={handleNavigate}
          />
        );
      }

      return (
        <InstructorDashboard
          challenges={challenges}
          onAddChallenge={(c) => {
            setChallenges(prev => [...prev, c]);
            if (auth.currentUser) {
              FirestoreService.saveChallenge(c).catch(err => console.warn('Firestore challenge save:', err));
            }
          }}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentPath.startsWith('/admin')) {
      if (currentUser.role !== 'admin') {
        return (
          <AccessGuard
            requiredRole="admin"
            currentUser={currentUser}
            onUserChange={setCurrentUser}
            onNavigate={handleNavigate}
          />
        );
      }

      return (
        <AdminDashboard
          onNavigate={handleNavigate}
        />
      );
    }

    // Default fallback
    return <LandingPage onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-[#080D1A] flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onUserChange={setCurrentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <main className="flex-1">
        {renderContent()}
      </main>

      {/* Show footer on standard content pages (not inside full-height coding-lab or ai-tutor) */}
      {!currentPath.startsWith('/coding-lab') && currentPath !== '/ai-tutor' && (
        <Footer onNavigate={handleNavigate} />
      )}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(u) => {
          setCurrentUser(u);
          StorageService.setCurrentUser(u);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <MainApp />
      </ToastProvider>
    </LanguageProvider>
  );
}
