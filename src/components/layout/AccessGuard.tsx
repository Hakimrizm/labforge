/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, ArrowLeft, GraduationCap, ShieldCheck, UserCheck, Lock } from 'lucide-react';
import { User, UserRole } from '../../types';
import { StorageService } from '../../services/storage.service';
import { NeonButton } from '../ui/NeonButton';
import { Badge } from '../ui/Badge';
import { useLanguage } from '../../context/LanguageContext';

interface AccessGuardProps {
  requiredRole: 'instructor' | 'admin';
  currentUser: User;
  onUserChange: (user: User) => void;
  onNavigate: (path: string) => void;
}

export const AccessGuard: React.FC<AccessGuardProps> = ({
  requiredRole,
  currentUser,
  onUserChange,
  onNavigate,
}) => {
  const { t } = useLanguage();

  const handleSwitchAndProceed = (targetRole: UserRole) => {
    const updatedUser = StorageService.switchRole(targetRole);
    onUserChange(updatedUser);
  };

  const isInstructorRequired = requiredRole === 'instructor';

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center">
      <div className="framer-glass-card p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        {/* Ambient subtle glow */}
        <div className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
          isInstructorRequired ? 'bg-purple-500/15' : 'bg-amber-500/15'
        }`} />

        <div className="relative z-10 space-y-6">
          <div className="flex justify-center">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xl ${
              isInstructorRequired
                ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
            }`}>
              <Lock className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-2">
            <Badge variant={isInstructorRequired ? 'purple' : 'amber'} size="md">
              {t('rbac.denied')}
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {isInstructorRequired ? t('rbac.instructorRequired') : t('rbac.adminRequired')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              {t('rbac.roleExplanation')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>{t('nav.currentPersona')}:</span>
            <span className="text-cyan-400 font-bold uppercase">{currentUser.name} ({currentUser.role})</span>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            {isInstructorRequired ? (
              <NeonButton
                variant="white"
                size="md"
                icon={<GraduationCap className="w-4 h-4 text-black" />}
                onClick={() => handleSwitchAndProceed('instructor')}
                className="w-full sm:w-auto shadow-lg"
              >
                {t('rbac.switchToInstructor')}
              </NeonButton>
            ) : (
              <NeonButton
                variant="white"
                size="md"
                icon={<ShieldCheck className="w-4 h-4 text-black" />}
                onClick={() => handleSwitchAndProceed('admin')}
                className="w-full sm:w-auto shadow-lg"
              >
                {t('rbac.switchToAdmin')}
              </NeonButton>
            )}

            <NeonButton
              variant="outline"
              size="md"
              icon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => onNavigate('/dashboard')}
              className="w-full sm:w-auto"
            >
              {t('rbac.backToDashboard')}
            </NeonButton>
          </div>
        </div>
      </div>
    </div>
  );
};
