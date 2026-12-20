import React, { useState } from 'react';
import { 
  Check, 
  X, 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Zap, 
  DollarSign, 
  EyeOff, 
  ServerOff,
  Sparkles
} from 'lucide-react';

interface ComparisonRow {
  dimension: string;
  category: string;
  cloudTrackers: {
    text: string;
    status: 'bad' | 'neutral';
    subtext?: string;
  };
  screenRecorders: {
    text: string;
    status: 'bad' | 'neutral';
    subtext?: string;
  };
  lifeMirror: {
    text: string;
    status: 'good';
    subtext?: string;
  };
}

const COMPARISON_DATA: ComparisonRow[] = [
  {
    dimension: 'Where Your Data Lives',
    category: 'Privacy',
    cloudTrackers: {
      text: 'Uploaded to Company Servers',
      status: 'bad',
      subtext: 'Your document titles, open apps, and websites are stored on remote company servers.',
    },
    screenRecorders: {
      text: 'Cloud / Hybrid Sync',
      status: 'bad',
      subtext: 'Continuous screen frames and recordings stored and indexed externally.',
    },
    lifeMirror: {
      text: '100% On Your Computer',
      status: 'good',
      subtext: 'Locked safely on your own drive with device-only encryption. Nothing is ever uploaded.',
    },
  },
  {
    dimension: 'Background Connections',
    category: 'Security',
    cloudTrackers: {
      text: 'Always Phoning Home',
      status: 'bad',
      subtext: 'Continuous background uploads and hidden tracking connections.',
    },
    screenRecorders: {
      text: 'Heavy Cloud Syncing',
      status: 'bad',
      subtext: 'Constant background uploads to process your activity in the cloud.',
    },
    lifeMirror: {
      text: 'Completely Offline',
      status: 'good',
      subtext: 'No background tracking calls or open connections. Browser tabs sync directly on your device.',
    },
  },
  {
    dimension: 'AI & Insights',
    category: 'Control',
    cloudTrackers: {
      text: 'Sent to Third-Party AI',
      status: 'bad',
      subtext: 'Your daily activity is sent to external AI servers for analysis.',
    },
    screenRecorders: {
      text: 'Requires Cloud AI Subscriptions',
      status: 'bad',
      subtext: 'Depends on paid remote AI servers and an active internet connection.',
    },
    lifeMirror: {
      text: 'Works Without AI (Optional Later)',
      status: 'good',
      subtext: 'Runs smoothly with zero AI out of the box—or turn on private on-device AI only when you ask.',
    },
  },
  {
    dimension: 'How It Feels to Use',
    category: 'Experience',
    cloudTrackers: {
      text: 'Guilt-Inducing "Scores"',
      status: 'bad',
      subtext: 'Robotic percentages that judge every app as strictly "productive" or "bad".',
    },
    screenRecorders: {
      text: 'Endless Video Archive',
      status: 'neutral',
      subtext: 'A raw recording of everything on your screen that feels like surveillance.',
    },
    lifeMirror: {
      text: 'A Calm, Honest Daily Story',
      status: 'good',
      subtext: 'A visual timeline of your day, gentle intention check-ins, and clear habit insights—never guilt leaderboards.',
    },
  },
  {
    dimension: 'Speed & Battery',
    category: 'Performance',
    cloudTrackers: {
      text: 'Heavy Background App',
      status: 'bad',
      subtext: 'Uses hundreds of megabytes of memory and drains laptop battery.',
    },
    screenRecorders: {
      text: 'High Battery & Disk Drain',
      status: 'bad',
      subtext: 'Continuous video recording fills hard drive space and heats up your laptop.',
    },
    lifeMirror: {
      text: 'Featherlight & Quiet',
      status: 'good',
      subtext: 'Opens in a blink, sips battery all day, and never spins up your laptop fans.',
    },
  },
  {
    dimension: 'Price & Ownership',
    category: 'Cost',
    cloudTrackers: {
      text: '$120 – $240 / year subscription',
      status: 'bad',
      subtext: 'Monthly paywalls, mandatory accounts, and credit card signups.',
    },
    screenRecorders: {
      text: '$240+ / year subscription',
      status: 'bad',
      subtext: 'Expensive ongoing fees just to access your own history.',
    },
    lifeMirror: {
      text: 'Personal Builds Free • No Subscriptions',
      status: 'good',
      subtext: 'No accounts, no recurring cloud paywalls, and public source so anyone can verify our promises.',
    },
  },
];

