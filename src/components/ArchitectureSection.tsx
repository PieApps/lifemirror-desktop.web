import React from 'react';
import { Shield, Cpu, HardDrive, Terminal, GitBranch, Zap, Wind } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-[var(--border-glass)]">
      <div className="mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold">
          System Topology
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Decoupled Zero-Port Architecture
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Passive ingestion is decoupled from heavy inference. Native OS tracking runs at &lt;0.01% CPU ($T=0$) with zero open network ports. Local AI runs strictly on-demand.
        </p>
      </div>

      {/* SVG Topology Diagram */}
      <div className="max-w-4xl mx-auto glass-card p-8 border border-[var(--border-glass)] overflow-x-auto">
        <div className="min-w-[650px] font-mono text-xs">
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-300">
              <div className="font-bold text-sm mb-1">Google Chrome / Chromium</div>
              <div className="text-[11px] text-cyan-400/80">Companion Extension (Stdio Pipe)</div>
              <div className="text-[10px] text-cyan-500/70 mt-1">Zero Open Network Ports</div>
            </div>

            <div className="p-4 rounded-xl bg-violet-950/40 border border-violet-500/30 text-violet-300">
              <div className="font-bold text-sm mb-1">Native OS Poller ($T=0$)</div>
              <div className="text-[11px] text-violet-400/80">Wayland / Win32 / macOS API</div>
              <div className="text-[10px] text-violet-500/70 mt-1">&lt;0.01% CPU • Passive Rust Loop</div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 relative">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm">Inference Engine (Local / Cloud)</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase font-semibold">Pluggable</span>
              </div>
              <div className="text-[11px] text-emerald-400/80">Ollama (100% Offline) or Cloud BYOK (Groq/OpenAI)</div>
              <div className="text-[10px] text-emerald-500/70 mt-1">Pre-flight Context Scrubbing &amp; SSRF Hardened</div>
            </div>
          </div>

          {/* Connectors */}
          <div className="flex items-center justify-around py-4 border-t border-b border-[var(--border-glass)] mb-8 text-[var(--text-muted)]">
            <span className="text-cyan-400 font-semibold">⬇ STDIN Stdio Pipe (4-byte framing)</span>
            <span className="text-violet-400 font-semibold">⬇ Passive Event Polling (&lt;0.01% CPU)</span>
            <span className="text-emerald-400 font-semibold">⬇ JIT Prompts (Zero Background Inference)</span>
          </div>

          {/* Central DB & GUI */}
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--bg-glass)] border border-emerald-500/40 text-emerald-500 dark:text-emerald-400">
              <div className="font-bold text-base mb-1">SQLCipher Encrypted Database</div>
              <div className="text-xs text-[var(--text-muted)] font-normal">Page-level AES-256 encryption (`rusqlite`) • Secure Delete PRAGMA</div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-glass)] border border-violet-500/40 text-violet-600 dark:text-violet-400">
              <div className="font-bold text-base mb-1">LifeMirror Desktop GUI</div>
              <div className="text-xs text-[var(--text-muted)] font-normal">Tauri 2.0 Rust + Winding SVG S-Curve Visualizer</div>
            </div>
          </div>
        </div>

        {/* Reassurance Callout Banner */}
        <div className="mt-8 pt-4 border-t border-[var(--border-glass)] flex items-center justify-center gap-2 text-xs font-mono text-[var(--text-muted)]">
          <Wind className="w-4 h-4 text-emerald-400 shrink-0" />
          <span><strong>Thermal &amp; Battery Guarantee:</strong> LifeMirror Desktop runs 100% standalone out of the box. Passive focus tracking ($T=0$), encryption, and S-Curve timelines operate at &lt;0.01% CPU. Heavy AI inference is purely on-demand, keeping your laptop quiet and cool.</span>
        </div>
      </div>
    </section>
  );
};
