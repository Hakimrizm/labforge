/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Terminal, ArrowRight, Github, Twitter, Linkedin, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { lang, t } = useLanguage();

  return (
    <footer className="w-full bg-[#080D1A] border-t border-white/5 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2 text-slate-100 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-md">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base tracking-tight font-sans">Lab<span className="text-cyan-400">Forge</span></span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300">v2.0</span>
            </div>
            
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {lang === 'id'
                ? 'Platform Pembelajaran Pemrograman Interaktif Full-Stack untuk Informind Fest Vol. II — Standar Clean Code.'
                : 'Full-Stack Interactive Programming Learning Platform designed for the Informind Fest Vol. II — Clean Code Standards.'}
            </p>

            <div className="flex items-center gap-3 text-slate-400">
              <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Product */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider font-mono">
              {lang === 'id' ? 'Produk' : 'Product'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('/coding-lab')} className="hover:text-cyan-400 transition-colors">{t('nav.smartLab')}</button></li>
              <li><button onClick={() => onNavigate('/ai-tutor')} className="hover:text-cyan-400 transition-colors">{t('nav.aiTutor')}</button></li>
              <li><button onClick={() => onNavigate('/analytics')} className="hover:text-cyan-400 transition-colors">{t('nav.analytics')}</button></li>
              <li><button onClick={() => onNavigate('/achievements')} className="hover:text-cyan-400 transition-colors">{t('nav.milestones')}</button></li>
              <li><button onClick={() => onNavigate('/learning-paths')} className="hover:text-cyan-400 transition-colors">{t('nav.curriculum')}</button></li>
            </ul>
          </div>

          {/* Column 2: Curriculum */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider font-mono">
              {lang === 'id' ? 'Kurikulum' : 'Curriculum'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('/learning-paths')} className="hover:text-cyan-400 transition-colors">Level 1 — Fundamentals</button></li>
              <li><button onClick={() => onNavigate('/learning-paths')} className="hover:text-cyan-400 transition-colors">Level 2 — Intermediate JS</button></li>
              <li><button onClick={() => onNavigate('/learning-paths')} className="hover:text-cyan-400 transition-colors">Level 3 — Advanced Async</button></li>
              <li><button onClick={() => onNavigate('/learning-paths')} className="hover:text-cyan-400 transition-colors">Level 4 — Algorithms</button></li>
              <li><button onClick={() => onNavigate('/instructor')} className="hover:text-cyan-400 transition-colors">{t('nav.instructor')}</button></li>
            </ul>
          </div>

          {/* Column 3: Governance */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider font-mono">
              {lang === 'id' ? 'Tata Kelola' : 'Governance'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-400">Sandbox Isolation Active</span></li>
              <li><span className="text-slate-400">Gemini 3.8 Flash SDK</span></li>
              <li><span className="text-slate-400">Zero-Secret Exposure</span></li>
              <li><button onClick={() => onNavigate('/admin')} className="hover:text-cyan-400 transition-colors">{t('nav.admin')}</button></li>
              <li><span className="text-slate-400">Informind Fest Vol. II</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono">
          <p>© 2026 LabForge Platform. {lang === 'id' ? 'Hak cipta dilindungi.' : 'All rights reserved.'}</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Framer Architectural Fidelity • Informind Fest Vol. II</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
