/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { 
  Flame, 
  Zap, 
  BookOpen, 
  Code2, 
  ArrowRight, 
  Award, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  Play
} from 'lucide-react';
import { User, Submission, LearningProgress, Enrollment } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { NeonButton } from '../../components/ui/NeonButton';
import { SEED_CHALLENGES, SEED_LESSONS, SEED_ACHIEVEMENTS } from '../../constants/seed-data';
import { AdaptiveLearningService } from '../../services/adaptive-learning.service';
import { GamificationService } from '../../services/gamification.service';
import { useLanguage } from '../../context/LanguageContext';

interface StudentDashboardProps {
  user: User;
  enrollments: Enrollment[];
  progress: LearningProgress[];
  submissions: Submission[];
  onNavigate: (path: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  enrollments,
  progress,
  submissions,
  onNavigate,
}) => {
  const { lang, t } = useLanguage();
  const completedLessonsCount = progress.filter(p => p.completed).length;
  const acceptedChallengesCount = new Set(
    submissions.filter(s => s.status === 'accepted').map(s => s.challengeId)
  ).size;

  const currentLevelBaseXp = GamificationService.getCurrentLevelBaseXp(user.level);
  const nextLevelXp = GamificationService.getNextLevelXp(user.level);
  const xpInCurrentLevel = Math.max(0, user.totalXp - currentLevelBaseXp);
  const xpNeededForLevel = Math.max(1, nextLevelXp - currentLevelBaseXp);
  const levelProgressPct = Math.min(100, Math.round((xpInCurrentLevel / xpNeededForLevel) * 100));

  // Compute Skill Masteries using the official formula
  const skillPerformances = useMemo(() => [
    {
      skillId: 'skill-fundamentals',
      skillName: 'Variables & Types',
      category: 'Fundamentals',
      quizScore: 90,
      codingScore: 85,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 0,
      successCount: 4,
    },
    {
      skillId: 'skill-logic',
      skillName: 'Logic & Conditionals',
      category: 'Fundamentals',
      quizScore: 80,
      codingScore: 75,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 1,
      successCount: 3,
    },
    {
      skillId: 'skill-loops',
      skillName: 'Loops & Iteration',
      category: 'Fundamentals',
      quizScore: 70,
      codingScore: 65,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 2,
      successCount: 2,
    },
    {
      skillId: 'skill-functions',
      skillName: 'Functions & Scope',
      category: 'Functions',
      quizScore: 85,
      codingScore: 80,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 0,
      successCount: 3,
    },
    {
      skillId: 'skill-algorithms',
      skillName: 'Algorithms & Search',
      category: 'Algorithms',
      quizScore: 60,
      codingScore: 50,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 3,
      successCount: 1,
    },
  ], [user.learningStreak]);

  const skillMasteries = useMemo(() => {
    return AdaptiveLearningService.computeSkillMasteries(skillPerformances);
  }, [skillPerformances]);

  const recommendations = useMemo(() => {
    return AdaptiveLearningService.generateRecommendations(skillPerformances);
  }, [skillPerformances]);

  // Find next unfinished lesson for Continue Learning
  const nextLesson = useMemo(() => {
    const completedSet = new Set(progress.filter(p => p.completed).map(p => p.lessonId));
    return SEED_LESSONS.find(l => !completedSet.has(l.id)) || SEED_LESSONS[0];
  }, [progress]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Greeting & Overview (Framer Glass Banner) */}
      <div className="framer-glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-48 bg-gradient-to-l from-cyan-500/10 via-purple-500/5 to-transparent pointer-events-none -z-10" />

        <div className="flex items-center gap-5">
          <img
            src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-xl"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {lang === 'id' ? `Selamat datang kembali, ${user.name}` : `Welcome back, ${user.name}`}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-mono font-semibold border border-cyan-500/30">
                {t('nav.level')} {user.level}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'id' 
                ? 'Aktif di jalur Level 1 & Level 2. Logika eksekusi tercatat dengan presisi tinggi!' 
                : 'Active in Level 1 & Level 2 tracks. High execution fidelity registered!'}
            </p>
          </div>
        </div>

        {/* Level Progression Bar */}
        <div className="min-w-[280px] bg-[#080D1A]/80 p-4 rounded-2xl border border-white/10 shadow-inner space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">{t('nav.level')} {user.level} Rank</span>
            <span className="text-cyan-400 font-bold">{user.totalXp} / {nextLevelXp} XP</span>
          </div>
          <div className="w-full h-2 bg-[#111A2E] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-700"
              style={{ width: `${levelProgressPct}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 font-mono text-right">{nextLevelXp - user.totalXp} XP {lang === 'id' ? 'menuju Level' : 'to Level'} {user.level + 1}</p>
        </div>
      </div>

      {/* KPI Stats Grid (Framer Bento Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="framer-glass-card rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Flame className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">{lang === 'id' ? 'Streak Harian' : 'Daily Streak'}</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">{user.learningStreak} {lang === 'id' ? 'Hari' : 'Days'}</p>
          </div>
        </div>

        <div className="framer-glass-card rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">{lang === 'id' ? 'Materi Selesai' : 'Lessons Cleared'}</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">{completedLessonsCount} / {SEED_LESSONS.length}</p>
          </div>
        </div>

        <div className="framer-glass-card rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">{lang === 'id' ? 'Tantangan Selesai' : 'Solved Challenges'}</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">{acceptedChallengesCount} / {SEED_CHALLENGES.length}</p>
          </div>
        </div>

        <div className="framer-glass-card rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-1 transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">{lang === 'id' ? 'Solusi Terkirim' : 'Submissions'}</p>
            <p className="text-2xl font-extrabold text-white font-mono mt-0.5">{submissions.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Continue Learning & Adaptive Recommendations */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Continue Learning Spotlight (Framer High-Impact Bento) */}
          <div className="framer-glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.15)] bg-gradient-to-r from-[#111A2E] to-[#0D1425]">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
                  {lang === 'id' ? 'Lanjutkan Sesi Belajar' : 'Resume Active Session'}
                </span>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/10 text-slate-300">{nextLesson.durationMinutes} mins</span>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold text-white">{nextLesson.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
                  {nextLesson.learningObjectives[0]}
                </p>
              </div>

              <button
                onClick={() => onNavigate(`/lessons/${nextLesson.id}`)}
                className="shrink-0 px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-xs hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>{lang === 'id' ? 'Buka Materi' : 'Resume Lesson'}</span>
              </button>
            </div>
          </div>

          {/* Adaptive Learning Recommendations */}
          <div className="framer-glass-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  {lang === 'id' ? 'Rekomendasi Adaptif' : 'Adaptive Recommendations'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {lang === 'id' 
                    ? 'Diresepkan secara algoritmik berdasarkan assertion pengujian dan konsistensi topik.' 
                    : 'Algorithmically prescribed based on failed assertions and topic consistency.'}
                </p>
              </div>
              <Badge variant="purple" size="sm">{lang === 'id' ? 'Mesin Adaptif' : 'Rule-Based Engine'}</Badge>
            </div>

            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-[#080D1A]/80 border border-white/5 hover:border-white/20 transition-all gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{rec.title}</span>
                      <Badge size="sm" variant={rec.type === 'challenge' ? 'cyan' : 'purple'}>
                        {rec.type}
                      </Badge>
                      <Badge size="sm" variant={rec.difficulty === 'Beginner' ? 'emerald' : 'blue'}>
                        {rec.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed italic">
                      "{rec.reason}"
                    </p>
                  </div>
                  
                  <button
                    onClick={() => {
                      if (rec.type === 'challenge') onNavigate(`/coding-lab/${rec.targetId}`);
                      else onNavigate(`/lessons/${rec.targetId}`);
                    }}
                    className="self-start sm:self-auto shrink-0 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Engage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div className="framer-glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              Recent Laboratory Activity
            </h3>
            <div className="space-y-2.5">
              {submissions.slice(0, 4).map((sub) => {
                const challenge = SEED_CHALLENGES.find(c => c.id === sub.challengeId);
                return (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#080D1A]/80 border border-white/5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${sub.status === 'accepted' ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]' : 'bg-rose-400'}`} />
                      <div>
                        <p className="font-semibold text-slate-100">{challenge?.title || sub.challengeId}</p>
                        <p className="text-[11px] text-slate-500 font-mono">{new Date(sub.submittedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-slate-400">{sub.runtimeMs}ms</span>
                      <Badge variant={sub.status === 'accepted' ? 'emerald' : 'rose'} size="sm">
                        {sub.status === 'accepted' ? 'Accepted' : 'Wrong Answer'}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Topic Mastery Radar & Badges */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Skill Mastery Breakdown */}
          <div className="framer-glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <h3 className="text-base font-bold text-white">Topic Mastery</h3>
              <Badge variant="cyan" size="sm">Formula 40/40/20</Badge>
            </div>
            
            <div className="space-y-4">
              {skillMasteries.map((skill) => (
                <div key={skill.skillId} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-300">{skill.skillName}</span>
                    <span className="font-mono text-cyan-400 font-bold">{skill.masteryScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#080D1A] rounded-full overflow-hidden border border-white/5">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        skill.masteryScore >= 80 ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' :
                        skill.masteryScore >= 65 ? 'bg-purple-400' : 'bg-amber-400'
                      }`}
                      style={{ width: `${skill.masteryScore}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>Rank: {skill.level}</span>
                    <span>{skill.testsPassed} Tests Cleared</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5">
              <button
                onClick={() => onNavigate('/analytics')}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Full Analytics Breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Achievements Preview */}
          <div className="framer-glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Recent Badges
              </h3>
              <button
                onClick={() => onNavigate('/achievements')}
                className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {SEED_ACHIEVEMENTS.slice(0, 4).map((ach) => (
                <div
                  key={ach.id}
                  className="p-3.5 rounded-2xl bg-[#080D1A]/80 border border-white/5 flex flex-col items-center text-center group hover:border-white/20 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-2">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-200 line-clamp-1">{ach.name}</span>
                  <span className="text-[10px] font-mono text-cyan-400 mt-0.5">+{ach.xpReward} XP</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
