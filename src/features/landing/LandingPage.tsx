/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Terminal, 
  Code2, 
  Bot, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  Zap,
  Play,
  Layers,
  Cpu,
  Target,
  Flame,
  Check,
  Star,
  Compass
} from 'lucide-react';
import { NeonButton } from '../../components/ui/NeonButton';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { SEED_LEARNING_PATHS } from '../../constants/seed-data';
import { useLanguage } from '../../context/LanguageContext';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { t, lang } = useLanguage();
  const [activeShowcaseTab, setActiveShowcaseTab] = useState<'coding' | 'ai' | 'analytics'>('coding');

  const partnerLogos = [
    'Acme Corp',
    'Quantum',
    'Echo Valley',
    'PULSE',
    'APEX',
    'Celestial',
    'Google Cloud',
    'GitHub',
    'Informind Fest',
  ];

  const testimonials = [
    {
      name: 'Jamie Teller',
      handle: '@jamietechguru00',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      content: lang === 'id' 
        ? 'Platform ini benar-benar mengubah cara saya memahami algoritma. Code runner yang terisolasi menangkap edge case dalam milidetik.'
        : 'This platform has completely transformed how I learn algorithms. The isolated runner catches edge cases instantly without fake results.',
    },
    {
      name: 'Alex Rivera',
      handle: '@alexinnovates',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      content: lang === 'id'
        ? 'Tutor AI pedagogisnya luar biasa. Ia membimbing logika saya tanpa langsung membocorkan jawaban lengkap.'
        : 'The pedagogical AI tutor is incredible. It explains my off-by-one errors line-by-line without ruining the puzzle by dumping the full answer.',
    },
    {
      name: 'Morgan Lee',
      handle: '@morganleewhiz',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      content: lang === 'id'
        ? 'Standar Clean Code di platform ini mengubah gaya penulisan kode saya. Guard clauses dan immutability kini jadi kebiasaan saya.'
        : 'The Clean Code standards in Level 1 & 2 changed my code style forever. Guard clauses and immutability are now second nature to me.',
    },
    {
      name: 'Casey Jordan',
      handle: '@caseyj',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      content: lang === 'id'
        ? 'Saya kagum dengan kecepatan evaluasi pengujian. 4 test cases dievaluasi langsung di browser secara deterministik.'
        : 'I was amazed at how fast the test matrix executes. 4 test cases evaluated with millisecond fidelity right in my browser.',
    },
    {
      name: 'Taylor Kim',
      handle: '@taykimm',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
      content: lang === 'id'
        ? 'Formula penguasaan adaptifnya sangat akurat. Menyadari kelemahan saya pada batas loop dan memberi latihan terarah.'
        : 'The adaptive learning formula actually makes sense. It noticed I struggled with loop boundaries and gave me targeted practice right away.',
    },
    {
      name: 'Jordan Patels',
      handle: '@jpatelsdesign',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80',
      content: lang === 'id'
        ? 'Antarmuka laboratoriumnya terasa seperti developer tools nyata, bukan sekadar website kursus biasa. Menyenangkan digunakan tiap hari.'
        : 'The futuristic laboratory interface feels like real developer tooling rather than a generic course page. A joy to practice on every day.',
    },
  ];

  return (
    <div className="relative overflow-hidden selection:bg-cyan-500/30">
      
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-indigo-500/15 via-cyan-500/10 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Version 2.0 Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full framer-glass-pill text-xs font-mono font-medium text-slate-300 mb-8 shadow-sm hover:border-cyan-500/40 transition-colors">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="text-slate-200">{t('hero.badge')}</span>
          <span className="text-slate-500">|</span>
          <button onClick={() => onNavigate('/learning-paths')} className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold cursor-pointer">
            {t('hero.explore')} <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.08]">
          {t('hero.title1')}{' '}
          <span className="framer-gradient-heading">{t('hero.title2')}</span>.
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          {t('hero.subtitle')}
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('/dashboard')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-white text-slate-950 hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] cursor-pointer"
          >
            <span>{t('hero.startFree')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onNavigate('/coding-lab')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
          >
            <span>{t('nav.smartLab')}</span>
            <Play className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>

        {/* Hero Product Frame Showcase (Framer-style 3D Glass Mockup) */}
        <div className="mt-16 max-w-5xl mx-auto rounded-3xl framer-glass-card p-3 sm:p-5 shadow-2xl relative">
          
          {/* Floating Chip 1 (Top Left) */}
          <div className="hidden sm:flex items-center gap-2 absolute -top-4 -left-4 px-3.5 py-2 rounded-xl framer-glass-pill shadow-xl text-xs font-mono text-cyan-300 border border-cyan-500/30 animate-float">
            <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            <span>O(log n) Binary Search</span>
          </div>

          {/* Floating Chip 2 (Top Right) */}
          <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-4 px-3.5 py-2 rounded-xl framer-glass-pill shadow-xl text-xs font-mono text-emerald-300 border border-emerald-500/30 animate-float" style={{ animationDelay: '1.5s' }}>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>4/4 Tests Passed (1.2ms)</span>
          </div>

          {/* Window Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#080D1A]/80 rounded-t-2xl text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              <span className="ml-2 text-slate-300">labforge://binary-search.lab.js</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[11px]">Worker Sandbox</span>
              <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 text-[11px]">Gemini 3.8</span>
            </div>
          </div>

          {/* Window Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#080D1A] rounded-b-2xl p-4 sm:p-6 text-left">
            <div className="lg:col-span-7 font-mono text-xs sm:text-sm text-slate-200 leading-relaxed overflow-x-auto space-y-1">
              <div className="text-slate-500">// Clean Code: Divide and Conquer with O(log n) space-time bounds</div>
              <div><span className="text-purple-400">function</span> <span className="text-cyan-300">binarySearch</span>(arr, target) &#123;</div>
              <div className="pl-4 text-slate-400">let left = 0, right = arr.length - 1;</div>
              <div className="pl-4 text-slate-400">while (left &lt;= right) &#123;</div>
              <div className="pl-8 text-sky-300">const mid = Math.floor(left + (right - left) / 2);</div>
              <div className="pl-8 text-emerald-400">if (arr[mid] === target) return mid;</div>
              <div className="pl-8 text-slate-300">if (arr[mid] &lt; target) left = mid + 1;</div>
              <div className="pl-8 text-slate-300">else right = mid - 1;</div>
              <div className="pl-4 text-slate-400">&#125;</div>
              <div className="pl-4 text-rose-400">return -1; // Not found</div>
              <div>&#125;</div>
            </div>

            <div className="lg:col-span-5 bg-[#0D1425] rounded-xl p-4 border border-white/5 flex flex-col justify-between text-xs font-mono space-y-3">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-slate-400 font-sans font-semibold">Test Case Matrix</span>
                  <span className="text-emerald-400 font-bold">100% Passed</span>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="p-2 rounded-lg bg-[#111A2E] border border-emerald-500/20 text-slate-300 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Target in upper partition
                    </span>
                    <span className="text-slate-400 text-[11px]">1.1ms</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#111A2E] border border-emerald-500/20 text-slate-300 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Non-existent element
                    </span>
                    <span className="text-slate-400 text-[11px]">0.7ms</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#111A2E] border border-emerald-500/20 text-slate-300 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Single element boundary
                    </span>
                    <span className="text-slate-400 text-[11px]">0.5ms</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between font-sans">
                <span className="text-xs text-amber-400 font-mono font-medium flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-amber-400" /> +150 XP
                </span>
                <button
                  onClick={() => onNavigate('/coding-lab/ch-binary-search')}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  Launch Lab IDE <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PARTNER & ECOSYSTEM LOGO MARQUEE (Continuous Ticker) --- */}
      <section className="py-12 border-y border-white/5 bg-[#0D1425]/40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
            {t('hero.trustedBy')}
          </p>
        </div>
        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 py-2">
            {[...partnerLogos, ...partnerLogos].map((logo, index) => (
              <span
                key={index}
                className="text-slate-400 hover:text-slate-200 font-bold font-mono tracking-widest text-sm sm:text-base uppercase transition-colors"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURE BENTO GRID 1 ("Boost your productivity — A more effective way to track progress") --- */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="cyan" size="sm">{t('bento.tag')}</Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t('bento.heading')}
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            {t('bento.subheading')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div className="framer-glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">{t('bento.eco.title')}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {t('bento.eco.desc')}
              </p>
            </div>
            <button
              onClick={() => onNavigate('/coding-lab')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t('pricing.getStarted')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="framer-glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-5 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">{t('bento.goal.title')}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {t('bento.goal.desc')}
              </p>
            </div>
            <button
              onClick={() => onNavigate('/learning-paths')}
              className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t('pricing.getStarted')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 3 */}
          <div className="framer-glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">{t('bento.sandbox.title')}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {t('bento.sandbox.desc')}
              </p>
            </div>
            <button
              onClick={() => onNavigate('/coding-lab')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t('pricing.getStarted')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 4 */}
          <div className="framer-glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">{t('bento.mentor.title')}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {t('bento.mentor.desc')}
              </p>
            </div>
            <button
              onClick={() => onNavigate('/ai-tutor')}
              className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t('pricing.getStarted')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* --- FEATURE SHOWCASE 2 ("Everything you need — Streamlined for easy management") --- */}
      <section className="py-20 bg-[#0D1425]/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="purple" size="sm">Everything you need</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Streamlined for easy management
            </h2>
            <p className="text-slate-400 text-base">
              Explore the laboratory pillars designed to turn raw curiosity into verified engineering expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Bento Card 1: Coding Lab */}
            <div className="framer-glass-card rounded-3xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <Badge variant="cyan" size="sm">Smart Coding Lab</Badge>
                <h3 className="text-2xl font-bold text-white">Full-Fidelity Development Sandbox</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Enhance your productivity with Monaco-powered syntax highlighting, instant test execution, and real-time diff assertions for edge cases.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#080D1A] border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-white/5">
                  <span>test_suite.spec.js</span>
                  <span className="text-emerald-400 font-bold">Passing</span>
                </div>
                <div className="font-mono text-xs text-slate-300 space-y-1">
                  <div><span className="text-cyan-400">assert.strictEqual</span>(isPalindrome("racecar"), true); <span className="text-slate-500">// ✓ passed</span></div>
                  <div><span className="text-cyan-400">assert.strictEqual</span>(findMax([3, 7, 2]), 7); <span className="text-slate-500">// ✓ passed</span></div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/coding-lab')}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Launch Interactive Coding Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bento Card 2: Adaptive Engine */}
            <div className="framer-glass-card rounded-3xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <Badge variant="purple" size="sm">Adaptive Skill Mastery</Badge>
                <h3 className="text-2xl font-bold text-white">Explainable Formula Analytics</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Define and track your goals with quantifiable metrics: (0.40 × Quiz) + (0.40 × Coding Tests) + (0.20 × Consistency), categorizing mastery into actionable next steps.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#080D1A] border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Mastery Index: Loops & Iteration</span>
                  <span className="text-cyan-400 font-bold">78% (Competent)</span>
                </div>
                <div className="w-full h-2 bg-[#111A2E] rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 w-[78%] rounded-full" />
                </div>
                <p className="text-[11px] text-slate-400 italic font-mono">
                  Recommendation: Solidify nested loop boundaries before advancing to 2D arrays.
                </p>
              </div>

              <button
                onClick={() => onNavigate('/analytics')}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Skill Analytics Matrix</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* --- PRICING SECTION (Matching Framer Free / Pro $9 / Business $19) --- */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Badge variant="emerald" size="sm">{t('pricing.tag')}</Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t('pricing.heading')}
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            {t('pricing.subheading')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Plan 1: Free */}
          <div className="framer-glass-card rounded-3xl p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-semibold text-slate-400 font-mono">{t('pricing.free')}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white tracking-tight">$0</span>
                <span className="text-slate-400 text-sm font-mono">{t('pricing.month')}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('pricing.freeDesc')}
              </p>

              <button
                onClick={() => onNavigate('/dashboard')}
                className="w-full py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-all cursor-pointer"
              >
                {t('pricing.getStarted')}
              </button>

              <div className="space-y-3 pt-6 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Access to Level 1 & Level 2 tracks</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Smart Coding Lab execution</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>10 daily AI Tutor hints</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Community milestone badges</span>
                </div>
              </div>
            </div>
          </div>

          {/* Plan 2: Pro ($9) - HIGHLIGHTED */}
          <div className="framer-glass-card rounded-3xl p-8 flex flex-col justify-between space-y-8 border-2 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.2)] relative bg-gradient-to-b from-[#111A2E] via-[#0D1425] to-[#17233A]">
            <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-cyan-400 text-slate-950 font-bold text-[10px] uppercase tracking-wider font-mono shadow-md">
              {t('pricing.popular')}
            </div>

            <div className="space-y-4">
              <span className="text-sm font-semibold text-cyan-400 font-mono">{t('pricing.pro')} Scholar</span>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white tracking-tight">$9</span>
                <span className="text-slate-400 text-sm font-mono">{t('pricing.month')}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t('pricing.proDesc')}
              </p>

              <button
                onClick={() => onNavigate('/coding-lab')}
                className="w-full py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] cursor-pointer"
              >
                {t('pricing.getStarted')}
              </button>

              <div className="space-y-3 pt-6 border-t border-white/10 text-xs text-slate-200">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>All 4 Curriculum Tracks (Foundations to Big-O)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Unlimited Gemini 3.8 Flash AI Tutor</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Priority isolated worker execution</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Advanced Algorithmic tracks</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Verified Clean Code Certificate</span>
                </div>
              </div>
            </div>
          </div>

          {/* Plan 3: Business / University ($19) */}
          <div className="framer-glass-card rounded-3xl p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-semibold text-slate-400 font-mono">{t('pricing.uni')}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white tracking-tight">$19</span>
                <span className="text-slate-400 text-sm font-mono">{t('pricing.month')}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('pricing.uniDesc')}
              </p>

              <button
                onClick={() => onNavigate('/instructor')}
                className="w-full py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-all cursor-pointer"
              >
                {t('pricing.getStarted')}
              </button>

              <div className="space-y-3 pt-6 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Unlimited cohort members</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Instructor challenge authoring suite</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Custom automated test assertions</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Cohort mastery telemetry & export</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Dedicated curriculum manager</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- TESTIMONIALS SECTION ("What our users say") --- */}
      <section className="py-20 bg-[#0D1425]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="cyan" size="sm">{t('testi.tag')}</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {t('testi.heading')}
            </h2>
            <p className="text-slate-400 text-base">
              {t('testi.subheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testiItem, idx) => (
              <div key={idx} className="framer-glass-card rounded-2xl p-6 space-y-4 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{testiItem.content}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  <img src={testiItem.avatar} alt={testiItem.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{testiItem.name}</h4>
                    <p className="text-[11px] text-cyan-400 font-mono">{testiItem.handle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BOTTOM CALL TO ACTION BANNER --- */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="framer-glass-card rounded-3xl p-10 sm:p-16 relative overflow-hidden shadow-2xl border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <Badge variant="cyan" size="sm">{t('ribbon.badge')}</Badge>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              {t('cta.title')}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {t('cta.desc')}
            </p>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('/dashboard')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-xs bg-white text-slate-950 hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] cursor-pointer"
              >
                {t('cta.button')}
              </button>
              <button
                onClick={() => onNavigate('/learning-paths')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
              >
                {t('hero.explore')}
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
