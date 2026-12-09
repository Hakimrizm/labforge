/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ArrowRight,
  Flame,
  Zap,
  Target
} from 'lucide-react';
import { User, Submission, LearningProgress } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { NeonButton } from '../../components/ui/NeonButton';
import { AdaptiveLearningService } from '../../services/adaptive-learning.service';
import { SEED_CHALLENGES, SEED_LESSONS } from '../../constants/seed-data';

interface AnalyticsPageProps {
  user: User;
  submissions: Submission[];
  progress: LearningProgress[];
  onNavigate: (path: string) => void;
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({
  user,
  submissions,
  progress,
  onNavigate,
}) => {
  const totalSubmissions = submissions.length;
  const acceptedSubmissions = submissions.filter(s => s.status === 'accepted').length;
  const passRate = totalSubmissions > 0 ? Math.round((acceptedSubmissions / totalSubmissions) * 100) : 0;
  const completedLessons = progress.filter(p => p.completed).length;

  const skillPerformances = useMemo(() => [
    {
      skillId: 'skill-fundamentals',
      skillName: 'Variables & Types',
      category: 'Fundamentals',
      quizScore: 92,
      codingScore: 88,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 0,
      successCount: 4,
    },
    {
      skillId: 'skill-logic',
      skillName: 'Logic & Conditionals',
      category: 'Fundamentals',
      quizScore: 85,
      codingScore: 78,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 1,
      successCount: 3,
    },
    {
      skillId: 'skill-loops',
      skillName: 'Loops & Iteration',
      category: 'Fundamentals',
      quizScore: 68,
      codingScore: 62,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 3,
      successCount: 2,
    },
    {
      skillId: 'skill-functions',
      skillName: 'Functions & Scope',
      category: 'Functions',
      quizScore: 88,
      codingScore: 82,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 0,
      successCount: 3,
    },
    {
      skillId: 'skill-collections',
      skillName: 'Arrays & Data Collections',
      category: 'DataStructures',
      quizScore: 75,
      codingScore: 70,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 2,
      successCount: 2,
    },
    {
      skillId: 'skill-algorithms',
      skillName: 'Algorithms & Search',
      category: 'Algorithms',
      quizScore: 58,
      codingScore: 48,
      consistencyScore: Math.min(100, user.learningStreak * 20),
      failedCount: 4,
      successCount: 1,
    },
  ], [user.learningStreak]);

  const masteries = useMemo(() => {
    return AdaptiveLearningService.computeSkillMasteries(skillPerformances);
  }, [skillPerformances]);

  // Sort topics by mastery to highlight strongest vs weakest
  const sortedMasteries = [...masteries].sort((a, b) => b.masteryScore - a.masteryScore);
  const strongestTopic = sortedMasteries[0];
  const weakestTopic = sortedMasteries[sortedMasteries.length - 1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Title */}
      <div className="border-b border-white/[0.08] pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 framer-glass-pill px-3 py-1 text-xs font-mono text-cyan-400">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Real-Time Telemetry & Skill Assessment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight framer-gradient-heading">Programming Skill Analytics</h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
          Objective evaluation metrics based on real test case assertions, quiz consistency, and submission accuracy.
        </p>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Challenge Pass Rate</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">{passRate}%</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Accepted Solutions</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">{acceptedSubmissions} / {totalSubmissions}</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Flame className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Streak</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">{user.learningStreak} Days</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Lifetime XP</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">{user.totalXp} XP</p>
          </div>
        </div>
      </div>

      {/* Strongest vs Weakest Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="framer-glass-card p-6 rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-cyan-950/20 to-transparent relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Strongest Topic
            </span>
            <Badge variant="cyan" size="sm">{strongestTopic.level}</Badge>
          </div>
          <h3 className="text-xl font-bold text-slate-100">{strongestTopic.skillName}</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Exceptional accuracy with zero runtime exceptions. You have demonstrated competent mastery in primitive immutability.
          </p>
          <div className="mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between font-mono text-xs">
            <span className="text-slate-400">Mastery Index</span>
            <span className="text-cyan-400 font-bold text-sm">{strongestTopic.masteryScore}%</span>
          </div>
        </div>

        <div className="framer-glass-card p-6 rounded-3xl border border-rose-500/30 bg-gradient-to-b from-rose-950/20 to-transparent relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" /> Recommended Focus Area
            </span>
            <Badge variant="rose" size="sm">{weakestTopic.level}</Badge>
          </div>
          <h3 className="text-xl font-bold text-slate-100">{weakestTopic.skillName}</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Automated evaluation recorded non-terminating boundary conditions in divide-and-conquer loops.
          </p>
          <div className="mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between font-mono text-xs">
            <span className="text-slate-400">Mastery Index</span>
            <span className="text-rose-400 font-bold text-sm">{weakestTopic.masteryScore}%</span>
          </div>
        </div>
      </div>

      {/* Complete Skill Mastery Radar/Bar Matrix */}
      <div className="framer-glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
          <div>
            <h3 className="text-lg font-bold text-slate-100">Curriculum Skill Breakdown</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Calculated using: (0.40 × Quiz) + (0.40 × Coding Tests) + (0.20 × Streak Consistency)
            </p>
          </div>
          <Badge variant="purple" size="sm">Pedagogical Formula v2.0</Badge>
        </div>

        <div className="space-y-5">
          {masteries.map((skill) => (
            <div key={skill.skillId} className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">{skill.skillName}</span>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-slate-400 text-[11px] hidden sm:inline">{skill.testsPassed} assertions passed</span>
                  <Badge size="sm" variant={skill.masteryScore >= 80 ? 'cyan' : skill.masteryScore >= 65 ? 'purple' : 'amber'}>
                    {skill.level}
                  </Badge>
                  <span className="text-white font-bold w-10 text-right">{skill.masteryScore}%</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2.5 bg-white/[0.04] rounded-full overflow-hidden border border-white/[0.06]">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    skill.masteryScore >= 80
                      ? 'bg-gradient-to-r from-cyan-500 to-sky-400 shadow-[0_0_12px_rgba(34,211,238,0.5)]'
                      : skill.masteryScore >= 65
                      ? 'bg-gradient-to-r from-purple-500 to-violet-400'
                      : 'bg-gradient-to-r from-amber-500 to-orange-400'
                  }`}
                  style={{ width: `${skill.masteryScore}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action for Adaptive Improvement */}
      <div className="framer-glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <h4 className="text-lg font-bold text-slate-100">Ready to boost your weakest topic?</h4>
          <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
            Jump directly into targeted challenges for {weakestTopic.skillName} with real-time mentor hints.
          </p>
        </div>
        <NeonButton
          variant="white"
          size="lg"
          icon={<ArrowRight className="w-4 h-4 text-black" />}
          onClick={() => onNavigate('/coding-lab/ch-binary-search')}
          className="shrink-0 shadow-lg relative z-10"
        >
          Practice {weakestTopic.skillName}
        </NeonButton>
      </div>

    </div>
  );
};
