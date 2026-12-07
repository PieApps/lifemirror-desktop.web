import React from 'react';
import { Shield, Cpu, HardDrive, Terminal, GitBranch, Zap, Wind } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-[var(--border-glass)]">
      <div className="mb-12">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
          How It Works Under the Hood
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Everything Stays Inside Your Computer
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Most focus apps send your activity to remote servers. LifeMirror connects your apps, browser, and personal notes directly on your own machine—quietly and privately.
        </p>
      </div>

      {/* Customer-Friendly 3-Step Flow */}
      <div className="max-w-4xl mx-auto glass-card p-8 border border-[var(--border-glass)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-left">
          <div className="p-5 rounded-xl bg-cyan-950/30 border border-cyan-500/30">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">1. Your Screen</div>
            <div className="font-bold text-base text-[var(--text-primary)] mb-1">Apps &amp; Browser Tabs</div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Notices which app or website you are actively using—ignoring quick glances and any sites you choose to hide.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-violet-950/30 border border-violet-500/30">
            <div className="text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">2. Your Private Vault</div>
            <div className="font-bold text-base text-[var(--text-primary)] mb-1">Locked on Your Drive</div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Saved straight to an encrypted file on your computer. No accounts, no cloud storage, and no open internet connections.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">3. Your Daily Mirror</div>
            <div className="font-bold text-base text-[var(--text-primary)] mb-1">Timeline &amp; Optional AI</div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Turns your sessions into a calm visual story and daily notes. Optional AI only runs when you ask for a summary.
            </p>
          </div>
        </div>

        {/* Thermal & Battery Guarantee */}
        <div className="pt-4 pb-2 border-t border-[var(--border-glass)] flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
          <Wind className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong className="text-[var(--text-primary)]">Quiet &amp; Battery-Friendly:</strong> Works 100% standalone out of the box with zero fan noise. Optional AI only wakes up when you ask.
          </span>
        </div>

        {/* Collapsible Technical Architecture for Engineers & Security Auditors */}
        <details className="mt-6 pt-4 border-t border-[var(--border-glass)] text-left">
          <summary className="cursor-pointer text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors select-none text-center">
            For Security Auditors &amp; Engineers: View Technical Topology
          </summary>

          <div className="mt-6 overflow-x-auto">
            <div className="min-w-[650px] font-mono text-xs">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-300">
                  <div className="font-bold text-sm mb-1">Chromium Browsers</div>
                  <div className="text-[11px] text-cyan-400/80">Companion Extension (Stdio Pipe)</div>
                  <div className="text-[10px] text-cyan-500/70 mt-1">Zero Open Network Ports</div>
                </div>

                <div className="p-4 rounded-xl bg-violet-950/40 border border-violet-500/30 text-violet-300">
                  <div className="font-bold text-sm mb-1">Native OS Poller (T = 0)</div>
                  <div className="text-[11px] text-violet-400/80">Wayland / Win32 / macOS API</div>
                  <div className="text-[10px] text-violet-500/70 mt-1">&lt;0.01% CPU • Passive Rust Loop</div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm">Inference Engine</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase font-semibold">Pluggable</span>
                  </div>
                  <div className="text-[11px] text-emerald-400/80">Ollama (Offline) or Opt-In Cloud BYOK</div>
                  <div className="text-[10px] text-emerald-500/70 mt-1">Pre-flight Scrubbing &amp; SSRF Hardened</div>
                </div>
              </div>

              <div className="flex items-center justify-around py-3 border-t border-b border-[var(--border-glass)] mb-6 text-[var(--text-muted)]">
                <span className="text-cyan-400 font-semibold">⬇ STDIN Stdio Pipe (4-byte framing)</span>
                <span className="text-violet-400 font-semibold">⬇ Passive Event Polling (&lt;0.01% CPU)</span>
                <span className="text-emerald-400 font-semibold">⬇ On-Demand Prompts</span>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-[var(--bg-glass)] border border-emerald-500/40 text-emerald-500 dark:text-emerald-400">
                  <div className="font-bold text-sm mb-1">SQLCipher Encrypted Database</div>
                  <div className="text-xs text-[var(--text-muted)] font-normal">Page-level AES-256 encryption (rusqlite) • PRAGMA secure_delete = ON</div>
                </div>

                <div className="p-5 rounded-2xl bg-[var(--bg-glass)] border border-violet-500/40 text-violet-600 dark:text-violet-400">
                  <div className="font-bold text-sm mb-1">LifeMirror Desktop UI</div>
                  <div className="text-xs text-[var(--text-muted)] font-normal">Tauri 2.0 Rust Core + Winding SVG S-Curve Visualizer</div>
                </div>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
};
