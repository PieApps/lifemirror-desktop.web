import React, { useState } from 'react';
import { Lock, EyeOff, ShieldCheck, Database, RefreshCw, Key, ArrowRight } from 'lucide-react';

interface PrivacyInspectorProps {
  onNavigateToPrivacyPolicy?: () => void;
}

export const PrivacyInspector: React.FC<PrivacyInspectorProps> = ({ onNavigateToPrivacyPolicy }) => {
  const [isIncognito, setIsIncognito] = useState(false);

  return (
    <section id="privacy" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)] text-center">
      <div className="mb-12">
        <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
          100% Private on Your Device
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Private by Default. Invisible When You Need It.
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Your daily history is locked safely on your computer with encryption—and one click turns on Private Pause Mode so nothing is recorded at all.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {/* Card 1: Encrypted on Your Device */}
        <div className="glass-card p-8 border border-[var(--border-glass)] relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Locked on Your Computer</h3>
              <p className="text-xs text-[var(--text-muted)]">Bank-grade encryption • Only you hold the key</p>
            </div>
          </div>

          <div className="bg-slate-950/80 p-4 rounded-xl border border-[var(--border-glass)] text-xs text-gray-300 space-y-2.5 mb-4">
            <div className="flex items-center justify-between text-emerald-400 font-medium">
              <span>✓ Your daily timeline &amp; journal are encrypted</span>
              <Key className="w-3.5 h-3.5 shrink-0" />
            </div>
            <div className="text-gray-300">✓ Passwords &amp; private keys stay in your system keychain</div>
            <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-500/20 text-emerald-300 text-xs">
              🔒 Zero cloud copies, zero remote backups, zero hidden uploads
            </div>
          </div>

          <details className="text-xs text-[var(--text-muted)]">
            <summary className="cursor-pointer hover:text-emerald-400 transition-colors font-medium select-none">
              Technical details (for security reviewers)
            </summary>
            <div className="mt-2 p-3 rounded-lg bg-black/50 border border-[var(--border-glass)] font-mono text-[11px] text-gray-400 space-y-1">
              <div>• Storage: Local SQLCipher AES-256-CBC (page-level)</div>
              <div>• Deletion: PRAGMA secure_delete = ON + WAL truncation</div>
            </div>
          </details>
        </div>

        {/* Card 2: Private Pause (Incognito) Mode */}
        <div className={`glass-card p-8 border transition-all duration-500 relative overflow-hidden ${
          isIncognito ? 'border-amber-500/50 bg-amber-500/10' : 'border-[var(--border-glass)]'
        }`}>
          <div className="flex items-center justify-between mb-6 gap-2">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                isIncognito ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'bg-[var(--bg-glass)] text-[var(--text-muted)]'
              }`}>
                <EyeOff className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Private Pause Mode</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {isIncognito ? 'Paused — Nothing is saved' : 'Recording privately on device'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsIncognito(!isIncognito)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                isIncognito
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {isIncognito ? 'Resume' : 'Pause Now'}
            </button>
          </div>

          <div className={`p-4 rounded-xl border text-xs leading-relaxed transition-all ${
            isIncognito
              ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
              : 'bg-black/60 border-white/5 text-gray-300'
          }`}>
            {isIncognito ? (
              <div className="space-y-1">
                <div className="font-bold text-amber-400 mb-1">🥷 Private Pause Active</div>
                <div>• Recording stopped immediately</div>
                <div>• Nothing is written to your timeline or history</div>
                <div>• Temporary session notes vanish when you turn this off</div>
              </div>
            ) : (
              <div className="space-y-1">
                <div>• Quietly tracks active windows on your computer</div>
                <div>• Ignores quick switches under 1 minute</div>
                <div>• Sensitive websites you exclude are never recorded</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full Privacy Policy Link Callout */}
      <div className="mt-10 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[var(--text-primary)]">Plain-English Privacy Promises</div>
            <div className="text-xs text-[var(--text-muted)]">Clear guarantees on encryption, your data rights, and how everything stays on your computer.</div>
          </div>
        </div>
        <a
          href="#privacy-policy"
          onClick={(e) => {
            if (onNavigateToPrivacyPolicy) {
              e.preventDefault();
              onNavigateToPrivacyPolicy();
            }
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all hover:scale-105 shrink-0"
        >
          <span>Read Privacy Policy</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
