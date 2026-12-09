/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Award, 
  Terminal, 
  Compass, 
  Cpu, 
  Code2, 
  Brain, 
  Zap, 
  Flame, 
  Lock, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { User, UserAchievement, Achievement } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { SEED_ACHIEVEMENTS } from '../../constants/seed-data';
import { GamificationService } from '../../services/gamification.service';

interface AchievementsPageProps {
  user: User;
  userAchievements: UserAchievement[];
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  user,
  userAchievements,
}) => {
  const earnedSet = new Map<string, string>(
    userAchievements.map(ua => [ua.achievementId, ua.earnedAt])
  );

  const currentLevelBaseXp = GamificationService.getCurrentLevelBaseXp(user.level);
  const nextLevelXp = GamificationService.getNextLevelXp(user.level);
  const xpInLevel = Math.max(0, user.totalXp - currentLevelBaseXp);
  const levelTarget = Math.max(1, nextLevelXp - currentLevelBaseXp);
  const levelPct = Math.min(100, Math.round((xpInLevel / levelTarget) * 100));

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Code2': return <Code2 className="w-6 h-6" />;
      case 'Brain': return <Brain className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      default: return <Award className="w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="framer-glass-card p-6 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">Milestone Protocol</Badge>
            <span className="text-xs font-mono text-slate-500">•</span>
            <span className="text-xs font-mono text-cyan-400 font-semibold framer-glass-pill px-2.5 py-0.5">{userAchievements.length} of {SEED_ACHIEVEMENTS.length} Badges Unlocked</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight framer-gradient-heading">Achievements & Honor Badges</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Verified proof of algorithmic competency, clean coding discipline, and consistent daily practice.
          </p>
        </div>

        {/* Level Progression Display */}
        <div className="framer-glass-card p-6 rounded-2xl border border-white/10 shrink-0 min-w-[280px] space-y-3 bg-[#080D1A]/80 shadow-2xl relative z-10">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Current Rank</span>
            <span className="text-white font-bold text-sm">Level {user.level}</span>
          </div>
          <div className="w-full h-2.5 bg-white/[0.08] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              style={{ width: `${levelPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>{user.totalXp} XP</span>
            <span className="text-cyan-400">{nextLevelXp} Target</span>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SEED_ACHIEVEMENTS.map((ach) => {
          const isUnlocked = earnedSet.has(ach.id);
          const earnedDate = earnedSet.get(ach.id);

          return (
            <div
              key={ach.id}
              className={`framer-glass-card p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                isUnlocked
                  ? 'border-cyan-500/40 bg-gradient-to-b from-cyan-950/20 to-white/[0.02] shadow-[0_10px_30px_rgba(34,211,238,0.08)]'
                  : 'border-white/[0.06] bg-white/[0.01] opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                    isUnlocked
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                      : 'bg-white/[0.03] border-white/[0.08] text-slate-600'
                  }`}
                >
                  {isUnlocked ? getIcon(ach.icon) : <Lock className="w-6 h-6" />}
                </div>

                <div className="text-right">
                  <Badge variant={isUnlocked ? 'cyan' : 'slate'} size="sm">
                    +{ach.xpReward} XP
                  </Badge>
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                <h3 className={`text-base font-bold ${isUnlocked ? 'text-slate-100' : 'text-slate-400'}`}>
                  {ach.name}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-500">Requirement:</span>
                <span className="text-slate-400">{ach.requirement}</span>
              </div>

              {isUnlocked && earnedDate && (
                <div className="mt-2.5 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Unlocked on {new Date(earnedDate).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
