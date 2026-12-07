import React from 'react';
import { Compass, Bot, Shield, Volume2, Sparkles, BookOpen } from 'lucide-react';

interface FeatureCategory {
  title: string;
  badge: string;
  icon: React.ElementType;
  color: string;
  items: string[];
}

export const FeatureGrid: React.FC = () => {
  const categories: FeatureCategory[] = [
    {
      title: 'Track',
      badge: 'Effortless Timeline',
      icon: Compass,
      color: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
      items: [
        'Calm winding timeline that maps your whole day automatically',
        'Live focus badge showing what you are working on right now',
        'Smart break detection so stepping away never inflates your hours',
        'Runs quietly in the background without draining your battery',
      ],
    },
    {
      title: 'Organize',
      badge: 'Personal Knowledge Notes',
      icon: BookOpen,
      color: 'text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10',
      items: [
        'Plain-text Markdown notes saved in your Documents folder (works with Obsidian)',
        'Celebratory Friday recap of your entire past week',
        'Automatically connects related projects, notes, and work sessions',
        'Clean Daily, Weekly, and Monthly summaries without clutter',
      ],
    },
    {
      title: 'Reflect',
      badge: 'Honest Insights',
      icon: Bot,
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      items: [
        '14-day balance bar: Deep Work vs. Research vs. Drift',
        'Spots the habits and sites that support—or break—your focus streaks',
        'Export 1-click "Proof of Craft" summary cards to save or share',
        'Ask questions with private on-device AI, your own cloud key, or zero AI',
      ],
    },
    {
      title: 'Protect',
      badge: 'Privacy First',
      icon: Shield,
      color: 'text-red-400 border-red-500/30 bg-red-500/10',
      items: [
        '1-click hide button to remove sensitive websites from your timeline',
        'Device-locked encryption keeps your history readable only by you',
        'Permanent erasure permanently overwrites anything you delete',
        'Gentle Focus Shield blocks distracting sites while you are in flow',
      ],
    },
    {
      title: 'Feel',
      badge: 'Calm Controls',
      icon: Volume2,
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      items: [
        'Effortless keyboard control: J/K to glide, Space to open, Esc to close',
        'Optional gentle woodblock & chime sounds for focus milestones',
        'Quick mute switch right in the top bar (⌘M)',
        'Full-screen Zen Mode (⌘D) showing only your current intention',
      ],
    },
    {
      title: 'Intend',
      badge: 'Mindful Rituals',
      icon: Sparkles,
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      items: [
        'Gentle morning check-in aligned with your natural peak focus hours',
        'Evening wrap-up comparing what you planned vs. how your day went',
        'Quick command bar (⌘K) to search and jump anywhere in seconds',
        'Sample day included on first launch so you can explore right away',
      ],
    },
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)] text-center">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
          Everything You Need
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Designed to Protect Your Attention
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Six thoughtful layers that work together quietly on your computer — fast, calm, and 100% private.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div key={idx} className="glass-card p-6 border border-[var(--border-glass)] hover:border-violet-500/40 relative group">
              <div className="flex items-center justify-between mb-6">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${cat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${cat.color}`}>
                  {cat.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">{cat.title}</h3>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2">
                    <span className="text-violet-400 font-bold">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};
