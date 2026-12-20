import React, { useState, useEffect } from 'react';
import { Download, Monitor, Apple, Terminal, CheckCircle, Cpu, HardDrive, Globe, Smartphone, ExternalLink, Github, Sparkles, ShieldCheck, Info, Copy, Check } from 'lucide-react';
import { APP_LINKS } from '../constants/links';

export const DownloadSection: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [detectedOs, setDetectedOs] = useState<'Windows' | 'macOS' | 'Linux'>('Linux');

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.includes('win')) setDetectedOs('Windows');
    else if (userAgent.includes('mac')) setDetectedOs('macOS');
    else setDetectedOs('Linux');
  }, []);

  const copyToClipboard = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="downloads" className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-[var(--border-glass)]">
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Version 1.5.0 • Legacy MIT / Source-Available (v1.6+)</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-2 mb-4">
          Download LifeMirror Desktop
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Lightweight, local-first, and 100% private. Choose your operating system to get started in under a minute.
        </p>
      </div>

      {/* Platform Cards (Don't Make Me Think: Highlight detected OS automatically) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16 text-left">
        {/* Windows Card */}
        <div className={`glass-card p-8 border relative group transition-all ${
          detectedOs === 'Windows' 
            ? 'border-violet-500/80 shadow-2xl shadow-violet-500/15 ring-2 ring-violet-500/30' 
            : 'border-[var(--border-glass)] hover:border-violet-500/40'
        }`}>
          {detectedOs === 'Windows' && (
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-violet-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
              <Check className="w-3 h-3" />
              <span>Recommended For You</span>
            </div>
          )}
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
            <Monitor className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">Windows</h3>
          <p className="text-xs text-[var(--text-muted)] mb-6">Windows 10 &amp; 11 (64-bit)</p>

          <div className="space-y-3 mb-8">
            <a
              href={APP_LINKS.downloads.windowsExe}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs flex items-center justify-between transition-all shadow-md shadow-violet-600/20"
            >
              <span>Windows Installer (.exe)</span>
              <Download className="w-4 h-4" />
            </a>

            <a
              href={APP_LINKS.downloads.windowsMsi}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium text-xs flex items-center justify-between transition-all"
            >
              <span>Enterprise Installer (.msi)</span>
              <Download className="w-4 h-4 text-[var(--text-muted)]" />
            </a>
          </div>

          <div className="text-xs text-[var(--text-muted)]">
            Works right out of the box on Windows 10 &amp; 11.
          </div>
        </div>

        {/* macOS Card */}
        <div className={`glass-card p-8 border relative group transition-all ${
          detectedOs === 'macOS' 
            ? 'border-violet-500/80 shadow-2xl shadow-violet-500/15 ring-2 ring-violet-500/30' 
            : 'border-[var(--border-glass)] hover:border-violet-500/40'
        }`}>
          {detectedOs === 'macOS' && (
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-violet-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
              <Check className="w-3 h-3" />
              <span>Recommended For You</span>
            </div>
          )}
          <div className="w-12 h-12 rounded-2xl bg-gray-500/10 border border-gray-500/20 flex items-center justify-center mb-6 text-[var(--text-primary)]">
            <Apple className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">macOS</h3>
          <p className="text-xs text-[var(--text-muted)] mb-6">macOS 11+ (Apple Silicon M1/M2/M3/M4)</p>

          <div className="space-y-3 mb-8">
            <a
              href={APP_LINKS.downloads.macDmg}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs flex items-center justify-between transition-all shadow-md shadow-violet-600/20"
            >
              <span>Mac Installer (.dmg)</span>
              <Download className="w-4 h-4" />
            </a>

            <a
              href={APP_LINKS.downloads.macAppTarGz}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium text-xs flex items-center justify-between transition-all"
            >
              <span>App Archive (.app.tar.gz)</span>
              <Download className="w-4 h-4 text-[var(--text-muted)]" />
            </a>
          </div>

          <div className="text-xs text-[var(--text-muted)]">
            Drag to your Applications folder to install.
          </div>
        </div>

        {/* Linux Card */}
        <div className={`glass-card p-8 border relative group transition-all ${
          detectedOs === 'Linux' 
            ? 'border-violet-500/80 shadow-2xl shadow-violet-500/15 ring-2 ring-violet-500/30' 
            : 'border-[var(--border-glass)] hover:border-violet-500/40'
        }`}>
          {detectedOs === 'Linux' && (
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-violet-600 text-white text-[10px] font-bold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
              <Check className="w-3 h-3" />
              <span>Recommended For You</span>
            </div>
          )}
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
            <Terminal className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">Linux</h3>
          <p className="text-xs text-[var(--text-muted)] mb-6">Ubuntu / Debian / Fedora / Arch</p>

          <div className="space-y-3 mb-8">
            <a
              href={APP_LINKS.downloads.linuxDeb}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs flex items-center justify-between transition-all shadow-md shadow-violet-600/20"
            >
              <span>Ubuntu &amp; Debian (.deb)</span>
              <Download className="w-4 h-4" />
            </a>

            <a
              href={APP_LINKS.downloads.linuxAppImage}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium text-xs flex items-center justify-between transition-all"
            >
              <span>Universal Linux AppImage</span>
              <Download className="w-4 h-4 text-[var(--text-muted)]" />
            </a>
          </div>

          <div className="text-xs text-[var(--text-muted)]">
            Supports X11 and Wayland desktops (GNOME, KDE, Hyprland, Sway).
          </div>
        </div>
      </div>

      {/* Ecosystem & Companion Apps (Browser Extension & Mobile App) */}
      <div id="ecosystem" className="max-w-5xl mx-auto mb-16 text-left">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
            Optional Companions
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
            Browser Extension &amp; Mobile App
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 max-w-xl mx-auto">
            See individual website tabs in your timeline with our browser extension, or reflect on your phone time with our offline Android app.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Chrome Extension Card */}
          <div className="glass-card p-8 border border-violet-500/30 hover:border-violet-500/60 relative group flex flex-col justify-between transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  Chrome Web Store
                </span>
              </div>
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-2">Browser Companion Extension</h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                Adds a clean focus side panel inside your browser and gently groups visited tabs into your desktop timeline—with zero cloud tracking.
              </p>
              <div className="text-[11px] text-[var(--text-muted)] mb-6 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Chrome</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Brave</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Edge</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Arc</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Opera</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Vivaldi</span>
              </div>
            </div>

            <a
              href={APP_LINKS.ecosystem.chromeExtension}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-violet-600/25 transition-all cursor-pointer"
            >
              <span>Add to Browser</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Android Mobile App Card */}
          <div className="glass-card p-8 border border-emerald-500/30 hover:border-emerald-500/60 relative group flex flex-col justify-between transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Smartphone className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Google Play Store
                </span>
              </div>
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-2">LifeMirror for Android</h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                Our 100% offline mobile companion for your phone. Reflect on your time across Work, Personal, and Rest—with zero accounts or cloud servers.
              </p>
              <div className="text-[11px] text-[var(--text-muted)] mb-6 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Android 8.0+</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">100% Offline</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Visual Timeline</span>
                <span className="px-2 py-0.5 rounded bg-[var(--bg-glass)] border border-[var(--border-glass)]">Zero Accounts</span>
              </div>
            </div>

            <a
              href={APP_LINKS.ecosystem.androidApp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25 transition-all cursor-pointer"
            >
              <span>Get on Google Play</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 3-Step Quickstart Box */}
      <div className="max-w-4xl mx-auto glass-card p-8 text-left border border-[var(--border-glass)]">
        <h4 className="text-lg font-bold text-[var(--text-primary)] mb-4">Up and Running in 3 Simple Steps</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[var(--text-secondary)]">
          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
            <div className="text-violet-400 font-bold mb-1">1. Download &amp; Open</div>
            <div className="text-[var(--text-muted)] leading-relaxed">Install the app for your computer and open it. Your private timeline starts right away.</div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
            <div className="text-violet-400 font-bold mb-1">2. Add Browser Extension (Optional)</div>
            <div className="text-[var(--text-muted)] leading-relaxed">Install from the Chrome Web Store if you&apos;d like to see individual website tabs grouped in your timeline.</div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-emerald-500/30">
            <div className="text-emerald-400 font-bold mb-1">3. Turn On AI Anytime (Optional)</div>
            <div className="text-[var(--text-muted)] leading-relaxed">Works great without AI. Whenever you want daily summaries, turn on private local AI in Settings.</div>
          </div>
        </div>
      </div>

      {/* First-Time Launch & Security Notice */}
      <div className="max-w-4xl mx-auto mt-8 glass-card p-8 text-left border border-violet-500/30 relative">
        <div className="flex items-start gap-3.5 mb-4">
          <div className="p-2.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              Opening for the First Time (Normal Safety Prompt)
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
              Because LifeMirror is an independent, source-available project distributed without commercial signing certificates on legacy builds, Windows and Mac show a standard prompt the first time you open it. Here is the quick 10-second way to open it safely:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {/* Windows Instructions */}
          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider mb-2">
                <Monitor className="w-4 h-4" />
                <span>Windows 10 / 11</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                If Windows shows <span className="text-[var(--text-primary)] font-semibold">&ldquo;Windows protected your PC&rdquo;</span>:
              </p>
              <ol className="text-xs text-[var(--text-muted)] space-y-2 list-decimal list-inside">
                <li>Click <span className="text-[var(--text-primary)] font-medium underline underline-offset-2">More info</span>.</li>
                <li>Click <span className="text-violet-400 font-semibold">Run anyway</span> to launch.</li>
              </ol>
            </div>
          </div>

          {/* macOS Instructions */}
          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-bold text-xs uppercase tracking-wider mb-2">
                <Apple className="w-4 h-4" />
                <span>macOS</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-2">
                If Mac asks to verify the download:
              </p>
              <ol className="text-xs text-[var(--text-muted)] space-y-1.5 list-decimal list-inside mb-3">
                <li>Open the app once to see the prompt.</li>
                <li>Open <span className="text-[var(--text-primary)] font-medium">System Settings → Privacy &amp; Security</span>.</li>
                <li>Scroll down and click <span className="text-violet-400 font-semibold">Open Anyway</span>.</li>
              </ol>
            </div>
          </div>

          {/* Linux Instructions */}
          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">
                <Terminal className="w-4 h-4" />
                <span>Linux</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-2">
                Double-click the <span className="text-[var(--text-primary)] font-medium">.deb</span> file to install with your Software Center, or run the AppImage directly.
              </p>
            </div>
          </div>
        </div>

        {/* Optional Terminal Commands Disclosure */}
        <details className="mt-5 pt-4 border-t border-[var(--border-glass)] text-xs text-[var(--text-muted)]">
          <summary className="cursor-pointer hover:text-violet-400 transition-colors font-medium select-none">
            Prefer Terminal commands? (Mac &amp; Linux)
          </summary>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5">
              <div className="text-[11px] font-semibold text-[var(--text-secondary)] mb-1.5">macOS Terminal:</div>
              <div className="flex items-center justify-between font-mono text-[11px] text-violet-300">
                <span className="truncate mr-2">xattr -dr com.apple.quarantine &quot;/Applications/LifeMirror Desktop.app&quot;</span>
                <button
                  onClick={() => copyToClipboard('xattr -dr com.apple.quarantine "/Applications/LifeMirror Desktop.app"')}
                  className="hover:text-white transition-colors shrink-0 cursor-pointer"
                  title="Copy command"
                >
                  {copiedCmd === 'xattr -dr com.apple.quarantine "/Applications/LifeMirror Desktop.app"' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-[11px] space-y-1">
              <div className="text-[var(--text-secondary)] font-sans font-semibold mb-1">Linux Terminal:</div>
              <div className="text-violet-300">sudo dpkg -i lifemirror*.deb</div>
              <div className="text-violet-300">chmod +x lifemirror*.AppImage</div>
              <div className="text-[10px] text-[var(--text-muted)] font-sans pt-1">
                Ubuntu 22.04+ AppImages need <code className="font-mono text-violet-300">sudo apt install libfuse2</code>.
              </div>
            </div>
          </div>
        </details>
      </div>

      {/* GitHub Public Source Banner */}
      <div className="max-w-4xl mx-auto mt-8 p-6 glass-card border border-[var(--border-glass)] flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] shrink-0">
            <Github className="w-6 h-6" />
          </div>
          <div>
            <h5 className="font-bold text-sm text-[var(--text-primary)]">Publicly Auditable Source Code (Source-Available)</h5>
            <p className="text-xs text-[var(--text-muted)]">
              Inspect the source code anytime, verify our privacy promises, or build for personal use under LICENSE.md (v1.5.0 remains MIT).
            </p>
          </div>
        </div>
        <a
          href={APP_LINKS.github.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-glass)] text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2 transition-all shrink-0 cursor-pointer"
        >
          <span>View on GitHub</span>
          <ExternalLink className="w-3.5 h-3.5 text-violet-400" />
        </a>
      </div>
    </section>
  );
};
