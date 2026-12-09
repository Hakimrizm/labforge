/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { 
  Play, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles, 
  Bot, 
  Lightbulb, 
  Terminal, 
  AlertTriangle,
  ChevronDown,
  Layers,
  History,
  Check,
  Zap,
  Code
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Challenge, Submission, TestCase } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { codeRunner, CodeRunnerExecutionResponse } from '../../services/code-runner.service';
import { useToast } from '../../components/ui/Toast';

interface CodingLabPageProps {
  challenges: Challenge[];
  selectedChallengeId?: string;
  onSelectChallenge: (id: string) => void;
  onSaveSubmission: (submission: Submission) => void;
  onAskAi: (snippet: string, title: string) => void;
}

export const CodingLabPage: React.FC<CodingLabPageProps> = ({
  challenges,
  selectedChallengeId,
  onSelectChallenge,
  onSaveSubmission,
  onAskAi,
}) => {
  const { showToast } = useToast();

  const activeChallenge = challenges.find(c => c.id === selectedChallengeId) || challenges[0];

  const [code, setCode] = useState<string>(activeChallenge.starterCode);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<CodeRunnerExecutionResponse | null>(null);
  const [activeTab, setActiveTab] = useState<'problem' | 'hints' | 'submissions'>('problem');
  const [activeTestTab, setActiveTestTab] = useState<number>(0);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [submissionHistory, setSubmissionHistory] = useState<Submission[]>([]);

  // Reset code when challenge changes
  useEffect(() => {
    setCode(activeChallenge.starterCode);
    setExecutionResult(null);
    setActiveTestTab(0);
    setRevealedHints(0);
  }, [activeChallenge.id]);

  const handleResetCode = () => {
    setCode(activeChallenge.starterCode);
    showToast('Code reset to starter template', '', 'info');
  };

  const handleRunTests = async () => {
    setIsRunning(true);
    try {
      const result = await codeRunner.runTests(code, activeChallenge.testCases);
      setExecutionResult(result);

      const submission: Submission = {
        id: `sub-${Date.now()}`,
        userId: 'current-user',
        challengeId: activeChallenge.id,
        sourceCode: code,
        status: result.status,
        score: result.score,
        passedTests: result.passedTests,
        totalTests: result.totalTests,
        runtimeMs: result.runtimeMs,
        submittedAt: new Date().toISOString(),
        testResults: result.testResults,
      };

      setSubmissionHistory((prev) => [submission, ...prev]);
      onSaveSubmission(submission);

      if (result.status === 'accepted') {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22D3EE', '#A78BFA', '#34D399'],
        });
        showToast('Accepted! All Test Cases Passed', `100% Score • ${result.runtimeMs}ms`, 'success');
      } else if (result.status === 'time_limit_exceeded') {
        showToast('Time Limit Exceeded (2500ms)', 'Check for infinite loops or non-terminating recursion.', 'error');
      } else {
        showToast('Evaluation Finished: Some Tests Failed', `${result.passedTests}/${result.totalTests} passed`, 'error');
      }
    } catch (err: any) {
      showToast('Execution Error', err?.message || 'Could not execute tests', 'error');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4.5rem)] overflow-hidden bg-[#080D1A] mt-2">
      
      {/* Top Laboratory Toolbar (Framer-style Glass Strip) */}
      <div className="h-14 border-b border-white/5 bg-[#080D1A]/90 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          {/* Challenge Selector */}
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-cyan-400" />
            <select
              value={activeChallenge.id}
              onChange={(e) => onSelectChallenge(e.target.value)}
              className="bg-white/5 border border-white/10 text-xs font-semibold text-slate-100 rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-400 cursor-pointer"
            >
              {challenges.map((c) => (
                <option key={c.id} value={c.id} className="bg-[#0D1425] text-slate-200">
                  {c.title} ({c.difficulty})
                </option>
              ))}
            </select>
          </div>

          <Badge variant={activeChallenge.difficulty === 'Beginner' ? 'emerald' : activeChallenge.difficulty === 'Intermediate' ? 'blue' : 'purple'} size="sm">
            {activeChallenge.difficulty}
          </Badge>

          <span className="text-xs font-mono text-slate-500 hidden sm:inline">•</span>
          <span className="text-xs font-mono text-slate-400 hidden sm:inline">{activeChallenge.category}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetCode}
            title="Reset code to starter template"
            className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            onClick={() => onAskAi(code, activeChallenge.title)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Tutor</span>
          </button>

          <button
            onClick={handleRunTests}
            disabled={isRunning}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-950 hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.25)] cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            <span>{isRunning ? 'Evaluating...' : 'Run Tests'}</span>
          </button>
        </div>
      </div>

      {/* Main 3-Pane Responsive Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Left Panel: Problem Specification / Hints / History */}
        <div className="lg:col-span-4 border-r border-white/5 bg-[#0D1425]/60 flex flex-col h-full overflow-hidden">
          
          {/* Tabs */}
          <div className="flex items-center border-b border-white/5 bg-[#080D1A]/80 px-3 text-xs">
            <button
              onClick={() => setActiveTab('problem')}
              className={`px-3.5 py-3 font-semibold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'problem' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('hints')}
              className={`px-3.5 py-3 font-semibold border-b-2 transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'hints' ? 'border-purple-400 text-purple-300' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Hints ({activeChallenge.hints.length})
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`px-3.5 py-3 font-semibold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'submissions' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              History ({submissionHistory.length})
            </button>
          </div>

          {/* Tab Content Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 text-xs text-slate-300 leading-relaxed">
            {activeTab === 'problem' && (
              <>
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white tracking-tight">{activeChallenge.title}</h2>
                  <p className="text-slate-300 leading-relaxed">{activeChallenge.description}</p>
                </div>

                {/* Examples */}
                <div className="space-y-3">
                  <h3 className="font-mono uppercase font-bold text-slate-400 tracking-wider text-[11px]">Examples</h3>
                  {activeChallenge.examples.map((ex, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-[#080D1A] border border-white/5 space-y-1.5 font-mono shadow-inner">
                      <div className="text-slate-400">
                        <span className="text-cyan-400">Input:</span> {ex.input}
                      </div>
                      <div className="text-slate-200">
                        <span className="text-emerald-400">Output:</span> {ex.output}
                      </div>
                      {ex.explanation && (
                        <div className="text-[11px] text-slate-500 italic mt-1 font-sans">
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-2">
                  <h3 className="font-mono uppercase font-bold text-slate-400 tracking-wider text-[11px]">Constraints</h3>
                  <ul className="space-y-1 list-disc list-inside text-slate-400 font-mono text-[11px]">
                    {activeChallenge.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {activeChallenge.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/5">
                      #{tag}
                    </span>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'hints' && (
              <div className="space-y-4">
                <p className="text-slate-400 leading-relaxed">
                  Progressive hints guide your algorithmic deduction without spoiling the complete solution.
                </p>
                {activeChallenge.hints.map((hint, i) => {
                  const isRevealed = i < revealedHints;
                  return (
                    <div key={i} className="p-4 rounded-2xl bg-[#080D1A] border border-white/5 space-y-2 shadow-inner">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-purple-400 font-semibold">Hint {i + 1}</span>
                        {!isRevealed && (
                          <button
                            onClick={() => setRevealedHints(i + 1)}
                            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
                          >
                            Reveal Hint
                          </button>
                        )}
                      </div>
                      {isRevealed ? (
                        <p className="text-xs text-slate-200 leading-relaxed">{hint}</p>
                      ) : (
                        <div className="h-4 bg-white/5 rounded animate-pulse" />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'submissions' && (
              <div className="space-y-3">
                {submissionHistory.length === 0 ? (
                  <p className="text-slate-500 italic text-center py-8">No submissions recorded for this challenge session yet.</p>
                ) : (
                  submissionHistory.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-3.5 rounded-2xl bg-[#080D1A] border border-white/5 flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge size="sm" variant={sub.status === 'accepted' ? 'emerald' : 'rose'}>
                            {sub.status === 'accepted' ? 'Accepted' : 'Failed'}
                          </Badge>
                          <span className="font-mono text-slate-300 font-bold">{sub.score}%</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono mt-1">
                          {new Date(sub.submittedAt).toLocaleTimeString()} • {sub.runtimeMs}ms
                        </p>
                      </div>
                      <button
                        onClick={() => setCode(sub.sourceCode)}
                        className="px-3 py-1 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 cursor-pointer"
                      >
                        Restore
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Center Panel: Code Editor */}
        <div className="lg:col-span-5 flex flex-col h-full bg-[#080D1A] border-r border-white/5 overflow-hidden">
          <div className="h-9 px-4 bg-[#080D1A] border-b border-white/5 flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-cyan-400 font-medium">solution.js</span>
            <span className="text-[11px] text-slate-500 font-mono">JavaScript (ES2022)</span>
          </div>

          <div className="flex-1 overflow-hidden relative">
            <Editor
              height="100%"
              defaultLanguage="javascript"
              language="javascript"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                fontFamily: "'Fira Code', monospace",
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                cursorBlinking: 'smooth',
                renderLineHighlight: 'all',
              }}
            />
          </div>
        </div>

        {/* Right / Bottom Panel: Test Case Results & Console */}
        <div className="lg:col-span-3 flex flex-col h-full bg-[#0D1425]/60 overflow-hidden">
          
          {/* Header */}
          <div className="h-9 px-4 bg-[#080D1A] border-b border-white/5 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5 font-mono">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Test Matrix
            </span>

            {executionResult && (
              <Badge
                size="sm"
                variant={executionResult.status === 'accepted' ? 'emerald' : 'rose'}
              >
                {executionResult.status === 'accepted' ? 'Accepted' : 'Failed'}
              </Badge>
            )}
          </div>

          {/* Test Tabs */}
          <div className="flex items-center gap-1 px-3 pt-2 border-b border-white/5 bg-[#080D1A] overflow-x-auto">
            {activeChallenge.testCases.map((tc, idx) => {
              const testResult = executionResult?.testResults.find(r => r.testCaseId === tc.id);
              const hasRun = !!testResult;

              return (
                <button
                  key={tc.id}
                  onClick={() => setActiveTestTab(idx)}
                  className={`px-3 py-1.5 rounded-t-xl text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTestTab === idx
                      ? 'bg-[#111A2E] text-white border-t border-x border-white/10'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {hasRun && (
                    testResult.passed ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <XCircle className="w-3 h-3 text-rose-400" />
                    )
                  )}
                  <span>Case {idx + 1}</span>
                  {tc.isHidden && <span className="text-[9px] text-slate-500">[Lock]</span>}
                </button>
              );
            })}
          </div>

          {/* Active Test Case Detail */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-mono">
            {(() => {
              const currentTc = activeChallenge.testCases[activeTestTab] || activeChallenge.testCases[0];
              const currentResult = executionResult?.testResults.find(r => r.testCaseId === currentTc.id);

              return (
                <div className="space-y-3.5">
                  <div>
                    <span className="text-slate-400 font-sans block mb-1">Input Arguments:</span>
                    <div className="p-3 rounded-xl bg-[#080D1A] border border-white/5 text-cyan-300 shadow-inner">
                      {currentTc.input}
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 font-sans block mb-1">Expected Output:</span>
                    <div className="p-3 rounded-xl bg-[#080D1A] border border-white/5 text-emerald-400 shadow-inner">
                      {currentTc.expectedOutput}
                    </div>
                  </div>

                  {currentResult && (
                    <div>
                      <span className="text-slate-400 font-sans block mb-1">Your Execution Output:</span>
                      <div className={`p-3 rounded-xl bg-[#080D1A] border shadow-inner ${
                        currentResult.passed ? 'border-emerald-500/40 text-emerald-300' : 'border-rose-500/40 text-rose-300'
                      }`}>
                        {currentResult.actualOutput}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                        <span>Runtime: {currentResult.executionTimeMs}ms</span>
                        <span>{currentResult.passed ? 'Assertion Satisfied' : 'Assertion Mismatch'}</span>
                      </div>
                    </div>
                  )}

                  {currentResult?.errorMessage && (
                    <div>
                      <span className="text-rose-400 font-sans block mb-1">Runtime Diagnostic:</span>
                      <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 text-rose-300 text-[11px] leading-relaxed">
                        {currentResult.errorMessage}
                      </div>
                    </div>
                  )}

                  {executionResult?.logs && executionResult.logs.length > 0 && (
                    <div className="pt-2 border-t border-white/5">
                      <span className="text-slate-400 font-sans block mb-1">Standard Console Output:</span>
                      <div className="p-3 rounded-xl bg-[#080D1A] border border-white/5 text-slate-300 text-[11px] max-h-28 overflow-y-auto">
                        {executionResult.logs.map((log, i) => (
                          <div key={i}>{log}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

        </div>

      </div>

    </div>
  );
};
