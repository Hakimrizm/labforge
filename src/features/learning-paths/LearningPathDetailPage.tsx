/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Circle, 
  Clock, 
  BookOpen, 
  Code2, 
  Play, 
  ShieldCheck,
  Award
} from 'lucide-react';
import { LearningPath, Enrollment, LearningProgress } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { NeonButton } from '../../components/ui/NeonButton';
import { SEED_MODULES, SEED_LESSONS } from '../../constants/seed-data';

interface LearningPathDetailPageProps {
  path: LearningPath;
  enrollment?: Enrollment;
  progress: LearningProgress[];
  onNavigate: (path: string) => void;
  onEnroll: (pathId: string) => void;
}

export const LearningPathDetailPage: React.FC<LearningPathDetailPageProps> = ({
  path,
  enrollment,
  progress,
  onNavigate,
  onEnroll,
}) => {
  const isEnrolled = !!enrollment;
  const completedLessonIds = new Set(progress.filter(p => p.completed).map(p => p.lessonId));

  const pathModules = SEED_MODULES.filter(m => m.learningPathId === path.id);

  // If path doesn't have explicit module entries in mock, use default curriculum modules
  const displayModules = pathModules.length > 0 ? pathModules : [
    {
      id: `${path.id}-m1`,
      learningPathId: path.id,
      title: 'Core Principles & Architecture',
      description: 'Fundamental foundations and mental models.',
      order: 1,
      lessons: [],
    },
    {
      id: `${path.id}-m2`,
      learningPathId: path.id,
      title: 'Practical Application & Exercises',
      description: 'Hands-on laboratory challenges and patterns.',
      order: 2,
      lessons: [],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back button */}
      <button
        onClick={() => onNavigate('/learning-paths')}
        className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-full framer-glass-pill"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Pathways</span>
      </button>

      {/* Path Header Banner */}
      <div className="framer-glass-card p-6 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden">
        {/* Radial subtle ambient glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant={path.difficulty === 'Beginner' ? 'emerald' : path.difficulty === 'Intermediate' ? 'blue' : 'purple'}>
                {path.difficulty}
              </Badge>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 framer-glass-pill px-2.5 py-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>{path.estimatedDuration}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight framer-gradient-heading">{path.title}</h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">{path.description}</p>
          </div>

          {/* Enrollment / Action Box */}
          <div className="framer-glass-card p-6 rounded-2xl border border-white/10 shrink-0 min-w-[300px] space-y-4 bg-[#080D1A]/80 shadow-2xl">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Enrollment Status</span>
              <span className={isEnrolled ? 'text-emerald-400 font-bold flex items-center gap-1.5' : 'text-slate-400'}>
                {isEnrolled && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
                {isEnrolled ? 'Active Enrollee' : 'Not Enrolled'}
              </span>
            </div>

            {isEnrolled && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Overall Progress</span>
                  <span className="text-white font-bold">{enrollment.progressPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-white/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full transition-all duration-300"
                    style={{ width: `${enrollment.progressPercentage}%` }}
                  />
                </div>
              </div>
            )}

            <NeonButton
              variant={isEnrolled ? 'white' : 'white'}
              size="lg"
              icon={isEnrolled ? <Play className="w-4 h-4 fill-black" /> : <Award className="w-4 h-4 text-black" />}
              onClick={() => {
                if (!isEnrolled) onEnroll(path.id);
                onNavigate('/lessons/les-101');
              }}
              className="w-full shadow-lg"
            >
              {isEnrolled ? 'Continue Next Lesson' : 'Enroll in Pathway'}
            </NeonButton>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Modules & Lessons Syllabus List */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            Curriculum Syllabus
          </h2>

          <div className="space-y-4">
            {displayModules.map((mod, modIdx) => {
              const moduleLessons = SEED_LESSONS.filter(l => l.moduleId === mod.id);
              const lessonsToDisplay = moduleLessons.length > 0 ? moduleLessons : SEED_LESSONS.slice(modIdx * 2, modIdx * 2 + 2);

              return (
                <div key={mod.id} className="framer-glass-card p-6 rounded-3xl border border-white/10 space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                    <div>
                      <span className="text-[11px] font-mono text-cyan-400 uppercase font-semibold tracking-wider">Module {modIdx + 1}</span>
                      <h3 className="text-base font-bold text-slate-100 mt-0.5">{mod.title}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{mod.description}</p>
                    </div>
                  </div>

                  {/* Lessons in Module */}
                  <div className="space-y-2.5">
                    {lessonsToDisplay.map((lesson) => {
                      const isCompleted = completedLessonIds.has(lesson.id);
                      return (
                        <div
                          key={lesson.id}
                          onClick={() => onNavigate(`/lessons/${lesson.id}`)}
                          className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/40 hover:bg-white/[0.06] cursor-pointer transition-all duration-200 group"
                        >
                          <div className="flex items-center gap-3.5">
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-600 shrink-0 group-hover:text-cyan-400 transition-colors" />
                            )}
                            <div>
                              <p className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                                {lesson.title}
                              </p>
                              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                                {lesson.durationMinutes} mins • Interactive Laboratory
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {lesson.relatedChallengeId && (
                              <Badge size="sm" variant="cyan" icon={<Code2 className="w-3 h-3" />}>
                                Coding Challenge
                              </Badge>
                            )}
                            <NeonButton size="sm" variant="ghost" className="text-xs">
                              {isCompleted ? 'Review' : 'Open'}
                            </NeonButton>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Learning Objectives & Prerequisites Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="framer-glass-card p-6 rounded-3xl border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Pathway Objectives
            </h3>
            <ul className="space-y-3">
              {path.learningObjectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="framer-glass-card p-6 rounded-3xl border border-white/10 space-y-3">
            <h3 className="text-base font-bold text-slate-100">Prerequisites</h3>
            <ul className="space-y-2.5">
              {path.prerequisites.map((pre, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span>{pre}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};
