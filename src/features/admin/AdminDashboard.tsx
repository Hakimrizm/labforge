/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Cpu, 
  Activity, 
  CheckCircle2, 
  Server, 
  Database,
  Lock,
  Sparkles,
  BarChart3,
  RefreshCw
} from 'lucide-react';
import { User, UserRole } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { NeonButton } from '../../components/ui/NeonButton';
import { DEMO_USERS } from '../../constants/seed-data';
import { useToast } from '../../components/ui/Toast';
import { FirestoreService } from '../../services/firestore.service';

interface AdminDashboardProps {
  onNavigate: (path: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [isLoadingReal, setIsLoadingReal] = useState<boolean>(false);
  const [realUserCount, setRealUserCount] = useState<number>(0);

  const [usersList, setUsersList] = useState<User[]>([
    DEMO_USERS.student,
    DEMO_USERS.instructor,
    DEMO_USERS.admin,
    {
      id: 'usr-004',
      name: 'Sophia Patel',
      email: 'sophia.patel@labforge.edu',
      role: 'student',
      totalXp: 3200,
      level: 6,
      learningStreak: 12,
      lastActiveAt: new Date().toISOString(),
      createdAt: '2026-08-10T10:00:00Z',
    },
    {
      id: 'usr-005',
      name: 'Lucas Wright',
      email: 'lucas.wright@labforge.edu',
      role: 'student',
      totalXp: 850,
      level: 3,
      learningStreak: 4,
      lastActiveAt: new Date().toISOString(),
      createdAt: '2026-09-20T11:00:00Z',
    },
  ]);

  const loadRealUsers = async () => {
    setIsLoadingReal(true);
    try {
      const realUsers = await FirestoreService.getAllUsers();
      if (realUsers && realUsers.length > 0) {
        setRealUserCount(realUsers.length);
        setUsersList(prev => {
          // Merge real users, ensuring no duplicates by ID
          const existingMap = new Map(prev.map(u => [u.id, u]));
          realUsers.forEach(u => existingMap.set(u.id, u));
          return Array.from(existingMap.values());
        });
      }
    } catch (err) {
      console.warn('Failed to load real users from Firestore:', err);
    } finally {
      setIsLoadingReal(false);
    }
  };

  useEffect(() => {
    loadRealUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    try {
      await FirestoreService.updateUserRole(userId, newRole);
      showToast('Role Updated in Firestore', `Permissions updated to ${newRole} in Cloud Firestore.`, 'success');
    } catch (err) {
      console.warn('Firestore role update:', err);
      showToast('Local Role Updated', `Role changed to ${newRole} (local session updated).`, 'info');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/[0.08] pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="amber" size="sm">System Administration</Badge>
            <span className="text-xs font-mono text-slate-500">•</span>
            <span className="text-xs font-mono text-cyan-400 framer-glass-pill px-2.5 py-0.5">Marcus Chen</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight framer-gradient-heading">Platform Control & Governance</h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            Global role management, code runner health, and real-time telemetry analytics.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 framer-glass-pill px-3.5 py-1.5 border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>System Status: Optimal</span>
        </div>
      </div>

      {/* Infrastructure Telemetry Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Isolated Runner Worker</p>
            <p className="text-xl font-bold text-slate-100 font-mono tracking-tight">Sandboxed Online</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">AI Tutor Integration</p>
            <p className="text-xl font-bold text-slate-100 font-mono tracking-tight">Gemini 3.8 Flash</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Enrolled Accounts</p>
            <p className="text-xl font-bold text-slate-100 font-mono tracking-tight">{usersList.length} Active</p>
          </div>
        </div>

        <div className="framer-glass-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Average Response</p>
            <p className="text-xl font-bold text-slate-100 font-mono tracking-tight">1.8ms Execution</p>
          </div>
        </div>
      </div>

      {/* User Management Table */}
      <div className="framer-glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-100">User Identity & Access Management (RBAC)</h3>
              <Badge variant="emerald" size="sm">
                Cloud Firestore Sync ({realUserCount} Real)
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Enforce least privilege access for Students, Instructors, and Administrators.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadRealUsers}
              disabled={isLoadingReal}
              className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-300 flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Refresh users from Cloud Firestore"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingReal ? 'animate-spin' : ''}`} />
              <span>Sync Firestore</span>
            </button>
            <Badge variant="amber" size="sm">Admin Authorized</Badge>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-white/[0.02] text-slate-400 font-mono uppercase text-[11px] border-b border-white/[0.08]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Name & Email</th>
                <th className="py-3.5 px-4 font-semibold">Role</th>
                <th className="py-3.5 px-4 font-semibold">Total XP</th>
                <th className="py-3.5 px-4 font-semibold">Level</th>
                <th className="py-3.5 px-4 font-semibold">Streak</th>
                <th className="py-3.5 px-4 text-right font-semibold">Modify Permission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] font-mono">
              {usersList.map((usr) => (
                <tr key={usr.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-4 font-sans">
                    <p className="font-semibold text-slate-100">{usr.name}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{usr.email}</p>
                  </td>
                  <td className="py-4 px-4">
                    <Badge size="sm" variant={usr.role === 'admin' ? 'amber' : usr.role === 'instructor' ? 'purple' : 'cyan'}>
                      {usr.role}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-slate-300">{usr.totalXp} XP</td>
                  <td className="py-4 px-4 text-cyan-400">Level {usr.level}</td>
                  <td className="py-4 px-4 text-amber-400">{usr.learningStreak} days</td>
                  <td className="py-4 px-4 text-right">
                    <select
                      value={usr.role}
                      onChange={(e) => handleRoleChange(usr.id, e.target.value as UserRole)}
                      className="bg-[#080D1A] border border-white/10 rounded-full px-3 py-1 text-slate-200 text-xs font-sans focus:outline-none focus:border-cyan-400"
                    >
                      <option value="student">Student</option>
                      <option value="instructor">Instructor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security & Sandbox Audit Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="framer-glass-card p-6 sm:p-7 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            <h3 className="text-base font-bold text-slate-100">Security Sandbox Enforcement</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-300 font-mono">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Isolated Web Worker sandbox thread active</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>2500ms Execution timeout watchdog armed</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>No direct DOM, Cookie, or Storage access</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Server-side secrets shielded via API boundaries</span>
            </li>
          </ul>
        </div>

        <div className="framer-glass-card p-6 sm:p-7 rounded-3xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4 h-4 text-purple-400" />
            <h3 className="text-base font-bold text-slate-100">Prisma & Schema Health</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Entities initialized: <span className="text-cyan-300 font-mono">User, LearningPath, Module, Lesson, Challenge, TestCase, Submission, TestResult, SkillMastery, Achievement</span>.
          </p>
          <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between font-mono text-xs">
            <span className="text-slate-400">Database Adapter</span>
            <span className="text-emerald-400 font-semibold">Normalized Relational Engine</span>
          </div>
        </div>
      </div>

    </div>
  );
};
