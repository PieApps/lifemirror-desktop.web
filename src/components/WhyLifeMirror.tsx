import React from 'react';
import { Lock, ShieldCheck, Cpu, HardDrive, Compass, HeartHandshake, EyeOff, Sparkles, ArrowRight } from 'lucide-react';

export const WhyLifeMirror: React.FC = () => {
  return (
    <section id="why-lifemirror" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)]">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center justify-center gap-1.5 mb-3">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          Our Philosophy
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mb-5">
          Your Attention Is Your Life. <br />
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            It Belongs Solely to You.
          </span>
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
          Traditional productivity apps treat you like someone who needs to be watched—sending your open tabs, drafts, and habits to company servers just to hand back a guilt-inducing score. We built LifeMirror because <strong className="text-[var(--text-primary)]">your computer should be a calm, private sanctuary</strong>.
        </p>
      </div>

      {/* Why -> How -> What */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Tier 1: WHY */}
        <div className="glass-card p-8 border border-violet-500/40 relative overflow-hidden flex flex-col justify-between group hover:border-violet-500 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 rounded-bl-full pointer-events-none" />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30 uppercase tracking-wider mb-6">
              1. Why We Built This
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-violet-400" />
              <span>Your Focus Is Yours</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              How you spend your hours is how you spend your life. You deserve an honest mirror for your day—without turning your private thoughts, documents, and browsing into someone else&apos;s data.
            </p>
            <ul className="space-y-2 text-xs text-[var(--text-muted)]">
              <li className="flex items-center gap-2 text-violet-400">
                <span>•</span> Zero cloud servers or tracking
              </li>
              <li className="flex items-center gap-2 text-violet-400">
                <span>•</span> Zero monthly subscriptions
              </li>
              <li className="flex items-center gap-2 text-violet-400">
                <span>•</span> Honest clarity, never punitive shame
              </li>
            </ul>
          </div>
          <div className="mt-8 pt-4 border-t border-[var(--border-glass)] text-xs font-medium text-violet-400">
            Freedom &amp; peace of mind
          </div>
        </div>

        {/* Tier 2: HOW */}
        <div className="glass-card p-8 border border-cyan-500/40 relative overflow-hidden flex flex-col justify-between group hover:border-cyan-500 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-bl-full pointer-events-none" />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider mb-6">
              2. How It Protects You
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Lock className="w-6 h-6 text-cyan-400" />
              <span>Private by Design</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              Everything LifeMirror learns stays locked safely inside your own computer. Even when it organizes your browser tabs, nothing ever travels across the internet or touches an external server.
            </p>
            <ul className="space-y-2 text-xs text-[var(--text-muted)]">
              <li className="flex items-center gap-2 text-cyan-400">
                <span>•</span> Locked with device-only encryption
              </li>
              <li className="flex items-center gap-2 text-cyan-400">
                <span>•</span> Works 100% offline anytime
              </li>
              <li className="flex items-center gap-2 text-cyan-400">
                <span>•</span> Direct, private browser sync
              </li>
            </ul>
          </div>
          <div className="mt-8 pt-4 border-t border-[var(--border-glass)] text-xs font-medium text-cyan-400">
            Everything stays on your machine
          </div>
        </div>

        {/* Tier 3: WHAT */}
        <div className="glass-card p-8 border border-emerald-500/40 relative overflow-hidden flex flex-col justify-between group hover:border-emerald-500 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider mb-6">
              3. What You Get
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Cpu className="w-6 h-6 text-emerald-400" />
              <span>A Calm Daily Mirror</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              A fast, quiet app for Windows, Mac, and Linux that turns your screen time into a clean winding timeline—with a gentle Focus Shield when distractions creep in.
            </p>
            <ul className="space-y-2 text-xs text-[var(--text-muted)]">
              <li className="flex items-center gap-2 text-emerald-400">
                <span>•</span> Visual winding story of your day
              </li>
              <li className="flex items-center gap-2 text-emerald-400">
                <span>•</span> Ready out of the box in 60 seconds
              </li>
              <li className="flex items-center gap-2 text-emerald-400">
                <span>•</span> Optional AI reflections when you want them
              </li>
            </ul>
          </div>
          <div className="mt-8 pt-4 border-t border-[var(--border-glass)] text-xs font-medium text-emerald-400">
            Source-available &amp; local-first
          </div>
        </div>
      </div>

      {/* 3-Second Clarity Strip */}
      <div className="glass-card p-6 sm:p-8 border border-[var(--border-glass)] text-left bg-gradient-to-r from-violet-950/20 via-transparent to-cyan-950/20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs uppercase tracking-wider text-violet-400 font-bold flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Effortless Start
            </div>
            <h4 className="text-lg font-bold text-[var(--text-primary)]">
              No account. No credit card. No setup headaches.
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl">
              Download the app for your computer and see your first day unfold in under 60 seconds. AI summaries are completely optional.
            </p>
          </div>

          <a
            href="#downloads"
            className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs flex items-center gap-2 shrink-0 shadow-lg shadow-violet-600/20 transition-all hover:scale-105"
          >
            <span>Get Started in 60 Seconds</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
