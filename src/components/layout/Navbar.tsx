/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Terminal, 
  Flame, 
  Zap, 
  Compass, 
  Code2, 
  Bot, 
  BarChart3, 
  Award, 
  ShieldCheck, 
  GraduationCap, 
  User as UserIcon,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  LogOut,
  Database
} from 'lucide-react';
import { User, UserRole } from '../../types';
import { StorageService } from '../../services/storage.service';
import { Badge } from '../ui/Badge';
import { useLanguage } from '../../context/LanguageContext';
import { auth } from '../../services/firebase';
import { signOut } from 'firebase/auth';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  currentUser: User;
  onUserChange: (user: User) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  currentUser,
  onUserChange,
  onOpenAuth,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRealFirebaseUser = Boolean(auth.currentUser);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setRoleMenuOpen(false);
      const studentUser = StorageService.switchRole('student');
      onUserChange(studentUser);
    } catch (err) {
      console.warn('Sign out error:', err);
    }
  };

  const handleRoleSwitch = (role: UserRole) => {
    const updated = StorageService.switchRole(role);
    onUserChange(updated);
    setRoleMenuOpen(false);
    if (role === 'instructor') onNavigate('/instructor');
    else if (role === 'admin') onNavigate('/admin');
    else onNavigate('/dashboard');
  };

  const navLinks = [
    { label: t('nav.home'), path: '/', icon: <Terminal className="w-4 h-4" /> },
    { label: t('nav.dashboard'), path: '/dashboard', icon: <Compass className="w-4 h-4" /> },
    { label: t('nav.curriculum'), path: '/learning-paths', icon: <GraduationCap className="w-4 h-4" /> },
    { label: t('nav.smartLab'), path: '/coding-lab', icon: <Code2 className="w-4 h-4" /> },
    { label: t('nav.aiTutor'), path: '/ai-tutor', icon: <Bot className="w-4 h-4" /> },
    { label: t('nav.analytics'), path: '/analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { label: t('nav.milestones'), path: '/achievements', icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Framer-Style Top Announcement Ribbon */}
      <div className="w-full bg-gradient-to-r from-cyan-950/60 via-[#0D1425] to-purple-950/60 border-b border-white/5 py-2 px-4 text-center text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-mono font-semibold border border-cyan-500/30">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            {t('ribbon.badge')}
          </span>
          <span className="hidden sm:inline text-slate-300">{t('ribbon.text')}</span>
          <button
            onClick={() => onNavigate('/learning-paths')}
            className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold underline underline-offset-4 ml-1 cursor-pointer transition-colors"
          >
            {t('ribbon.cta')} <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Floating Glass Navbar */}
      <header className="sticky top-3 z-50 w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="framer-glass-card rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between shadow-2xl transition-all duration-300">
          
          {/* Brand Logo with 3D-styled glow mark */}
          <div 
            onClick={() => onNavigate('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-all">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-tight text-base text-slate-100 font-sans">Lab<span className="text-cyan-400">Forge</span></span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded-md bg-white/10 text-slate-300 border border-white/10">v2.0</span>
              </div>
            </div>
          </div>

          {/* Center Navigation Links (Framer Style Pill Segment) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#080D1A]/60 p-1 rounded-xl border border-white/5">
            {navLinks.map((link) => {
              const isActive = link.path === '/' 
                ? currentPath === '/' 
                : currentPath === link.path || currentPath.startsWith(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => onNavigate(link.path)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white/10 text-white shadow-sm border border-white/15'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </button>
              );
            })}

            {currentUser.role === 'instructor' && (
              <button
                onClick={() => onNavigate('/instructor')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  currentPath.startsWith('/instructor')
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'text-purple-400 hover:bg-white/5'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t('nav.instructor')}</span>
              </button>
            )}

            {currentUser.role === 'admin' && (
              <button
                onClick={() => onNavigate('/admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  currentPath.startsWith('/admin')
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'text-amber-400 hover:bg-white/5'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t('nav.admin')}</span>
              </button>
            )}
          </nav>

          {/* Right Action Elements: Language Switcher, Streak, XP, Role Switcher & CTA */}
          <div className="flex items-center gap-2.5">
            
            {/* Language Switcher Pill (EN 🇬🇧 / ID 🇮🇩) */}
            <div className="flex items-center bg-[#080D1A]/80 p-0.5 rounded-full border border-white/10 shadow-inner">
              <button
                onClick={() => setLang('en')}
                title="English"
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>🇬🇧</span>
                <span className="font-mono text-[11px]">EN</span>
              </button>
              <button
                onClick={() => setLang('id')}
                title="Bahasa Indonesia"
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === 'id'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>🇮🇩</span>
                <span className="font-mono text-[11px]">ID</span>
              </button>
            </div>

            {/* Streak indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#080D1A]/60 border border-amber-500/30 text-amber-400 text-xs font-mono font-medium">
              <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{currentUser.learningStreak}{t('nav.streakDays')}</span>
            </div>

            {/* XP & Level Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#080D1A]/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium">
              <Zap className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
              <span>{t('nav.level')} {currentUser.level}</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300">{currentUser.totalXp} XP</span>
            </div>

            {/* Cloud Firestore Live Status or Sign In trigger */}
            {isRealFirebaseUser ? (
              <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t('nav.firestoreConnected')}</span>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 transition-colors cursor-pointer"
                title="Connect real Google / Firestore account"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('nav.signInReal')}</span>
              </button>
            )}

            {/* Role Switcher & User Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center gap-2 p-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-xs"
              >
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-white/10"
                />
                <div className="hidden md:block text-left pr-1">
                  <p className="font-semibold text-slate-200 text-xs leading-none">{currentUser.name}</p>
                  <p className="text-[10px] text-cyan-400 uppercase font-mono mt-0.5">{currentUser.role}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
              </button>

              {/* Role Switcher Menu */}
              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#0D1425] border border-white/10 rounded-3xl shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-2xl">
                  {/* Real Auth Action Banner */}
                  <div className="p-2 mb-2 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-purple-950/40 border border-cyan-500/30">
                    <button
                      onClick={() => {
                        setRoleMenuOpen(false);
                        onOpenAuth();
                      }}
                      className="w-full flex items-center justify-between text-left text-xs font-semibold text-cyan-200 hover:text-white transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                        <div>
                          <p>{t('nav.signInReal')}</p>
                          <p className="text-[10px] text-slate-400 font-normal">Cloud Firestore & Google</p>
                        </div>
                      </div>
                      <Badge size="sm" variant={isRealFirebaseUser ? 'emerald' : 'cyan'}>
                        {isRealFirebaseUser ? 'Connected' : 'Sync'}
                      </Badge>
                    </button>
                  </div>

                  <div className="px-3.5 py-2 border-b border-white/5 mb-1.5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-mono">{t('nav.currentPersona')}</p>
                      <p className="text-xs font-bold text-slate-100 capitalize">{currentUser.name} ({currentUser.role})</p>
                    </div>
                    {isRealFirebaseUser && (
                      <button
                        onClick={handleSignOut}
                        className="text-[11px] text-red-400 hover:text-red-300 font-medium flex items-center gap-1 cursor-pointer"
                        title={t('nav.signOut')}
                      >
                        <LogOut className="w-3 h-3" />
                        <span>{t('nav.signOut')}</span>
                      </button>
                    )}
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() => handleRoleSwitch('student')}
                      className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-medium transition-colors text-left ${
                        currentUser.role === 'student' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <UserIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                        <div>
                          <p className="font-semibold">{t('nav.studentMode')} (Alex)</p>
                          <p className="text-[10px] text-slate-400">{t('nav.studentDesc')}</p>
                        </div>
                      </div>
                      {currentUser.role === 'student' && <Badge size="sm" variant="cyan">{t('nav.active')}</Badge>}
                    </button>

                    <button
                      onClick={() => handleRoleSwitch('instructor')}
                      className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-medium transition-colors text-left ${
                        currentUser.role === 'instructor' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <p className="font-semibold">{t('nav.instructorMode')} (Dr. Elena)</p>
                          <p className="text-[10px] text-slate-400">{t('nav.instructorDesc')}</p>
                        </div>
                      </div>
                      {currentUser.role === 'instructor' && <Badge size="sm" variant="purple">{t('nav.active')}</Badge>}
                    </button>

                    <button
                      onClick={() => handleRoleSwitch('admin')}
                      className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-medium transition-colors text-left ${
                        currentUser.role === 'admin' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <p className="font-semibold">{t('nav.adminMode')} (Marcus)</p>
                          <p className="text-[10px] text-slate-400">{t('nav.adminDesc')}</p>
                        </div>
                      </div>
                      {currentUser.role === 'admin' && <Badge size="sm" variant="amber">{t('nav.active')}</Badge>}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Framer "Get for free / Launch Lab" Pill Button */}
            <button
              onClick={() => onNavigate('/coding-lab')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white text-slate-900 hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-[1.02] cursor-pointer"
            >
              <span>{t('nav.launchLab')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 bg-[#0D1425]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl space-y-2 animate-fade-in">
            {/* Language toggle for mobile */}
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5 mb-2">
              <span className="text-xs text-slate-400">Language / Bahasa:</span>
              <div className="flex items-center bg-[#080D1A] p-0.5 rounded-full border border-white/10">
                <button
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${lang === 'en' ? 'bg-white text-black' : 'text-slate-400'}`}
                >
                  🇬🇧 EN
                </button>
                <button
                  onClick={() => setLang('id')}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${lang === 'id' ? 'bg-white text-black' : 'text-slate-400'}`}
                >
                  🇮🇩 ID
                </button>
              </div>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-200 hover:bg-white/5 text-left"
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            ))}
            {currentUser.role === 'instructor' && (
              <button
                onClick={() => {
                  onNavigate('/instructor');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium text-purple-300 hover:bg-white/5 text-left"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t('nav.instructor')}</span>
              </button>
            )}
            {currentUser.role === 'admin' && (
              <button
                onClick={() => {
                  onNavigate('/admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium text-amber-300 hover:bg-white/5 text-left"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t('nav.admin')}</span>
              </button>
            )}
            {/* Real Auth button for mobile */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>{t('nav.signInReal')}</span>
              </div>
              <Badge size="sm" variant={isRealFirebaseUser ? 'emerald' : 'cyan'}>
                {isRealFirebaseUser ? 'Connected' : 'Firestore'}
              </Badge>
            </button>

            <div className="pt-2 border-t border-white/5 mt-2">
              <button
                onClick={() => {
                  onNavigate('/coding-lab');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-full text-xs font-semibold bg-white text-slate-900 text-center flex items-center justify-center gap-1.5"
              >
                <span>{t('nav.launchLab')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
