import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, HelpCircleIcon } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: 'Privacy' | 'Setup' | 'Features' | 'Licensing' | 'Ecosystem' | 'Performance';
}

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      category: 'Setup',
      question: 'Why do I see a security warning when opening LifeMirror Desktop on Windows or macOS?',
      answer: 'Because release binaries are distributed directly as independent open-source software without paid corporate certificates. Operating systems flag unsigned direct downloads by default. On Windows, click "More info" → "Run anyway". On macOS Sequoia (15+), open the app once, then open System Settings → Privacy & Security, scroll down to Security, and click "Open Anyway" (or run "xattr -dr com.apple.quarantine \'/Applications/LifeMirror Desktop.app\'" in Terminal). All code is 100% open-source on GitHub with zero telemetry.',
    },
    {
      category: 'Setup',
      question: 'Do I need Ollama or local AI to use LifeMirror Desktop?',
      answer: 'No. LifeMirror Desktop works 100% standalone out of the box. Continuous OS focus tracking, serpentine S-Curve timeline visualization, browser session grouping, manual reflection notes, system tray controls, and regex focus shields work completely without Ollama or any AI. When you do configure AI, you have complete choice: On-Device (Runs on your computer via Ollama, 100% offline), Online Service (Instant setup using your own API key with Groq, OpenAI, or OpenRouter), or Track without AI (Skip). All AI is strictly opt-in.',
    },
    {
      category: 'Performance',
      question: 'Why don\'t my laptop fans spin or battery drain with LifeMirror Desktop?',
      answer: 'Because LifeMirror decouples lightweight passive ingestion from heavy LLM inference. Passive window and tab tracking runs in pure Rust at T=0 using <0.01% CPU. By default, LifeMirror operates in On-Demand AI Mode, pausing heavy background forward passes (60s memory embedding sync and 10min idle reflections). Local AI only runs when you explicitly click "Reflect with AI" or ask a question. Furthermore, if Ollama is offline or uninstalled, the app executes a sub-second (600ms) health probe and remains completely dormant with zero background retry storms.',
    },
    {
      category: 'Privacy',
      question: 'Can I exclude sensitive websites (like banking, healthcare, or internal portals)?',
      answer: 'Yes. LifeMirror Desktop includes a Domain Exclusion List in Settings. When a website matches an excluded domain (e.g. your bank or health portal), its URL and window title are immediately suppressed from focus logging. Additionally, when deleting records, LifeMirror enforces PRAGMA secure_delete = ON with WAL checkpoint truncation to physically overwrite unallocated disk pages and prevent forensic recovery.',
    },
    {
      category: 'Setup',
      question: 'Do I need a high-end GPU or powerful computer to run LifeMirror Desktop?',
      answer: 'Not at all. LifeMirror Desktop is built natively in Rust with Tauri 2.0. The core application is ultra-lightweight (~15MB installer, <50MB RAM). It runs smoothly on any basic laptop or desktop without needing a dedicated GPU or high-end CPU. A GPU is only relevant if you choose Continuous Background AI mode on a desktop workstation.',
    },
    {
      category: 'Features',
      question: 'How does the Knowledge Vault and autonomous note-taking work?',
      answer: 'LifeMirror automatically organizes your work sessions, projects, and periodic reviews into a local plain-text Markdown vault located in ~/Documents/LifeMirror Vault/. Inspired by Andrej Karpathy\'s LLM Wiki architecture, your activity is synthesized with standard YAML frontmatter, bidirectional [[wikilinks]], and formatted executive KPI dashboards. You can browse, search, and edit notes inside LifeMirror or click "Open in Obsidian" to view your graph in Obsidian, Logseq, or VS Code with 1 click.',
    },
    {
      category: 'Features',
      question: 'How does the "Don\'t Make Me Think" 3-tier periodic notes hierarchy work?',
      answer: 'To prevent cognitive fatigue and information overload, LifeMirror enforces a progressive drill-down hierarchy: Monthly Reviews link strictly to Weekly Reviews; Weekly Reviews link strictly to the 7 Daily Reviews; and Daily Reviews link to curated major work sessions (>2m). Macro reviews stay clean, concise, and scannable, while interactive breadcrumbs allow instant 1-click drill-up and drill-down.',
    },
    {
      category: 'Ecosystem',
      question: 'Where can I install the companion browser extension?',
      answer: 'Directly from the official Chrome Web Store. It works seamlessly across Google Chrome, Brave, Microsoft Edge, Arc, Opera, Vivaldi, and all Chromium browsers via secure Native Messaging stdio pipes with zero open network ports.',
    },
    {
      category: 'Ecosystem',
      question: 'Is there a mobile version of LifeMirror Desktop?',
      answer: 'Yes! LifeMirror for Android is available on Google Play as an independent, 100% offline companion. Both apps share our strict privacy philosophy: zero cloud accounts, zero telemetry, and complete on-device local storage. It lets you reflect on your phone habits and screen time on the go.',
    },
    {
      category: 'Privacy',
      question: 'Does any of my activity data or browser history leave my computer?',
      answer: 'By default, zero bytes leave your host machine. Your activity logs are encrypted on disk using SQLCipher AES-256 with OpenSSL. If you choose to enable Cloud AI (BYOK), data transmission is strictly opt-in and gated behind an explicit Privacy & Data Impact Review with an interactive live payload preview. Even in Cloud mode, incognito sessions and excluded domains are strictly scrubbed, while passwords, keystrokes, clipboard, screen captures, and local databases are never transmitted.',
    },
    {
      category: 'Privacy',
      question: 'How does Chrome browser tab tracking work without opening network ports?',
      answer: 'Through Chrome\'s Native Messaging API over secure stdio stdin/stdout pipes. Unlike web-based trackers that spin up unencrypted local HTTP servers or WebSockets, LifeMirror opens zero listening network ports on your machine.',
    },
    {
      category: 'Licensing',
      question: 'Is LifeMirror Desktop completely free to use?',
      answer: 'Yes, 100% free and open-source forever under the MIT license. There are no subscriptions, ads, or feature paywalls. If you find the utility valuable and want to support our independent development, you can voluntarily buy us a coffee or sponsor us on GitHub.',
    },
    {
      category: 'Features',
      question: 'How does The Living Mirror analyze apps and websites without cloud trackers or noisy charts?',
      answer: 'Instead of guilt-inducing app leaderboards or pie charts, LifeMirror runs a 100% local SQL transition analysis over your last 14 days to surface one clear behavioral truth at a time: Craft Bridges (short docs/repo lookups that return to deep work), Streak Triggers (apps or feeds that precede rapid switching), and personal site Tipping Points. It requires at least 3 visits across 2 days, ignores after-hours rest past 8:00 PM, and strictly filters out all excluded domains.',
    },
    {
      category: 'Features',
      question: 'What happens when I toggle Incognito Mode?',
      answer: 'Toggling Incognito Mode instantly wipes in-memory active session caches, displays a frosted glass lockout message, halts all database write transactions, and shifts AI chat routing to a volatile, non-saved memory array to guarantee complete privacy.',
    },
    {
      category: 'Features',
      question: 'How does Active Interdiction block distracting applications?',
      answer: 'Active Interdiction operates in two phases: Phase 1 uses a hyper-fast Regex Engine to match window titles against user-defined blacklists. Phase 2 asynchronously pings your optional local AI against your active goal (e.g. "Writing Rust Code"). When a distraction is detected, an always-on-top glassmorphic overlay blocks the window.',
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)] text-center">
      <div className="mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold">
          Frequently Asked Questions
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Everything You Need to Know
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Clear answers about local encryption, optional Ollama setup, native stdio bridges, and open-source licensing.
        </p>
      </div>

      {/* Accordion Container */}
      <div className="max-w-3xl mx-auto space-y-4 text-left font-sans">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`glass-card p-6 border transition-all duration-300 ${
                isOpen ? 'border-violet-500/40 bg-violet-500/10' : 'border-[var(--border-glass)]'
              }`}
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between gap-4 text-left focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-violet-500/20 text-violet-600 dark:text-violet-300 uppercase border border-violet-500/30">
                    {faq.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {faq.question}
                  </h3>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-violet-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[var(--text-muted)] flex-shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="mt-4 pt-4 border-t border-[var(--border-glass)] text-xs sm:text-sm text-[var(--text-secondary)] font-mono leading-relaxed animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
