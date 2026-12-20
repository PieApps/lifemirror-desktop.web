import React, { useState, useEffect } from 'react';
import {
  Shield,
  Lock,
  Database,
  Cpu,
  EyeOff,
  Terminal,
  Trash2,
  Globe,
  ArrowLeft,
  Search,
  Copy,
  Check,
  Download,
  ShieldCheck,
  HardDrive,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { APP_LINKS } from '../constants/links';

interface PrivacyPolicyPageProps {
  onBackToHome: () => void;
}

interface PolicySection {
  id: string;
  title: string;
  category: string;
  icon: React.ElementType;
  badge: string;
  badgeColor: string;
  content: React.ReactNode;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBackToHome }) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('zero-cloud');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyPolicy = () => {
    const plainText = policySections
      .map((sec) => `${sec.title.toUpperCase()}\n${sec.id}\n---\n`)
      .join('\n');
    navigator.clipboard.writeText(
      `LIFEMIRROR DESKTOP - PRIVACY POLICY & ZERO-CLOUD MANDATE\nLast Updated: September 9, 2026\nStatus: 100% Local & Encrypted\n\n${plainText}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPolicy = () => {
    const content = `LIFEMIRROR DESKTOP - PRIVACY POLICY & ZERO-CLOUD MANDATE
Last Updated: September 9, 2026
Status: 100% Local & Encrypted

1. ZERO-CLOUD & ZERO TELEMETRY ARCHITECTURE
LifeMirror Desktop is engineered as a 100% offline local utility. No user data, active window logs, keystrokes, screenshots, or reflection summaries are ever transmitted to remote servers. The application operates without telemetry SDKs, tracking pixels, or remote error reporting services.

2. SQLCIPHER AES-256 STORAGE & KEY SECURITY
All database write transactions are encrypted at the page level using SQLCipher (AES-256-CBC). Data files stored on disk (activity_logs, journal_entries, settings) remain unreadable without the local master encryption key. Encryption keys never leave local device storage.

3. INTELLIGENCE ENGINE & AI PRIVACY BOUNDARIES
LifeMirror is local-first by default. AI reflections and focus summaries are computed on your device via local Ollama models with zero external network traffic. If you choose to enable Cloud AI (Your Key with Gemini, Groq, OpenAI, or OpenRouter), data transmission is strictly opt-in and gated behind an explicit Data Sharing Review with a live preview of data sent. In Cloud mode: incognito sessions and excluded domains are strictly scrubbed, keystrokes/passwords/clipboard/screen captures are never transmitted, background idle loops are suspended to prevent accidental billing, and API keys can be permanently deleted with 1-click key revocation (Delete Key). You may also track 100% offline with AI Off.

4. NATIVE OS FOCUS & DOMAIN EXCLUSION
The native desktop core notices active window titles and app names locally on your device while barely touching your CPU or battery. Activity logs are stored exclusively in your local encrypted database. User-defined domain and app exclusion lists allow instant suppression of tracking for sensitive portals (banking, health, intranets).

5. COMPANION EXTENSION & INCOGNITO ISOLATION
The LifeMirror Companion Browser Extension communicates with the desktop host exclusively via local Native Messaging (stdin/stdout). When Incognito Mode is toggled, active session caches are isolated to volatile memory and database writing is instantly suspended.

6. USER DATA OWNERSHIP, EXPORT & TOTAL PURGE
You maintain complete ownership of all generated data. LifeMirror Desktop provides 1-click JSON and SQLite database exports. Triggering a Database Purge enforces PRAGMA secure_delete = ON and WAL truncation to securely overwrite and erase disk files with zero forensic remnants.

7. THIRD-PARTY DISCLOSURES & PUBLIC CODE VERIFICATION
LifeMirror Desktop contains zero third-party data broker integrations, zero ad trackers, and zero network cookies. The codebase is publicly auditable under our Source-Available License (LICENSE.md), allowing independent security and privacy auditing (with releases up to v1.5.0 remaining under their historical MIT license).
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'LifeMirror_Desktop_Privacy_Policy.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const policySections: PolicySection[] = [
    {
      id: 'zero-cloud',
      title: '1. Zero-Cloud & Zero Telemetry Architecture',
      category: 'Core Architecture',
      icon: ShieldCheck,
      badge: '100% Offline',
      badgeColor: 'text-emerald-600 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300">
            <strong>In Plain English:</strong> We have no servers, no accounts, and no trackers. Everything runs on your own computer—even with zero internet connection.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            LifeMirror Desktop was designed from the ground up on a strict <strong className="text-[var(--text-primary)]">Zero-Cloud Guarantee</strong>. Unlike cloud-reliant productivity tools, LifeMirror Desktop operates entirely within your local computing environment.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="bg-[var(--bg-glass)] p-4 rounded-xl border border-emerald-500/25">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold mb-2 text-xs font-mono">
                <CheckCircle2 className="w-4 h-4" /> Zero Telemetry SDKs
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                No Google Analytics, PostHog, Mixpanel, Sentry, or pingbacks are embedded in the application.
              </p>
            </div>
            <div className="bg-[var(--bg-glass)] p-4 rounded-xl border border-emerald-500/25">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold mb-2 text-xs font-mono">
                <CheckCircle2 className="w-4 h-4" /> Air-Gapped Flight Isolation
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                The desktop app executes with full functionality even when your device is completely disconnected from the internet.
              </p>
            </div>
          </div>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed">
            Every session log, productivity breakdown, reflection note, and focus score is calculated locally on your CPU/GPU and stored on your local disk.
          </p>
        </div>
      )
    },
    {
      id: 'sqlcipher',
      title: '2. SQLCipher AES-256 Storage & Key Security',
      category: 'Encryption',
      icon: Lock,
      badge: 'AES-256-CBC',
      badgeColor: 'text-cyan-600 dark:text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-700 dark:text-cyan-300">
            <strong>In Plain English:</strong> Your timeline and journal are locked with strong encryption right on your drive, and only your computer holds the key.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            Your personal data is encrypted before it ever touches your physical hard drive using <strong className="text-[var(--text-primary)]">SQLCipher AES-256 page-level encryption</strong>.
          </p>
          <div className="bg-[var(--bg-glass)] p-4 rounded-xl border border-[var(--border-glass)] font-mono text-xs text-[var(--text-secondary)] space-y-2">
            <div className="text-cyan-600 dark:text-cyan-400 font-bold flex items-center justify-between">
              <span>SQLCipher Security Assertion</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/20">PRAGMA cipher_page_size = 4096</span>
            </div>
            <p className="text-[var(--text-muted)] text-[11px] leading-relaxed">
              Target Tables: <code className="text-amber-600 dark:text-amber-300 font-semibold">activity_logs</code>, <code className="text-amber-600 dark:text-amber-300 font-semibold">journal_entries</code>, <code className="text-amber-600 dark:text-amber-300 font-semibold">focus_sessions</code>, <code className="text-amber-600 dark:text-amber-300 font-semibold">interdiction_events</code>.
            </p>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-200 text-[11px]">
              🔒 Data files on disk are cryptographically unreadable without the local master passphrase derived on device startup.
            </div>
          </div>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed">
            Encryption keys are stored securely using system keychains (Keychain Access on macOS, Secret Service API on Linux, Credential Manager on Windows) and never transmitted over network sockets.
          </p>
        </div>
      )
    },
    {
      id: 'ollama-llm',
      title: '3. Intelligence Engine & AI Privacy Boundaries',
      category: 'AI Privacy',
      icon: Cpu,
      badge: 'Local-First & Opt-In Cloud',
      badgeColor: 'text-violet-600 dark:text-violet-400 border-violet-500/30 bg-violet-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-700 dark:text-violet-300">
            <strong>In Plain English:</strong> AI is completely optional. On-device AI never leaves your computer, and if you connect your own cloud AI key, you see what&apos;s shared before anything is sent.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            LifeMirror Desktop is <strong className="text-[var(--text-primary)]">private by default and local-first</strong>. AI configuration is strictly opt-in, non-blocking, and transparent.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/25 space-y-2">
              <div className="flex items-center gap-2 text-violet-600 dark:text-violet-300 font-semibold text-xs font-mono">
                <Cpu className="w-4 h-4" /> On-Device Local AI (Default)
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                100% offline via Ollama (<code className="text-violet-600 dark:text-violet-300">127.0.0.1:11434</code>). Zero external network requests. Prompts and embeddings never leave your computer.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/25 space-y-2">
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-300 font-semibold text-xs font-mono">
                <Shield className="w-4 h-4" /> Opt-In Cloud AI (BYOK)
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Connect your own API key (Groq, OpenAI, OpenRouter) with 0 MB download size. Gated behind an explicit Privacy Review with an interactive live payload preview.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Strict Boundary &amp; Cost Protections
            </div>
            <ul className="text-[var(--text-muted)] text-[11px] leading-relaxed space-y-1 list-disc list-inside">
              <li><strong>Pre-flight Scrubbing:</strong> Incognito browsing and domain exclusion blacklist sites are permanently filtered before inference.</li>
              <li><strong>Never Transmitted:</strong> Passwords, keystrokes, clipboard contents, screen captures, and local SQLite databases are never captured or sent.</li>
              <li><strong>SSRF Hardening:</strong> Enforces HTTPS for remote WAN endpoints and blocks cloud metadata (169.254.169.254) and private RFC 1918 subnets.</li>
              <li><strong>Background Cost Guard:</strong> Idle reflection loops are suspended in Cloud mode to prevent unintended billable calls while AFK.</li>
              <li><strong>1-Click Key Revocation:</strong> Delete your API key from encrypted storage and revert to offline mode instantly at any time.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'os-tracking',
      title: '4. Native OS Focus & Activity Tracking',
      category: 'OS Integration',
      icon: Terminal,
      badge: 'Local Event Loop',
      badgeColor: 'text-indigo-600 dark:text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-700 dark:text-indigo-300">
            <strong>In Plain English:</strong> LifeMirror only looks at which app window is active—and you can block banking, health, or private apps anytime.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            To provide continuous focus analytics and timeline metrics, LifeMirror Desktop runs a quiet, low-resource local loop.
          </p>
          <ul className="space-y-2 font-mono text-xs text-[var(--text-secondary)]">
            <li className="flex items-start gap-2 bg-[var(--bg-glass)] p-3 rounded-lg border border-[var(--border-glass)]">
              <span className="text-indigo-500 font-bold">•</span>
              <div>
                <strong className="text-[var(--text-primary)]">Active Window Titles:</strong> Logged locally to categorize productive vs. distracting sessions.
              </div>
            </li>
            <li className="flex items-start gap-2 bg-[var(--bg-glass)] p-3 rounded-lg border border-[var(--border-glass)]">
              <span className="text-indigo-500 font-bold">•</span>
              <div>
                <strong className="text-[var(--text-primary)]">Process Names:</strong> Extracted directly from OS window focus events.
              </div>
            </li>
            <li className="flex items-start gap-2 bg-[var(--bg-glass)] p-3 rounded-lg border border-[var(--border-glass)]">
              <span className="text-indigo-500 font-bold">•</span>
              <div>
                <strong className="text-[var(--text-primary)]">Domain & App Exclusion Lists:</strong> You can exclude sensitive websites and desktop apps (e.g. password managers, banking portals, healthcare dashboards, corporate intranets) from ever being logged.
              </div>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'browser-extension',
      title: '5. Companion Extension & Incognito Isolation',
      category: 'Browser Integration',
      icon: EyeOff,
      badge: 'Native Messaging',
      badgeColor: 'text-amber-600 dark:text-amber-400 border-amber-500/30 bg-amber-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300">
            <strong>In Plain English:</strong> Turning on Private Pause Mode stops all recording immediately—and browser tabs never leave your computer.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            The optional LifeMirror Companion Web Extension communicates with the desktop app using Chrome/Firefox&apos;s standard <strong className="text-[var(--text-primary)]">Native Messaging Protocol</strong> over local streams.
          </p>
          <div className="bg-[var(--bg-glass)] p-4 rounded-xl border border-amber-500/25 font-mono text-xs text-[var(--text-secondary)] space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-600 dark:text-amber-400">
              <EyeOff className="w-4 h-4" /> Incognito & Private Window Protection
            </div>
            <p className="text-[var(--text-secondary)] text-[11px] leading-relaxed">
              When Incognito Mode is toggled or when browsing in private windows:
            </p>
            <div className="space-y-1 text-[11px] text-[var(--text-muted)]">
              <div>✓ Active database writes are instantly suspended.</div>
              <div>✓ Active session memory is held strictly in volatile RAM.</div>
              <div>✓ All temporary session caches are wiped upon closing or deactivating.</div>
            </div>
          </div>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed">
            The companion extension is distributed via the <a href={APP_LINKS.ecosystem.chromeExtension} target="_blank" rel="noopener noreferrer" className="text-amber-600 dark:text-amber-400 underline hover:text-[var(--text-primary)]">Chrome Web Store</a> and operates 100% on-device (rolling 48-hour local storage with auto-pruning). It only extracts high-level page descriptions (<code className="text-amber-500">&lt;meta name="description"&gt;</code>) and never captures form inputs, passwords, or transmits browsing history to external endpoints.
          </p>
        </div>
      )
    },
    {
      id: 'data-rights',
      title: '6. User Data Ownership, Export & Total Purge',
      category: 'Data Rights',
      icon: Trash2,
      badge: 'Full Data Control',
      badgeColor: 'text-rose-600 dark:text-rose-400 border-rose-500/30 bg-rose-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-700 dark:text-rose-300">
            <strong>In Plain English:</strong> Export your entire history whenever you like, or wipe it permanently with zero trace left behind.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            We believe that <strong className="text-[var(--text-primary)]">your data belongs to you alone</strong>. LifeMirror Desktop provides built-in tools to manage, export, or destroy your recorded history at any time.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
            <div className="bg-[var(--bg-glass)] p-4 rounded-xl border border-[var(--border-glass)]">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold mb-2 text-xs font-mono">
                <HardDrive className="w-4 h-4" /> 1-Click JSON / SQLite Export
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Export your full focus history, timelines, and journal entries in open standard formats.
              </p>
            </div>
            <div className="bg-[var(--bg-glass)] p-4 rounded-xl border border-rose-500/25">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold mb-2 text-xs font-mono">
                <Trash2 className="w-4 h-4" /> Physical Database Purge
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Trigger a purge to securely overwrite disk files via <code className="text-rose-400 font-mono">PRAGMA secure_delete = ON</code> and truncate WAL checkpoints with zero forensic recovery remnants.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'third-party',
      title: '7. Third-Party Disclosures & Public Code Verification',
      category: 'Compliance',
      icon: Globe,
      badge: 'Source-Available',
      badgeColor: 'text-purple-600 dark:text-purple-400 border-purple-500/30 bg-purple-500/10',
      content: (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-700 dark:text-purple-300">
            <strong>In Plain English:</strong> Zero ads, zero data brokers, and publicly auditable source code that anyone can inspect.
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
            LifeMirror Desktop does not monetize user data, sell analytics, or partner with advertising networks.
          </p>
          <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/25 font-mono text-xs text-[var(--text-secondary)] space-y-2">
            <div className="font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Transparent & Auditable Codebase
            </div>
            <p className="text-[var(--text-secondary)] text-[11px] leading-relaxed">
              Because LifeMirror Desktop&apos;s source code is publicly available for inspection and verification on <a href={APP_LINKS.github.repo} target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-300 underline hover:text-[var(--text-primary)]">GitHub (PieApps/lifemirror-desktop)</a> under <code className="font-mono">LICENSE.md</code> (with legacy releases &le; v1.5.0 under MIT), developers and cybersecurity auditors can independently verify our offline claims and zero-telemetry implementation.
            </p>
          </div>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed">
            If you have security or privacy questions regarding the software architecture, open an issue on our <a href={APP_LINKS.github.issues} target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-300 underline hover:text-[var(--text-primary)]">GitHub repository</a> or contact our core maintainers directly at <a href={`mailto:${APP_LINKS.support.email}`} className="text-purple-600 dark:text-purple-300 underline hover:text-[var(--text-primary)]">{APP_LINKS.support.email}</a>.
          </p>
        </div>
      )
    }
  ];

  const filteredSections = policySections.filter(
    (sec) =>
      sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sec.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sec.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] py-12 px-4 sm:px-6 max-w-7xl mx-auto font-sans transition-colors duration-300">
      {/* Top Bar Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[var(--border-glass)]">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-all hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4 text-violet-500" />
          <span>Back to Showcase</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            100% Local & Encrypted
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)] hidden sm:inline">
            Last Updated: <strong className="text-[var(--text-primary)]">September 9, 2026</strong>
          </span>
        </div>
      </div>

      {/* Header Banner */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/30 text-xs font-mono font-semibold mb-4">
          <Shield className="w-4 h-4 text-violet-500" /> Zero-Cloud Guarantee Policy
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mb-4">
          LifeMirror Desktop Privacy Policy
        </h1>
        <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
          Every promise in plain English, backed by transparent technical details on offline privacy, device encryption, optional AI, and your data ownership.
        </p>

        {/* Quick Action Buttons */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={handleCopyPolicy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-all hover:scale-105"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-violet-500" />}
            <span>{copied ? 'Copied Policy!' : 'Copy Plain Text'}</span>
          </button>
          <button
            onClick={handleDownloadPolicy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 text-xs font-mono font-semibold text-violet-600 dark:text-violet-300 transition-all hover:scale-105"
          >
            <Download className="w-3.5 h-3.5 text-violet-500" />
            <span>Download .txt Copy</span>
          </button>
        </div>
      </div>

      {/* Policy Layout: Sidebar Navigation + Main Document Body */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="md:col-span-1 space-y-6">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search policy terms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--bg-glass)] border border-[var(--border-glass)] rounded-xl pl-10 pr-3 py-2.5 text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          {/* Table of Contents */}
          <div className="glass-card p-4 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-bold mb-3 px-2 flex items-center justify-between">
              <span>Table of Contents</span>
              <span className="text-[10px] text-violet-600 dark:text-violet-400 font-semibold">{filteredSections.length} Sections</span>
            </div>

            <div className="space-y-1">
              {filteredSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSectionId === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSectionId(section.id);
                      document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl font-mono text-xs flex items-center gap-2.5 transition-all ${
                      isActive
                        ? 'bg-violet-600 text-white font-semibold shadow-lg shadow-violet-600/30'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass)]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{section.title.split('. ')[1] || section.title}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Security Guarantee Box */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" /> Air-Gapped Verified
            </div>
            <p className="text-[var(--text-secondary)] text-[11px] leading-relaxed">
              Audit our network behavior anytime using tools like Wireshark, Little Snitch, or Netstat. Zero outgoing connections.
            </p>
          </div>
        </div>

        {/* Main Policy Document Body */}
        <div className="md:col-span-3 space-y-8">
          {filteredSections.length === 0 ? (
            <div className="glass-card p-12 text-center text-[var(--text-muted)] font-mono text-sm space-y-3">
              <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto" />
              <p>No privacy policy clauses match your search "{searchQuery}".</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-violet-600 dark:text-violet-400 underline hover:text-violet-700 dark:hover:text-violet-300 text-xs font-semibold"
              >
                Clear search query
              </button>
            </div>
          ) : (
            filteredSections.map((section) => {
              const Icon = section.icon;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="glass-card p-6 sm:p-8 border border-[var(--border-glass)] relative overflow-hidden scroll-mt-24 transition-all hover:border-violet-500/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border-glass)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-600 dark:text-violet-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-widest">
                          {section.category}
                        </span>
                        <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                          {section.title}
                        </h2>
                      </div>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-mono border ${section.badgeColor}`}>
                      {section.badge}
                    </span>
                  </div>

                  <div className="text-[var(--text-secondary)]">{section.content}</div>
                </section>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
