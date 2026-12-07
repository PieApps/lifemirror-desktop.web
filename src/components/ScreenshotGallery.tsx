import React, { useState } from 'react';
import { Layout, GitCommit, Bot, ShieldAlert, Sliders } from 'lucide-react';

interface ScreenshotTab {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
  renderMockup: () => React.ReactNode;
}

export const ScreenshotGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs: ScreenshotTab[] = [
    {
      id: 'dashboard',
      label: 'Day Timeline',
      icon: Layout,
      description: 'Scroll through your day as a calm winding path with a gentle live session timer.',
      renderMockup: () => (
        <div className="w-full bg-[#0d0d11] p-6 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden font-sans">
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs text-gray-400 ml-2">LifeMirror Desktop — Today&apos;s Story</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Private &amp; Active</span>
            </div>
          </div>

          {/* S-Curve Simulation Preview */}
          <div className="relative h-64 flex items-center justify-center bg-black/40 rounded-xl border border-white/5 p-4">
            <svg className="w-full h-full" viewBox="0 0 600 200">
              <path
                d="M 50 40 C 200 40, 200 160, 350 160 C 500 160, 500 40, 550 40"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="4"
                strokeDasharray="6 6"
              />
              <circle cx="200" cy="100" r="16" fill="#0d0d11" stroke="#ec4899" strokeWidth="4" />
              <circle cx="350" cy="160" r="16" fill="#0d0d11" stroke="#06b6d4" strokeWidth="4" />
              <circle cx="500" cy="100" r="16" fill="#0d0d11" stroke="#ef4444" strokeWidth="4" />
            </svg>
            <div className="absolute top-4 left-6 text-left">
              <span className="text-xs text-violet-400 font-mono">09:15 AM — Notion (1h 30m)</span>
            </div>
            <div className="absolute bottom-4 right-6 text-right">
              <span className="text-xs text-cyan-400 font-mono">10:45 AM — Chrome (3 Research Tabs)</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'accordion',
      label: 'Grouped Tabs',
      icon: GitCommit,
      description: 'Instead of cluttering your day with 30 separate website entries, related browser tabs bundle neatly into one expandable card.',
      renderMockup: () => (
        <div className="w-full bg-[#0d0d11] p-6 rounded-2xl border border-white/10 shadow-2xl relative font-sans">
          <div className="p-4 rounded-xl bg-violet-950/30 border border-violet-500/40">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-300 font-bold">🌐</div>
                <div>
                  <div className="text-sm font-semibold text-white">Google Chrome (3 Tabs Grouped)</div>
                  <div className="text-xs text-gray-400 font-mono">10:45 AM – 11:30 AM • Total: 45m</div>
                </div>
              </div>
              <span className="text-xs text-violet-400 bg-violet-500/20 px-2.5 py-1 rounded-md">Expanded</span>
            </div>

            {/* Expanded List */}
            <div className="space-y-2 pl-4 border-l-2 border-violet-500/30">
              <div className="flex items-center justify-between p-2 rounded bg-black/40 text-xs">
                <span className="text-gray-300">How People Read on the Web — Research Notes</span>
                <span className="text-gray-500 font-mono">20m</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-black/40 text-xs">
                <span className="text-gray-300">Product Launch Checklist &amp; Story Guide</span>
                <span className="text-gray-500 font-mono">15m</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'ai',
      label: 'Daily Summary (Optional)',
      icon: Bot,
      description: 'Optionally ask a private on-device assistant for a gentle 2-sentence recap of your day. Everything works great without AI too.',
      renderMockup: () => (
        <div className="w-full bg-[#0d0d11] p-6 rounded-2xl border border-white/10 shadow-2xl relative font-sans text-left">
          <div className="p-5 rounded-xl bg-gradient-to-r from-violet-900/40 to-indigo-900/40 border border-violet-500/30 mb-4">
            <div className="flex items-center gap-2 mb-2 text-violet-300 font-semibold text-sm">
              <Bot className="w-4 h-4 text-violet-400" />
              <span>Private Daily Reflection</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              &ldquo;You spent 4.5 hours in deep focus across writing and design today. Your Focus Shield stepped in once during the morning to protect your momentum.&rdquo;
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'interdiction',
      label: 'Focus Shield',
      icon: ShieldAlert,
      description: 'When you set a goal, LifeMirror gently pauses distracting websites before they derail your flow.',
      renderMockup: () => (
        <div className="w-full bg-black/90 p-8 rounded-2xl border border-red-500/40 shadow-2xl backdrop-blur-2xl relative text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-7 h-7 text-red-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Focus Shield Stepped In</h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto mb-6">
            <span className="text-red-400 font-semibold">reddit.com</span> was paused because you chose to focus on <span className="text-emerald-400 font-semibold">&ldquo;Q3 Launch Story&rdquo;</span>.
          </p>
        </div>
      ),
    },
    {
      id: 'settings',
      label: 'Simple Controls',
      icon: Sliders,
      description: 'Pause recording anytime with one click, ignore quick window glances, or start automatically when you log in.',
      renderMockup: () => (
        <div className="w-full bg-[#0d0d11] p-6 rounded-2xl border border-white/10 shadow-2xl relative font-sans text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-gray-400 mb-1">Ignore Quick Glances Under</div>
              <div className="text-sm font-bold text-white">2 minutes</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xs text-gray-400 mb-1">Private Pause Mode</div>
              <div className="text-sm font-bold text-amber-400">Off (Saving Privately)</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mb-4">
          Designed for Calm Focus
        </h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto text-sm sm:text-base">
          Every screen is crafted to give you clarity in seconds — without clutter, noise, or guesswork.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs transition-all border cursor-pointer ${
                isActive
                  ? 'bg-violet-600 text-white border-violet-500 shadow-lg shadow-violet-600/30 scale-105'
                  : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border-[var(--border-glass)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-[var(--text-muted)] text-center max-w-lg mx-auto mb-8">
        {currentTab.description}
      </p>

      {/* Mockup Frame */}
      <div className="max-w-4xl mx-auto transition-all duration-500">
        {currentTab.renderMockup()}
      </div>
    </section>
  );
};
