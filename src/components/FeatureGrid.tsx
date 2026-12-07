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
      badge: 'Living River of Flow',
      icon: Compass,
      color: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
      items: [
        'Serpentine S-Curve river with Estuary of Time ripples',
        'Live FLOWING status badge with real-time active ticker',
        'Smart Idle & Passive Window Guard: trims unattended desk time',
        'Ultra-light <0.01% CPU passive OS focus tracking ($T=0$)',
      ],
    },
    {
      title: 'Synthesize',
      badge: 'Knowledge Vault & Tapestry',
      icon: BookOpen,
      color: 'text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10',
      items: [
        '100% Local Obsidian Markdown Vault (~/Documents/LifeMirror Vault)',
        'The Friday Afternoon Tapestry: celebratory 7-day weekly opus',
        'Autonomous Karpathy-style LLM Wiki with bidirectional [[wikilinks]]',
        '3-tier progressive reviews (Day/Week/Month) with KPI strips',
      ],
    },
    {
      title: 'Reflect',
      badge: 'Proof of Craft & AI',
      icon: Bot,
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      items: [
        'The Living Mirror: 14-day Horizon Bar (Build / Lookup / Drift)',
        'Behavioral Gravity: discovers Craft Bridges, Triggers & Tipping Points',
        'Proof of Craft: 1200x675 2x Retina Flow Postcard Exporter',
        'On-Demand Local Biographer AI or BYOK Cloud with live payload preview',
      ],
    },
    {
      title: 'Protect',
      badge: '1-Click Privacy Scalpel',
      icon: Shield,
      color: 'text-red-400 border-red-500/30 bg-red-500/10',
      items: [
        '1-Click Privacy Scalpel: instant domain exclusion in session drawer',
        'Zero-Port OpenSSL SQLCipher AES-256 database cryptography',
        'Physical erasure: PRAGMA secure_delete = ON & WAL truncation',
        'Hyper-fast Regex Engine & Active Intention distraction defense',
      ],
    },
    {
      title: 'Instrument',
      badge: 'Keyboard & Audio Haptics',
      icon: Volume2,
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      items: [
        'Keyboard instrument navigation: J/K glide, Space inspect, Esc dismiss',
        'Tactile Web Audio Synthesizer: woodblock ticks & golden hour chimes',
        'Tactile Sound Switch ([ 🔊 / 🔇 ]) in header & ⌘M shortcut',
        'Zen Sanctum (⌘D): ambient fullscreen flow with floating intention HUD',
      ],
    },
    {
      title: 'Intend',
      badge: 'Mindful Guidance',
      icon: Sparkles,
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      items: [
        'Morning Prelude with Golden Window chronotype whispers',
        'Evening Epilogue with Intention vs. Reality alignment & 1% shifts',
        'Universal ⌘K Celestial Spotlight command palette with omni-search',
        'Day 1 Zero-State Grace & Interactive Studio Demo River',
      ],
    },
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)] text-center">
      <div className="mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold">
          Categorized Capability Directory
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Everything You Need. 100% Local.
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Explore the 6 core pillars of LifeMirror Desktop. Built with Tauri 2.0, Rust, and SQLCipher.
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
                <span className={`text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full border ${cat.color}`}>
                  {cat.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">{cat.title}</h3>

              <ul className="space-y-2.5 text-xs text-[var(--text-secondary)] font-mono">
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
