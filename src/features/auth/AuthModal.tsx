/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Lock, Mail, User as UserIcon, ShieldCheck, LogIn, Sparkles, CheckCircle2 } from 'lucide-react';
import { User, UserRole } from '../../types';
import { Modal } from '../../components/ui/Modal';
import { NeonButton } from '../../components/ui/NeonButton';
import { Badge } from '../../components/ui/Badge';
import { DEMO_USERS } from '../../constants/seed-data';
import { useToast } from '../../components/ui/Toast';
import { auth, googleProvider } from '../../services/firebase';
import { signInWithPopup } from 'firebase/auth';
import { FirestoreService } from '../../services/firestore.service';
import { useLanguage } from '../../context/LanguageContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const { t, lang } = useLanguage();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [isLoading, setIsLoading] = useState(false);

  // Google Login via real Firebase Auth + Firestore
  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      
      const realUser = await FirestoreService.syncUserProfile({
        uid: firebaseUser.uid,
        displayName: firebaseUser.displayName,
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
      });

      onLoginSuccess(realUser);
      showToast(
        lang === 'id' ? 'Login Berhasil' : 'Login Successful',
        lang === 'id' ? `Selamat datang, ${realUser.name}! Profil Firestore tersinkronisasi.` : `Welcome, ${realUser.name}! Real Firestore profile synced.`,
        'success'
      );
      onClose();
    } catch (error: any) {
      console.warn('Google sign-in error:', error);
      // If popup was blocked or closed, give helpful feedback
      showToast(
        lang === 'id' ? 'Login Dibatalkan' : 'Sign-In Cancelled',
        error?.message?.includes('popup-closed-by-user')
          ? (lang === 'id' ? 'Jendela popup Google ditutup.' : 'Google popup was closed.')
          : (lang === 'id' ? 'Gunakan form di bawah untuk membuat profil real Firestore.' : 'Use form below to create a real Firestore profile.'),
        'info'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Create real user in Firestore with custom name & role
  const handleCreateRealUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast(lang === 'id' ? 'Error Validasi' : 'Validation Error', 'Name is required.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const generatedUid = `user-${Date.now()}`;
      const isBootstrapAdmin = email === 'nathaniatale@gmail.com';
      const assignedRole: UserRole = isBootstrapAdmin ? 'admin' : role;

      const newUser: User = {
        id: generatedUid,
        name: name.trim(),
        email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@labforge.edu`,
        role: assignedRole,
        totalXp: 150,
        level: 1,
        learningStreak: 1,
        avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
        createdAt: new Date().toISOString(),
        lastActiveAt: new Date().toISOString(),
      };

      // Sync to real Firestore
      await FirestoreService.syncUserProfile({
        uid: generatedUid,
        displayName: newUser.name,
        email: newUser.email,
        photoURL: newUser.avatarUrl || null,
      });

      onLoginSuccess(newUser);
      showToast(
        lang === 'id' ? 'Profil Real Terdaftar' : 'Real Profile Registered',
        lang === 'id' ? `Akun "${newUser.name}" aktif di Cloud Firestore!` : `Account "${newUser.name}" is now live in Cloud Firestore!`,
        'success'
      );
      onClose();
    } catch (err: any) {
      showToast('Error', err?.message || 'Could not register user', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemo = (demoRole: UserRole) => {
    const demoUser = DEMO_USERS[demoRole];
    onLoginSuccess(demoUser);
    showToast(
      lang === 'id' ? 'Beralih ke Akun Demo' : 'Demo Persona Active',
      `${demoUser.name} (${demoRole})`,
      'info'
    );
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lang === 'id' ? 'Autentikasi Pengguna Real' : 'Real User Authentication'}
      description={lang === 'id' ? 'Hubungkan dengan Cloud Firestore & Firebase Auth.' : 'Connect with Cloud Firestore & Firebase Auth.'}
      maxWidth="md"
    >
      <div className="space-y-6">
        
        {/* Google Real Authentication */}
        <div className="space-y-3">
          <button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-2xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-[0_0_25px_rgba(255,255,255,0.2)] cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{lang === 'id' ? 'Masuk dengan Google (Real Firestore)' : 'Sign In with Google (Real Firestore)'}</span>
          </button>
          
          <div className="flex items-center gap-2 justify-center text-[11px] text-slate-400 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{lang === 'id' ? 'Database Cloud Firestore Terkoneksi' : 'Cloud Firestore Database Connected'}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-white/10 w-full" />
          <span className="bg-[#0B101D] px-3 text-[11px] font-mono text-slate-500 uppercase">
            {lang === 'id' ? 'atau daftar profil baru' : 'or create new profile'}
          </span>
        </div>

        {/* Real Profile Registration Form */}
        <form onSubmit={handleCreateRealUser} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {lang === 'id' ? 'Nama Lengkap' : 'Full Name'}
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                required
                placeholder="e.g. Nathania Tale"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-9 pr-3 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {lang === 'id' ? 'Alamat Email' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="developer@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-9 pr-3 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-400 font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {lang === 'id' ? 'Peran Awal' : 'Initial Role'}
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-[#080D1A] border border-white/10 rounded-2xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-400 text-xs"
            >
              <option value="student">{lang === 'id' ? 'Student (Siswa)' : 'Student (Learner)'}</option>
              <option value="instructor">{lang === 'id' ? 'Instructor (Instruktur)' : 'Instructor'}</option>
              <option value="admin">{lang === 'id' ? 'Admin (Administrator)' : 'Admin (Administrator)'}</option>
            </select>
          </div>

          <NeonButton
            type="submit"
            variant="cyan"
            size="md"
            isLoading={isLoading}
            className="w-full mt-2"
          >
            {lang === 'id' ? 'Simpan ke Cloud Firestore' : 'Save Real Profile to Firestore'}
          </NeonButton>
        </form>

        {/* Quick Demo Switcher */}
        <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
          <span className="text-[11px] font-mono uppercase text-slate-400 font-bold block">
            {lang === 'id' ? 'Mode Cepat Persona Demo' : 'Quick Demo Personas'}
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickDemo('student')}
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-cyan-500/20 border border-cyan-500/30 text-xs text-cyan-300 font-medium text-center transition-colors"
            >
              Student (Alex)
            </button>
            <button
              onClick={() => handleQuickDemo('instructor')}
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-purple-500/20 border border-purple-500/30 text-xs text-purple-300 font-medium text-center transition-colors"
            >
              Instructor (Elena)
            </button>
            <button
              onClick={() => handleQuickDemo('admin')}
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-amber-500/20 border border-amber-500/30 text-xs text-amber-300 font-medium text-center transition-colors"
            >
              Admin (Marcus)
            </button>
          </div>
        </div>

      </div>
    </Modal>
  );
};