export const ComparisonSection: React.FC = () => {
  const [selectedMobileTab, setSelectedMobileTab] = useState<'lifemirror' | 'cloud' | 'screen'>('lifemirror');

  return (
    <section id="comparison" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)]">
      {/* Header (Start With Why) */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center justify-center gap-1.5 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          The Privacy-First Difference
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mb-5">
          Why Switch to LifeMirror?
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
          Most time trackers store your open documents, websites, and work habits on remote servers. LifeMirror was built on one clear promise: <strong className="text-[var(--text-primary)]">your focus history stays on your computer, always.</strong>
        </p>
      </div>

      {/* Don't Make Me Think: 3-Second Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-10 text-left">
        <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/15">
          <div className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">Cloud Trackers</div>
          <div className="text-sm font-semibold text-[var(--text-primary)] mb-1">Sent to Company Servers</div>
          <p className="text-xs text-[var(--text-muted)]">App titles &amp; websites uploaded to external servers • $120–$240/yr fees.</p>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/15">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Screen Recorders</div>
          <div className="text-sm font-semibold text-[var(--text-primary)] mb-1">Heavy Video Archives</div>
          <p className="text-xs text-[var(--text-muted)]">Gigabytes of video • Drains laptop battery • Paid cloud AI subscriptions.</p>
        </div>

        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 ring-1 ring-emerald-500/20">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5" /> LifeMirror Desktop
          </div>
          <div className="text-sm font-semibold text-[var(--text-primary)] mb-1">100% Yours, On Your Device</div>
          <p className="text-xs text-[var(--text-secondary)]">Encrypted on your own drive • Works offline • Zero Cloud Subscriptions.</p>
        </div>
      </div>

      {/* Desktop / Tablet Comparison Table (Don't Make Me Think: Instant visual scan) */}
      <div className="hidden lg:block overflow-hidden rounded-2xl border border-[var(--border-glass)] glass-card shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-glass)] bg-[var(--bg-glass)]">
              <th className="p-6 text-sm font-semibold text-[var(--text-muted)] font-mono uppercase tracking-wider w-1/4">
                Capability
              </th>
              <th className="p-6 text-sm font-semibold text-[var(--text-muted)] font-mono uppercase tracking-wider w-1/4">
                Cloud Trackers <br />
                <span className="text-xs font-normal opacity-75">(RescueTime, Rize, Clockify)</span>
              </th>
              <th className="p-6 text-sm font-semibold text-[var(--text-muted)] font-mono uppercase tracking-wider w-1/4">
                Screen Recorders <br />
                <span className="text-xs font-normal opacity-75">(Rewind, Limitless)</span>
              </th>
              <th className="p-6 text-sm font-bold text-violet-400 dark:text-violet-300 font-mono uppercase tracking-wider w-1/4 bg-violet-500/10 border-l border-r border-violet-500/30 relative">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>LifeMirror Desktop</span>
                </div>
                <span className="text-xs font-normal text-emerald-400 block mt-0.5">100% Local &amp; Private</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-glass)] text-sm">
            {COMPARISON_DATA.map((row, idx) => (
              <tr key={idx} className="hover:bg-[var(--bg-glass)]/50 transition-colors">
                <td className="p-6 font-semibold text-[var(--text-primary)] align-top">
                  <div className="font-display text-base">{row.dimension}</div>
                  <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mt-0.5 block">
                    {row.category}
                  </span>
                </td>

                {/* Cloud Trackers */}
                <td className="p-6 align-top text-[var(--text-secondary)]">
                  <div className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-[var(--text-primary)] text-sm">{row.cloudTrackers.text}</div>
                      {row.cloudTrackers.subtext && (
                        <div className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                          {row.cloudTrackers.subtext}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                {/* Screen Recorders */}
                <td className="p-6 align-top text-[var(--text-secondary)]">
                  <div className="flex items-start gap-2.5">
                    {row.screenRecorders.status === 'bad' ? (
                      <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <span className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 flex items-center justify-center font-bold text-xs">~</span>
                    )}
                    <div>
                      <div className="font-medium text-[var(--text-primary)] text-sm">{row.screenRecorders.text}</div>
                      {row.screenRecorders.subtext && (
                        <div className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                          {row.screenRecorders.subtext}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                {/* LifeMirror Desktop (Highlighted Column) */}
                <td className="p-6 align-top bg-violet-500/5 border-l border-r border-violet-500/20 text-[var(--text-primary)]">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-emerald-500 dark:text-emerald-400 text-sm">
                        {row.lifeMirror.text}
                      </div>
                      {row.lifeMirror.subtext && (
                        <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                          {row.lifeMirror.subtext}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout (Steve Krug: Frictionless, no horizontal overflow) */}
      <div className="block lg:hidden space-y-6">
        {/* Toggle Selector */}
        <div className="flex rounded-xl p-1 bg-[var(--bg-glass)] border border-[var(--border-glass)] mb-6">
          <button
            onClick={() => setSelectedMobileTab('lifemirror')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              selectedMobileTab === 'lifemirror'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            LifeMirror
          </button>
          <button
            onClick={() => setSelectedMobileTab('cloud')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              selectedMobileTab === 'cloud'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Cloud Trackers
          </button>
          <button
            onClick={() => setSelectedMobileTab('screen')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              selectedMobileTab === 'screen'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Screen Recorders
          </button>
        </div>

        {/* Selected View Card List */}
        <div className="space-y-4">
          {COMPARISON_DATA.map((row, idx) => (
            <div key={idx} className="glass-card p-5 border border-[var(--border-glass)] text-left">
              <div className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-1">
                {row.category}
              </div>
              <h4 className="font-bold text-[var(--text-primary)] text-base mb-3">{row.dimension}</h4>

              {selectedMobileTab === 'lifemirror' && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-emerald-500 dark:text-emerald-400 text-sm">
                      {row.lifeMirror.text}
                    </div>
                    {row.lifeMirror.subtext && (
                      <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {row.lifeMirror.subtext}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedMobileTab === 'cloud' && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-500/5 border border-rose-500/15">
                  <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)] text-sm">
                      {row.cloudTrackers.text}
                    </div>
                    {row.cloudTrackers.subtext && (
                      <div className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                        {row.cloudTrackers.subtext}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedMobileTab === 'screen' && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/5 border border-amber-500/15">
                  {row.screenRecorders.status === 'bad' ? (
                    <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <span className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 flex items-center justify-center font-bold text-xs">~</span>
                  )}
                  <div>
                    <div className="font-medium text-[var(--text-primary)] text-sm">
                      {row.screenRecorders.text}
                    </div>
                    {row.screenRecorders.subtext && (
                      <div className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                        {row.screenRecorders.subtext}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Trust Quote / Micro-CTA */}
      <div className="mt-12 text-center">
        <p className="text-xs text-[var(--text-muted)]">
          🔒 Verified 100% Offline • Source-Available &amp; Auditable • Zero Cloud Subscriptions
        </p>
      </div>
    </section>
  );
};

