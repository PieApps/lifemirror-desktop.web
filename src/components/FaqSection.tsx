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
      question: 'Why do I see a safety warning the first time I open LifeMirror?',
      answer: 'Because unsigned independent desktop builds without paid commercial signing certificates trigger a standard OS prompt on Windows and Mac. On Windows, click "More info" → "Run anyway". On Mac, open System Settings → Privacy & Security and click "Open Anyway". Every line of code is public on GitHub to inspect.',
    },
    {
      category: 'Setup',
      question: 'Do I need to install AI (like Ollama) to use LifeMirror?',
      answer: 'No. LifeMirror works 100% standalone right after you download it—timeline tracking, grouped browser tabs, personal notes, and the Focus Shield all work with zero AI. If you want daily AI reflections later, you can choose private on-device AI, connect your own cloud AI account, or keep AI turned off.',
    },
    {
      category: 'Performance',
      question: 'Will this slow down my laptop or drain my battery?',
      answer: 'Not at all. LifeMirror runs quietly using barely any memory or battery. By default, AI stays completely asleep until you click to ask a question, so your laptop stays cool and your fans stay silent.',
    },
    {
      category: 'Privacy',
      question: 'Can I hide sensitive websites like banking, healthcare, or private portals?',
      answer: 'Yes. You can exclude any website or app in Settings—or hide a site with one click right from your timeline. Excluded sites are never recorded or shown in your insights, and deleting any record overwrites it permanently.',
    },
    {
      category: 'Setup',
      question: 'Do I need a powerful computer or graphics card?',
      answer: 'No. LifeMirror opens fast and runs smoothly on any everyday laptop or desktop. A powerful graphics card only helps if you turn on Always-On automatic background AI on a plugged-in desktop PC.',
    },
    {
      category: 'Features',
      question: 'How does the personal Knowledge Vault and note-taking work?',
      answer: 'LifeMirror saves your work sessions and daily, weekly, and monthly summaries as clean plain-text Markdown notes in your Documents folder (~/Documents/LifeMirror Vault/). You can browse and edit them inside LifeMirror or open the folder in Obsidian, Logseq, or any text editor with one click.',
    },
    {
      category: 'Features',
      question: 'How do daily, weekly, and monthly reviews stay clutter-free?',
      answer: 'Monthly reviews highlight your big-picture momentum and link to Weekly reviews; Weekly reviews link cleanly to your 7 Daily reviews; and Daily reviews highlight your meaningful focus sessions (over 2 minutes) so you never drown in tiny details.',
    },
    {
      category: 'Ecosystem',
      question: 'Where do I get the browser companion extension?',
      answer: 'Install it in one click from the Chrome Web Store. It works on Chrome, Brave, Microsoft Edge, Arc, Opera, and Vivaldi, syncing your browser tabs directly to the desktop app on your computer without sending anything online.',
    },
    {
      category: 'Ecosystem',
      question: 'Is there a mobile app for my phone?',
      answer: 'Yes! LifeMirror for Android is available on Google Play as a 100% offline companion. Just like the desktop app, it needs no account, uses zero cloud servers, and keeps all your screen-time reflections on your phone.',
    },
    {
      category: 'Privacy',
      question: 'Does any of my activity or browsing history leave my computer?',
      answer: 'By default, nothing ever leaves your computer—your history is encrypted on your own drive. If you choose to connect your own cloud AI account later, you see a live preview of what will be shared first, and private sessions, excluded sites, passwords, and keystrokes are never sent.',
    },
    {
      category: 'Privacy',
      question: 'How does browser tracking work without opening internet connections?',
      answer: 'The browser extension talks directly to the desktop app through your browser\'s built-in local messaging channel—no background web servers or open ports are ever created.',
    },
    {
      category: 'Licensing',
      question: 'How is LifeMirror Desktop licensed?',
      answer: 'The full source code is publicly auditable on GitHub and free to compile for personal, educational, and evaluation use under LICENSE.md (legacy releases up to v1.5.0 remain MIT-licensed). Official pre-built bundles and commercial use are governed separately under EULA.md—with zero ads or cloud subscriptions.',
    },
    {
      category: 'Features',
      question: 'How does LifeMirror spot habits without guilt-inducing productivity scores?',
      answer: 'Instead of judging apps as "good" or "bad", LifeMirror looks privately at your past 14 days on your device to surface helpful patterns—like which quick lookups help you stay in deep work, and which websites tend to break your focus streak.',
    },
    {
      category: 'Features',
      question: 'What happens when I turn on Private Pause (Incognito) Mode?',
      answer: 'Recording pauses immediately, nothing is written to your timeline or disk, and any temporary session activity is wiped clean the moment you turn Private Pause back off.',
    },
    {
      category: 'Features',
      question: 'How does the Focus Shield block distracting sites?',
      answer: 'Tell LifeMirror what you\'re focusing on and pick the sites or apps you want to avoid. Whenever you drift into a distracting window, a calm full-screen reminder steps in to bring you back.',
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)] text-center">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
          Frequently Asked Questions
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Everything You Need to Know
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          Straightforward answers about privacy, setup, battery life, and how LifeMirror works.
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
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left focus:outline-none cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-violet-500/20 text-violet-600 dark:text-violet-300 uppercase border border-violet-500/30 shrink-0">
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
                <div className="mt-4 pt-4 border-t border-[var(--border-glass)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed animate-fadeIn">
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
