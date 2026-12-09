/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Sparkles, 
  Bot, 
  HelpCircle,
  Play
} from 'lucide-react';
import { Lesson } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { NeonButton } from '../../components/ui/NeonButton';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { SEED_LESSONS } from '../../constants/seed-data';

interface LessonDetailPageProps {
  lesson: Lesson;
  isCompleted: boolean;
  onMarkCompleted: (lessonId: string, score: number) => void;
  onNavigate: (path: string) => void;
  onAskAi: (snippet: string, title: string) => void;
}

export const LessonDetailPage: React.FC<LessonDetailPageProps> = ({
  lesson,
  isCompleted,
  onMarkCompleted,
  onNavigate,
  onAskAi,
}) => {
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Find previous and next lessons
  const currentIndex = SEED_LESSONS.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? SEED_LESSONS[currentIndex - 1] : null;
  const nextLesson = currentIndex < SEED_LESSONS.length - 1 ? SEED_LESSONS[currentIndex + 1] : null;

  const handleQuizSubmit = () => {
    if (selectedQuizAnswer === null) return;
    setQuizSubmitted(true);
    if (lesson.quiz && selectedQuizAnswer === lesson.quiz.correctIndex) {
      onMarkCompleted(lesson.id, 100);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
        <button
          onClick={() => onNavigate('/learning-paths')}
          className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-full framer-glass-pill"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Curriculum Outline</span>
        </button>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono framer-glass-pill px-3 py-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Completed</span>
            </div>
          ) : (
            <NeonButton
              size="sm"
              variant="outline"
              icon={<CheckCircle2 className="w-3.5 h-3.5" />}
              onClick={() => onMarkCompleted(lesson.id, 100)}
            >
              Mark Completed
            </NeonButton>
          )}

          {lesson.relatedChallengeId && (
            <NeonButton
              size="sm"
              variant="white"
              icon={<Code2 className="w-3.5 h-3.5" />}
              onClick={() => onNavigate(`/coding-lab/${lesson.relatedChallengeId}`)}
            >
              Coding Lab
            </NeonButton>
          )}
        </div>
      </div>

      {/* Lesson Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="cyan" size="sm">Lesson {currentIndex + 1}</Badge>
          <span className="text-xs font-mono text-slate-500">•</span>
          <span className="text-xs font-mono text-slate-400 framer-glass-pill px-2.5 py-0.5">{lesson.durationMinutes} Minutes Read</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight framer-gradient-heading">{lesson.title}</h1>
      </div>

      {/* Learning Objectives Box */}
      <div className="framer-glass-card p-6 rounded-3xl border border-white/10 space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          Core Pedagogical Objectives
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {lesson.learningObjectives.map((obj, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 bg-white/[0.02] p-3 rounded-2xl border border-white/[0.04]">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0 font-mono text-[10px]">
                {i + 1}
              </span>
              <span className="leading-relaxed">{obj}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Educational Content */}
      <div className="prose prose-invert max-w-none space-y-6 text-sm text-slate-300 leading-relaxed">
        <div className="whitespace-pre-line font-sans text-[15px] leading-relaxed text-slate-300">
          {lesson.content.trim()}
        </div>

        {/* Code Example Section */}
        {lesson.codeSnippet && (
          <div className="space-y-2 mt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Clean Code Architectural Example
              </span>
              <button
                onClick={() => onAskAi(lesson.codeSnippet, lesson.title)}
                className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:text-white font-medium framer-glass-pill px-2.5 py-1 transition-colors"
              >
                <Bot className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ask AI Tutor to Explain</span>
              </button>
            </div>
            <CodeBlock code={lesson.codeSnippet} language="javascript" />
          </div>
        )}

        {/* Key Takeaways */}
        {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
          <div className="framer-glass-card p-6 rounded-3xl border border-white/10 mt-8">
            <h4 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Key Clean Code Takeaways
            </h4>
            <ul className="space-y-2.5">
              {lesson.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Interactive Quiz / Knowledge Check */}
      {lesson.quiz && (
        <div className="framer-glass-card p-6 sm:p-8 rounded-3xl border border-white/10 mt-10 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Knowledge Checkpoint</h3>
          </div>

          <p className="text-base font-semibold text-slate-100">{lesson.quiz.question}</p>

          <div className="space-y-2.5 pt-1">
            {lesson.quiz.options.map((opt, idx) => {
              const isSelected = selectedQuizAnswer === idx;
              const isCorrect = idx === lesson.quiz?.correctIndex;
              let borderClass = 'border-white/[0.08] hover:border-white/20 bg-white/[0.02] text-slate-300';

              if (quizSubmitted) {
                if (isCorrect) borderClass = 'border-emerald-500/60 bg-emerald-950/20 text-emerald-300';
                else if (isSelected && !isCorrect) borderClass = 'border-rose-500/60 bg-rose-950/20 text-rose-300';
              } else if (isSelected) {
                borderClass = 'border-cyan-400/80 bg-cyan-950/30 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]';
              }

              return (
                <button
                  key={idx}
                  disabled={quizSubmitted}
                  onClick={() => setSelectedQuizAnswer(idx)}
                  className={`w-full text-left p-4 rounded-2xl border text-xs font-medium transition-all flex items-center justify-between ${borderClass}`}
                >
                  <span>{opt}</span>
                  {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between pt-2">
            {!quizSubmitted ? (
              <NeonButton
                size="md"
                variant="white"
                disabled={selectedQuizAnswer === null}
                onClick={handleQuizSubmit}
              >
                Submit Answer
              </NeonButton>
            ) : (
              <div className="space-y-1">
                <p className={`text-xs font-bold ${selectedQuizAnswer === lesson.quiz.correctIndex ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {selectedQuizAnswer === lesson.quiz.correctIndex ? 'Correct! +50 XP Awarded' : 'Incorrect. Review explanation below:'}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed italic">{lesson.quiz.explanation}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Connected Challenge Banner */}
      {lesson.relatedChallengeId && (
        <div className="framer-glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-1 relative z-10">
            <h4 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-cyan-400" />
              Solidify with Hands-On Laboratory
            </h4>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Apply this concept inside the Smart Coding Lab with automated test evaluation and real-time execution feedback.
            </p>
          </div>
          <NeonButton
            variant="white"
            size="lg"
            icon={<Play className="w-4 h-4 fill-black text-black" />}
            onClick={() => onNavigate(`/coding-lab/${lesson.relatedChallengeId}`)}
            className="shrink-0 shadow-lg relative z-10"
          >
            Launch Coding Lab
          </NeonButton>
        </div>
      )}

      {/* Footer Navigation (Previous / Next Lesson) */}
      <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
        {prevLesson ? (
          <button
            onClick={() => onNavigate(`/lessons/${prevLesson.id}`)}
            className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-white transition-colors framer-glass-pill px-4 py-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <div className="text-left">
              <p className="text-[10px] text-slate-500 uppercase font-mono">Previous</p>
              <p className="font-semibold text-slate-200">{prevLesson.title}</p>
            </div>
          </button>
        ) : <div />}

        {nextLesson && (
          <button
            onClick={() => onNavigate(`/lessons/${nextLesson.id}`)}
            className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-white transition-colors text-right framer-glass-pill px-4 py-2"
          >
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-mono">Next</p>
              <p className="font-semibold text-white">{nextLesson.title}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        )}
      </div>

    </div>
  );
};
