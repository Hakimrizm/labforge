/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Code2, 
  BookOpen, 
  Users, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { Challenge, TestCase } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { NeonButton } from '../../components/ui/NeonButton';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../components/ui/Toast';
import { StorageService } from '../../services/storage.service';

interface InstructorDashboardProps {
  challenges: Challenge[];
  onAddChallenge: (challenge: Challenge) => void;
  onNavigate: (path: string) => void;
}

export const InstructorDashboard: React.FC<InstructorDashboardProps> = ({
  challenges,
  onAddChallenge,
  onNavigate,
}) => {
  const { showToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state for creating new coding challenge
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [starterCode, setStarterCode] = useState('function solution() {\n  // Code here\n}');
  const [testInput, setTestInput] = useState('[4, 6]');
  const [testOutput, setTestOutput] = useState('10');

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      showToast('Validation Error', 'Title and description are required.', 'error');
      return;
    }

    const newChallenge: Challenge = {
      id: `ch-custom-${Date.now()}`,
      title: title.trim(),
      slug: title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      description: description.trim(),
      difficulty,
      category: 'Instructor Lab',
      starterCode,
      constraints: ['Arguments are non-null', 'Execution must finish under 2000ms'],
      examples: [
        { input: `solution(${testInput.slice(1, -1)})`, output: testOutput, explanation: 'Standard test expectation' },
      ],
      hints: ['Carefully check edge conditions.'],
      testCases: [
        {
          id: `tc-cust-1-${Date.now()}`,
          challengeId: `ch-custom-${Date.now()}`,
          name: 'Primary Assertion',
          input: testInput,
          expectedOutput: testOutput,
          isHidden: false,
          points: 50,
        },
        {
          id: `tc-cust-2-${Date.now()}`,
          challengeId: `ch-custom-${Date.now()}`,
          name: 'Hidden Boundary Check',
          input: testInput,
          expectedOutput: testOutput,
          isHidden: true,
          points: 50,
        },
      ],
      published: true,
      tags: ['Custom', difficulty],
    };

    onAddChallenge(newChallenge);
    StorageService.saveCustomChallenge(newChallenge);
    showToast('Challenge Published', `"${title}" is now active in the Smart Coding Lab!`, 'success');

    // Reset
    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/[0.08] pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">Instructor Portal</Badge>
            <span className="text-xs font-mono text-slate-500">•</span>
            <span className="text-xs font-mono text-cyan-400 framer-glass-pill px-2.5 py-0.5">Dr. Elena Rostova</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight framer-gradient-heading">Curriculum & Laboratory Management</h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            Author coding challenges, configure isolated test assertions, and audit cohort performance with live telemetry.
          </p>
        </div>

        <NeonButton
          variant="white"
          size="lg"
          icon={<Plus className="w-4 h-4 text-black" />}
          onClick={() => setIsModalOpen(true)}
          className="shadow-lg"
        >
          Create Coding Challenge
        </NeonButton>
      </div>

      {/* Cohort Overview Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Cohort</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">142 Students</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Published Challenges</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">{challenges.length}</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Cohort Pass Rate</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">81.6%</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Avg Solve Duration</p>
            <p className="text-2xl font-bold text-slate-100 font-mono tracking-tight">14.2 mins</p>
          </div>
        </div>
      </div>

      {/* Challenge Management Table */}
      <div className="framer-glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
          <div>
            <h3 className="text-lg font-bold text-slate-100">Active Challenge Repository</h3>
            <p className="text-xs text-slate-400 mt-0.5">All published algorithmic exercises evaluated in the Smart Coding Lab.</p>
          </div>
          <Badge variant="cyan" size="sm">{challenges.length} Active</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-white/[0.02] text-slate-400 font-mono uppercase text-[11px] border-b border-white/[0.08]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Challenge Title</th>
                <th className="py-3.5 px-4 font-semibold">Difficulty</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Test Cases</th>
                <th className="py-3.5 px-4 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] font-mono">
              {challenges.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-4 font-sans font-semibold text-slate-100">{c.title}</td>
                  <td className="py-4 px-4">
                    <Badge size="sm" variant={c.difficulty === 'Beginner' ? 'emerald' : c.difficulty === 'Intermediate' ? 'blue' : 'purple'}>
                      {c.difficulty}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-slate-400">{c.category}</td>
                  <td className="py-4 px-4 text-cyan-400">{c.testCases.length} Assertions</td>
                  <td className="py-4 px-4 text-right">
                    <button
                      onClick={() => onNavigate(`/coding-lab/${c.id}`)}
                      className="px-3 py-1.5 rounded-full framer-glass-pill text-cyan-300 hover:text-white hover:border-cyan-400/50 transition-colors font-sans text-xs"
                    >
                      Test in Lab
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Create Challenge */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Author New Coding Challenge"
        description="Configure problem statement, starter template, and automated evaluation assertions."
        maxWidth="xl"
      >
        <form onSubmit={handleCreateChallenge} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1.5">Challenge Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Filter Prime Numbers"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-400/80 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-300 mb-1.5">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full bg-[#080D1A] border border-white/10 rounded-2xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-400/80 transition-colors"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1.5">Target Language</label>
              <input
                type="text"
                disabled
                value="JavaScript (ES2022)"
                className="w-full bg-white/[0.02] border border-white/[0.06] rounded-2xl px-4 py-2.5 text-slate-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1.5">Problem Description & Objectives</label>
            <textarea
              required
              rows={3}
              placeholder="Explain the functional requirements and return contract..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 text-slate-200 focus:outline-none focus:border-cyan-400/80 resize-none leading-relaxed transition-colors"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1.5">Starter Template Code</label>
            <textarea
              rows={3}
              value={starterCode}
              onChange={(e) => setStarterCode(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-3.5 font-mono text-cyan-300 focus:outline-none focus:border-cyan-400/80 resize-none transition-colors"
            />
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
            <span className="font-mono text-cyan-400 font-semibold block uppercase text-[11px] tracking-wider">Primary Test Assertion</span>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1 font-mono text-[11px]">Input Argument(s) JSON</label>
                <input
                  type="text"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder="e.g. [4, 6]"
                  className="w-full bg-[#080D1A] border border-white/10 rounded-xl px-3 py-2 font-mono text-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1 font-mono text-[11px]">Expected Output JSON</label>
                <input
                  type="text"
                  value={testOutput}
                  onChange={(e) => setTestOutput(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full bg-[#080D1A] border border-white/10 rounded-xl px-3 py-2 font-mono text-slate-200 text-xs"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/[0.08]">
            <NeonButton type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </NeonButton>
            <NeonButton type="submit" variant="white">
              Publish Challenge
            </NeonButton>
          </div>
        </form>
      </Modal>

    </div>
  );
};
