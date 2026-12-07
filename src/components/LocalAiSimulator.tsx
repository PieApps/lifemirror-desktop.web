import React, { useState, useEffect } from 'react';
import { MOCK_AI_REFLECTIONS } from '../data/demoData';
import {
  Bot,
  Terminal,
  CheckCircle2,
  ChevronRight,
  Code,
  Sparkles,
  Shield,
  Cpu,
  FileText,
  Zap,
  Wind,
  Battery,
  Clock,
  Cloud,
  ExternalLink,
  Eye,
  Trash2,
  Lock,
  AlertTriangle,
} from 'lucide-react';

export const LocalAiSimulator: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'on_demand' | 'cloud' | 'standalone' | 'continuous'>('on_demand');
  const [selectedPromptIndex, setSelectedPromptIndex] = useState<number | null>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPayloadInspector, setShowPayloadInspector] = useState(false);
  const [cloudProvider, setCloudProvider] = useState<'groq' | 'openai' | 'openrouter'>('groq');
  const [showCloudDisclosure, setShowCloudDisclosure] = useState(false);
  const [isKeyRevoked, setIsKeyRevoked] = useState(false);

  const startStreamingText = (fullText: string) => {
    setIsGenerating(true);
    setDisplayedText('');
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 20);
  };

  const handleGenerateSummary = () => {
    setSelectedPromptIndex(null);
    if (activeMode === 'cloud') {
      const badge = cloudProvider === 'groq'
        ? '[Cloud: Groq]\n\n'
        : cloudProvider === 'openai'
        ? '[Cloud: OpenAI]\n\n'
        : '[Cloud: OpenRouter]\n\n';
      startStreamingText(badge + MOCK_AI_REFLECTIONS.dailySummary);
    } else {
      const badge = '[On-Device Private AI]\n\n';
      startStreamingText(badge + MOCK_AI_REFLECTIONS.dailySummary);
    }
  };

  const handleSelectChatQuery = (idx: number) => {
    setSelectedPromptIndex(idx);
    startStreamingText(MOCK_AI_REFLECTIONS.chatResponses[idx].response);
  };

  useEffect(() => {
    if (activeMode === 'on_demand' || activeMode === 'cloud') {
      handleGenerateSummary();
    }
  }, [activeMode, cloudProvider]);

  return (
    <section id="ai-experience" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--border-glass)] text-center">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          Your Choice of Intelligence
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Helpful Reflections — Local, Cloud, or None at All
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base mb-8">
          LifeMirror works completely without AI. If you want daily summaries, you decide how they run: 100% privately on your computer, through your own cloud AI account, or turned off completely.
        </p>

        {/* 4-Mode Selector with Accessible ARIA Tabs */}
        <div 
          role="tablist"
          aria-label="AI Mode Selector"
          className="inline-flex flex-wrap items-center justify-center p-1.5 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-glass)] shadow-lg max-w-3xl mx-auto gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'on_demand'}
            onClick={() => { setActiveMode('on_demand'); setIsKeyRevoked(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeMode === 'on_demand'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/25 ring-2 ring-violet-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-cyan-300" />
            <span>Private on Your Device (Default)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'cloud'}
            onClick={() => { setActiveMode('cloud'); setIsKeyRevoked(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeMode === 'cloud'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25 ring-2 ring-sky-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Cloud className="w-3.5 h-3.5 text-sky-200" />
            <span>Your Own Cloud AI</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'standalone'}
            onClick={() => setActiveMode('standalone')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeMode === 'standalone'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/25 ring-2 ring-emerald-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>No AI Needed</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'continuous'}
            onClick={() => setActiveMode('continuous')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeMode === 'continuous'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 ring-2 ring-amber-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-amber-200" />
            <span>Always-On Desktop</span>
          </button>
        </div>
      </div>

      {activeMode === 'on_demand' && (
        /* On-Demand Local Mode */
        <div role="tabpanel" aria-label="Private On-Device AI Panel" className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Sidebar Controls */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-cyan-400 mb-4 bg-cyan-500/10 p-2.5 rounded-xl border border-cyan-500/20">
                <Wind className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-semibold">Quiet &amp; Cool: Zero Fan Noise</span>
              </div>

              <div className="text-xs text-[var(--text-muted)] mb-4 leading-relaxed">
                100% offline. Nothing runs silently in the background—AI only wakes up when you ask:
              </div>

              <button
                type="button"
                onClick={handleGenerateSummary}
                disabled={isGenerating}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium text-xs mb-6 hover:from-violet-500 hover:to-indigo-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 cursor-pointer"
              >
                <Bot className="w-4 h-4" />
                <span>Summarize My Day</span>
              </button>

              <div className="text-xs text-[var(--text-muted)] mb-3 font-medium">Try asking a question:</div>
              <div className="space-y-2">
                {MOCK_AI_REFLECTIONS.chatResponses.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectChatQuery(idx)}
                    disabled={isGenerating}
                    className={`w-full text-left p-3 rounded-xl text-xs transition-all border cursor-pointer ${
                      selectedPromptIndex === idx
                        ? 'bg-violet-500/20 text-violet-600 dark:text-violet-300 border-violet-500/40 font-medium'
                        : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] border-[var(--border-glass)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.query}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowPayloadInspector(!showPayloadInspector)}
              className="mt-6 flex items-center justify-between text-xs text-cyan-400 hover:text-cyan-300 transition-colors pt-4 border-t border-[var(--border-glass)] cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                See technical data preview
              </span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showPayloadInspector ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {/* Live Streaming View */}
          <div className="md:col-span-2 glass-card p-6 border border-violet-500/30 flex flex-col justify-between relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-[var(--border-glass)] gap-2">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] font-medium">
                <Terminal className="w-4 h-4 text-violet-400" />
                <span>Private On-Device Assistant</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Battery className="w-3 h-3" />
                <span>100% Offline • Battery Friendly</span>
              </div>
            </div>

            <div className="flex-1 bg-black/60 rounded-xl p-5 border border-white/5 text-xs sm:text-sm leading-relaxed text-gray-200 min-h-[180px] whitespace-pre-wrap">
              {displayedText}
              {isGenerating && <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />}
            </div>

            {/* Reassurance Banner */}
            <div className="mt-4 p-3 rounded-xl bg-violet-950/40 border border-violet-500/20 text-xs text-violet-300 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Quiet When You Don&apos;t Need It:</strong> If local AI isn&apos;t installed or running, LifeMirror stays completely silent with zero battery drain or popups.
              </span>
            </div>

            {/* Expandable Technical Preview */}
            {showPayloadInspector && (
              <div className="mt-4 p-4 rounded-xl bg-black/90 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 overflow-x-auto">
                <div className="text-[10px] text-gray-400 mb-2">// Technical view: exact on-device request (never leaves your computer)</div>
                <pre>{JSON.stringify({
                  model: "llama3.2",
                  prompt: "Summarize today's focus: 1.5h Notion, 45m Chrome research, 1 Focus Shield pause.",
                  stream: true,
                  options: { temperature: 0.2 }
                }, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      )}

      {activeMode === 'cloud' && (
        /* Cloud AI Interactive Demo */
        <div role="tabpanel" aria-label="Your Own Cloud AI Panel" className="max-w-4xl mx-auto glass-card p-6 sm:p-8 border border-sky-500/30 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[var(--border-glass)] gap-3">
            <div className="flex items-center gap-2 text-xs text-sky-400">
              <Cloud className="w-4 h-4" />
              <span className="font-bold">Connect Your Own Cloud AI Account</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
              <span className="px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                Zero Downloads • Works Fast on Any Laptop
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Provider Chooser */}
            <div className="space-y-3">
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-medium">Choose a Provider:</div>
              <div className="space-y-2">
                {[
                  { id: 'groq', name: 'Groq', model: 'Ultra-fast summaries', notice: 'Generous Free Tier' },
                  { id: 'openai', name: 'OpenAI', model: 'GPT-4o Mini', notice: 'Pay-as-you-go (~$0.01/mo)' },
                  { id: 'openrouter', name: 'OpenRouter', model: 'Many free & paid models', notice: 'Flexible Switcher' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { setCloudProvider(p.id as any); setIsKeyRevoked(false); }}
                    className={`w-full text-left p-3 rounded-xl text-xs transition-all border cursor-pointer ${
                      cloudProvider === p.id
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 ring-1 ring-sky-400'
                        : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] border-[var(--border-glass)] hover:bg-[var(--bg-card-hover)]'
                    }`}
                  >
                    <div className="font-bold text-[var(--text-primary)]">{p.name}</div>
                    <div className="text-[11px] text-gray-400 truncate">{p.model}</div>
                    <div className="text-[10px] text-sky-400 mt-1 font-semibold">{p.notice}</div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowCloudDisclosure(!showCloudDisclosure)}
                className="w-full mt-4 py-2.5 px-3 rounded-xl bg-[var(--bg-glass)] border border-sky-500/30 text-sky-300 text-xs flex items-center justify-between hover:bg-sky-500/10 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-sky-400" />
                  See Exactly What&apos;s Shared
                </span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showCloudDisclosure ? 'rotate-90' : ''}`} />
              </button>
            </div>

            {/* Streaming Output */}
            <div className="md:col-span-2 flex flex-col justify-between bg-black/60 rounded-xl p-5 border border-white/5 text-xs sm:text-sm">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-gray-400 text-[11px]">
                  <span className="flex items-center gap-1.5 text-sky-300">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    Your key stays encrypted on your computer
                  </span>
                  <span className="text-emerald-400 text-[10px]">Connected</span>
                </div>

                {isKeyRevoked ? (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs text-center py-8">
                    <Trash2 className="w-6 h-6 mx-auto mb-2 text-amber-400" />
                    <strong>Key Removed:</strong> Your API key has been deleted and LifeMirror is back to 100% offline mode.
                  </div>
                ) : (
                  <div className="text-gray-200 leading-relaxed min-h-[140px] whitespace-pre-wrap">
                    {displayedText}
                    {isGenerating && <span className="inline-block w-2 h-4 bg-sky-400 ml-1 animate-pulse" />}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-gray-400">
                  Pauses automatically when you step away so you never get surprise bills.
                </span>
                <button
                  type="button"
                  onClick={() => setIsKeyRevoked(true)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[11px] border border-rose-500/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Disconnect Key
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Cloud Disclosure Box */}
          {showCloudDisclosure && (
            <div className="p-4 sm:p-5 rounded-xl bg-black/80 border border-sky-500/30 text-xs animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <span className="font-bold text-sky-300 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-sky-400" />
                  Live Transparency Preview
                </span>
                <span className="text-[11px] text-gray-400">Only what you see below is shared</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-3">
                <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-500/20">
                  <div className="text-sky-300 font-bold mb-1">What Is Shared (Only When You Ask):</div>
                  <ul className="text-gray-300 space-y-1 list-disc list-inside text-[11px]">
                    <li>App names (e.g., Notion, Chrome)</li>
                    <li>Window titles of non-private sessions</li>
                    <li>How long you stayed focused</li>
                  </ul>
                </div>
                <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/20">
                  <div className="text-rose-300 font-bold mb-1">What NEVER Leaves Your Device:</div>
                  <ul className="text-gray-300 space-y-1 list-disc list-inside text-[11px]">
                    <li>Private / Incognito browsing</li>
                    <li>Hidden sites (banking, health, personal portals)</li>
                    <li>Passwords, keystrokes, clipboard, or screenshots</li>
                  </ul>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-black border border-white/10 text-[10px] font-mono text-gray-300 overflow-x-auto">
                <pre>{JSON.stringify({
                  model: cloudProvider === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini',
                  messages: [
                    { role: "system", content: "You are LifeMirror's mindful daily reflection assistant." },
                    { role: "user", content: "Sessions: 1h 30m Notion (Q3 Story), 45m Chrome (Research). [Private sessions omitted]. Please summarize my focus." }
                  ]
                }, null, 2)}</pre>
              </div>
            </div>
          )}
        </div>
      )}

      {activeMode === 'standalone' && (
        /* Standalone Mode Demonstration */
        <div role="tabpanel" aria-label="No AI Needed Panel" className="max-w-4xl mx-auto glass-card p-8 border border-emerald-500/30 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[var(--border-glass)] gap-3">
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-bold">Pure Offline Mode — Zero AI Required</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
              <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Zero Downloads • Ultra-Fast • Battery Safe
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Instant Daily Breakdowns
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  See your total focus hours, top apps, and browser tabs immediately—calculated right on your computer with zero AI needed.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  Private Personal Journal
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Jot down daily thoughts, wins, and session notes in your own encrypted local journal—safe and accessible anytime.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-300">
                💡 <strong>Always Your Choice:</strong> Want automated summaries later? Turn on private AI anytime in Settings. Otherwise, LifeMirror stays 100% complete without it.
              </div>
            </div>

            <div className="bg-black/60 rounded-xl p-5 border border-white/5 text-xs text-gray-200 flex flex-col justify-between">
              <div>
                <div className="text-emerald-400 font-bold mb-3 flex items-center gap-2">
                  <span>📊 Today&apos;s Focus Overview</span>
                </div>
                <div className="space-y-2 text-xs text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Deep Work Duration:</span>
                    <span className="font-bold text-white">4h 30m</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Top Focus App:</span>
                    <span className="font-bold text-white">Notion (1h 30m)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Browser Tabs Grouped:</span>
                    <span className="font-bold text-white">3 Research Tabs</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Distractions Paused:</span>
                    <span className="font-bold text-emerald-400">1 Blocked (Reddit)</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Personal Note:</div>
                  <p className="text-xs italic text-gray-300">
                    &ldquo;Outlined the Q3 launch story and stayed completely off social media this morning.&rdquo;
                  </p>
                </div>
              </div>

              <div className="text-[11px] text-emerald-400 mt-4 pt-2 border-t border-white/5">
                ✓ Instant • 100% Offline • Zero AI Needed
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMode === 'continuous' && (
        /* Continuous Mode Demonstration */
        <div role="tabpanel" aria-label="Always-On Desktop Mode Panel" className="max-w-4xl mx-auto glass-card p-8 border border-amber-500/30 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[var(--border-glass)] gap-3">
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <Cpu className="w-4 h-4" />
              <span className="font-bold">Always-On Summaries (For Powerful Desktop PCs)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
              <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Automatic Background Notes • Plugged-In Computers
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  Smooth Computer Startup
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Waits 3 minutes after you turn on your computer before starting any background reflection work, so your startup stays fast.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  Smart Overlap Protection
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Ensures background reflections run one at a time cleanly so your system never slows down during heavy creative work.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                ⚙️ <strong>Best for Desktops:</strong> Recommended for plugged-in computers with dedicated graphics. Disabled automatically if you use a cloud AI key so you never incur accidental charges.
              </div>
            </div>

            <div className="bg-black/60 rounded-xl p-5 border border-white/5 text-xs text-gray-200 flex flex-col justify-between">
              <div>
                <div className="text-amber-400 font-bold mb-3 flex items-center gap-2">
                  <span>🔄 Background Reflection Schedule</span>
                </div>
                <div className="space-y-2 text-xs text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Session Grouping:</span>
                    <span className="font-bold text-amber-400">Every 60 seconds</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Automatic Recap Check:</span>
                    <span className="font-bold text-white">Every 10 minutes (when idle)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Startup Delay:</span>
                    <span className="font-bold text-emerald-400">3 minutes (Completed)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Status:</span>
                    <span className="font-bold text-white">Ready &amp; Quiet</span>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-amber-400 mt-4 pt-2 border-t border-white/5">
                ⚡ Desktop Mode • Runs 100% Offline • No Cloud Needed
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};