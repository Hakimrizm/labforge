/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Filter, BookOpen, Clock, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { LearningPath, Enrollment } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { SEED_LEARNING_PATHS } from '../../constants/seed-data';

interface LearningPathsPageProps {
  enrollments: Enrollment[];
  onNavigate: (path: string) => void;
  onEnroll: (pathId: string) => void;
}

export const LearningPathsPage: React.FC<LearningPathsPageProps> = ({
  enrollments,
  onNavigate,
  onEnroll,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const filteredPaths = SEED_LEARNING_PATHS.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'all' || p.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    return matchesSearch && matchesDifficulty;
  });

  const getEnrollment = (pathId: string) => {
    return enrollments.find(e => e.learningPathId === pathId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner (Framer Style) */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full framer-glass-pill text-xs font-mono text-cyan-300">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Curriculum Roadmap</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Programming Learning Paths
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Four rigorous, sequential tiers of modern JavaScript and computational thinking. Choose your curriculum track and experiment with hands-on challenges.
        </p>

        {/* Filters and Search Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search pathways, concepts, algorithms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#080D1A]/90 border border-white/10 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 shadow-inner"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs text-slate-400 font-mono">Tier:</span>
            {['all', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-all cursor-pointer ${
                  selectedDifficulty === diff
                    ? 'bg-white text-slate-950 font-semibold shadow-md'
                    : 'text-slate-400 hover:text-white bg-white/5 border border-white/5'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pathways Grid (Framer Rounded-3xl Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredPaths.map((path) => {
          const enrollment = getEnrollment(path.id);
          const isEnrolled = !!enrollment;
          const progress = enrollment ? enrollment.progressPercentage : 0;

          return (
            <div
              key={path.id}
              className="framer-glass-card rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 space-y-6 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant={path.difficulty === 'Beginner' ? 'emerald' : path.difficulty === 'Intermediate' ? 'blue' : 'purple'}>
                    {path.difficulty}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{path.estimatedDuration}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight">{path.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{path.description}</p>

                {/* Objectives Checklist */}
                <div className="space-y-2 pt-2">
                  {path.learningObjectives.slice(0, 3).map((obj, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar if enrolled */}
                {isEnrolled && (
                  <div className="bg-[#080D1A]/80 p-3.5 rounded-2xl border border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-cyan-400 font-bold">{progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#111A2E] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-400 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-white/5 flex items-center justify-between">
                <div className="text-xs text-slate-400 font-mono">
                  <span>{path.modulesCount} Modules</span> • <span>{path.lessonsCount} Lessons</span>
                </div>

                <button
                  onClick={() => onNavigate(`/learning-paths/${path.id}`)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isEnrolled
                      ? 'bg-white/10 hover:bg-white/15 text-white'
                      : 'bg-white text-slate-950 hover:bg-slate-100 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                  }`}
                >
                  <span>{isEnrolled ? 'View Syllabus' : 'Explore & Enroll'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
