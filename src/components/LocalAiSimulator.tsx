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
        ? '[Cloud: Groq llama-3.3-70b-versatile]\n\n'
        : cloudProvider === 'openai'
        ? '[Cloud: OpenAI gpt-4o-mini]\n\n'
        : '[Cloud: OpenRouter llama-3.3-70b-instruct]\n\n';
      startStreamingText(badge + MOCK_AI_REFLECTIONS.dailySummary);
    } else {
      const badge = '[Local: llama3.2]\n\n';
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
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          Intelligent Architecture
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] mt-3 mb-4">
          Flexible AI: Private Local or Opt-In Cloud
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base mb-8">
          LifeMirror is private by default and local-first. You choose how reflections are computed: 100% offline on your machine (Ollama), instant cloud inference with Bring-Your-Own-Key (Groq, OpenAI), or track purely without AI.
        </p>

        {/* 4-Mode Selector with Accessible ARIA Tabs */}
        <div 
          role="tablist"
          aria-label="AI Engine Mode Selector"
          className="inline-flex flex-wrap items-center justify-center p-1.5 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-glass)] shadow-lg max-w-3xl mx-auto gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'on_demand'}
            onClick={() => { setActiveMode('on_demand'); setIsKeyRevoked(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeMode === 'on_demand'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/25 ring-2 ring-violet-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-cyan-300" />
            <span>On-Device Local AI (Default)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'cloud'}
            onClick={() => { setActiveMode('cloud'); setIsKeyRevoked(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeMode === 'cloud'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25 ring-2 ring-sky-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Cloud className="w-3.5 h-3.5 text-sky-200" />
            <span>Online Service (Cloud BYOK)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'standalone'}
            onClick={() => setActiveMode('standalone')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeMode === 'standalone'
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/25 ring-2 ring-emerald-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Track without AI (Skip)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'continuous'}
            onClick={() => setActiveMode('continuous')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
              activeMode === 'continuous'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 ring-2 ring-amber-400/50'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-amber-200" />
            <span>Continuous (GPU Workstations)</span>
          </button>
        </div>
      </div>

      {activeMode === 'on_demand' && (
        /* On-Demand Local Mode */
        <div role="tabpanel" aria-label="On-Device Local AI Panel" className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Sidebar Controls */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-4 bg-cyan-500/10 p-2.5 rounded-xl border border-cyan-500/20">
                <Wind className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-semibold">Quiet &amp; Cool: Zero Fan Noise</span>
              </div>

              <div className="text-[11px] font-mono text-[var(--text-muted)] mb-4 leading-relaxed">
                100% offline. Background LLM loops are paused. The model computes on-device strictly when summoned:
              </div>

              <button
                type="button"
                onClick={handleGenerateSummary}
                disabled={isGenerating}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium text-xs mb-6 hover:from-violet-500 hover:to-indigo-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 cursor-pointer"
              >
                <Bot className="w-4 h-4" />
                <span>Reflect with Local AI</span>
              </button>

              <div className="text-xs font-mono text-[var(--text-muted)] mb-3">On-Demand Chat Queries:</div>
              <div className="space-y-2">
                {MOCK_AI_REFLECTIONS.chatResponses.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectChatQuery(idx)}
                    disabled={isGenerating}
                    className={`w-full text-left p-3 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                      selectedPromptIndex === idx
                        ? 'bg-violet-500/20 text-violet-600 dark:text-violet-300 border-violet-500/40'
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
              className="mt-6 flex items-center justify-between text-[11px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors pt-4 border-t border-[var(--border-glass)] cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                Payload Inspector
              </span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showPayloadInspector ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {/* Live Terminal Streaming View */}
          <div className="md:col-span-2 glass-card p-6 border border-violet-500/30 flex flex-col justify-between relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-[var(--border-glass)] gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <Terminal className="w-4 h-4 text-violet-400" />
                <span>On-Demand Localhost Stream (localhost:11434)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Battery className="w-3 h-3" />
                <span>100% Offline • Battery Optimized</span>
              </div>
            </div>

            <div className="flex-1 bg-black/60 rounded-xl p-5 border border-white/5 font-mono text-xs sm:text-sm leading-relaxed text-gray-200 min-h-[180px]">
              {displayedText}
              {isGenerating && <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />}
            </div>

            {/* Circuit Breaker Guarantee Banner */}
            <div className="mt-4 p-3 rounded-xl bg-violet-950/40 border border-violet-500/20 text-[11px] font-mono text-violet-300 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Fail-Fast Circuit Breaker:</strong> If Ollama is offline, the app executes a sub-second (600ms) check and remains 100% dormant. Zero socket hangs, zero background retry storms.
              </span>
            </div>

            {/* Expandable JSON Inspector */}
            {showPayloadInspector && (
              <div className="mt-4 p-4 rounded-xl bg-black/90 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 overflow-x-auto">
                <div className="text-[10px] text-gray-400 mb-2">// Direct JSON POST payload sent to localhost:11434/api/generate strictly on-demand</div>
                <pre>{JSON.stringify({
                  model: "llama3.2",
                  prompt: "Summarize today's focus metrics: 1.5h VS Code, 45m Chrome, 1 Shield deflection.",
                  stream: true,
                  options: { temperature: 0.2 }
                }, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      )}

      {activeMode === 'cloud' && (
        /* Cloud AI (BYOK) Interactive Demo */
        <div role="tabpanel" aria-label="Online Service Cloud AI Panel" className="max-w-4xl mx-auto glass-card p-6 sm:p-8 border border-sky-500/30 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[var(--border-glass)] gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
              <Cloud className="w-4 h-4" />
              <span className="font-bold">Online Service Mode (Bring Your Own Key)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
              <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                0 MB Download • Runs Fast on Any Laptop
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Provider Chooser */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">Select Preset:</div>
              <div className="space-y-2">
                {[
                  { id: 'groq', name: 'Groq Cloud', model: 'llama-3.3-70b-versatile', notice: 'Generous Free Tier' },
                  { id: 'openai', name: 'OpenAI', model: 'gpt-4o-mini', notice: 'Pay-as-you-go (~$0.01/mo)' },
                  { id: 'openrouter', name: 'OpenRouter', model: 'llama-3.3-70b-instruct:free', notice: 'Multi-host Router' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { setCloudProvider(p.id as any); setIsKeyRevoked(false); }}
                    className={`w-full text-left p-3 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                      cloudProvider === p.id
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 ring-1 ring-sky-400'
                        : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] border-[var(--border-glass)] hover:bg-[var(--bg-card-hover)]'
                    }`}
                  >
                    <div className="font-bold text-[var(--text-primary)]">{p.name}</div>
                    <div className="text-[10px] text-gray-400 truncate">{p.model}</div>
                    <div className="text-[9px] text-sky-400 mt-1 font-semibold">{p.notice}</div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowCloudDisclosure(!showCloudDisclosure)}
                className="w-full mt-4 py-2.5 px-3 rounded-xl bg-[var(--bg-glass)] border border-sky-500/30 text-sky-300 text-xs font-mono flex items-center justify-between hover:bg-sky-500/10 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-sky-400" />
                  Privacy &amp; Data Review
                </span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showCloudDisclosure ? 'rotate-90' : ''}`} />
              </button>
            </div>

            {/* Streaming Output with Provenance Badge */}
            <div className="md:col-span-2 flex flex-col justify-between bg-black/60 rounded-xl p-5 border border-white/5 font-mono text-xs">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-gray-400 text-[11px]">
                  <span className="flex items-center gap-1.5 text-sky-300">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    Encrypted SQLCipher Key • Outbound HTTPS Only
                  </span>
                  <span className="text-emerald-400 text-[10px]">Active</span>
                </div>

                {isKeyRevoked ? (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs text-center py-8">
                    <Trash2 className="w-6 h-6 mx-auto mb-2 text-amber-400" />
                    <strong>Key Purged &amp; Cloud Revoked:</strong> API key deleted from encrypted disk. Reverted to offline mode.
                  </div>
                ) : (
                  <div className="text-gray-200 leading-relaxed min-h-[140px] whitespace-pre-wrap">
                    {displayedText}
                    {isGenerating && <span className="inline-block w-2 h-4 bg-sky-400 ml-1 animate-pulse" />}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] text-gray-400">
                  Suspends background idle calls while AFK to prevent surprise bills.
                </span>
                <button
                  type="button"
                  onClick={() => setIsKeyRevoked(true)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[11px] font-mono border border-rose-500/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Revoke Key
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Cloud Disclosure / Payload Preview Box */}
          {showCloudDisclosure && (
            <div className="p-4 sm:p-5 rounded-xl bg-black/80 border border-sky-500/30 font-mono text-xs animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <span className="font-bold text-sky-300 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-sky-400" />
                  Interactive Real-Payload Preview
                </span>
                <span className="text-[10px] text-gray-400">Exact data leaving your device</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] mb-3">
                <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-500/20">
                  <div className="text-sky-300 font-bold mb-1">What Leaves Your Device:</div>
                  <ul className="text-gray-300 space-y-1 list-disc list-inside text-[10px]">
                    <li>Application names (e.g. VS Code, Chrome)</li>
                    <li>Window and session titles</li>
                    <li>Duration of active focus intervals</li>
                  </ul>
                </div>
                <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/20">
                  <div className="text-rose-300 font-bold mb-1">What NEVER Leaves Your Device:</div>
                  <ul className="text-gray-300 space-y-1 list-disc list-inside text-[10px]">
                    <li>Incognito browsing (strictly scrubbed)</li>
                    <li>Excluded domains (e.g. banking, healthcare)</li>
                    <li>Keystrokes, passwords, clipboard, screen captures</li>
                  </ul>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-black border border-white/10 text-[10px] text-gray-300 overflow-x-auto">
                <pre>{JSON.stringify({
                  model: cloudProvider === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini',
                  messages: [
                    { role: "system", content: "You are LifeMirror's mindful daily reflection assistant." },
                    { role: "user", content: "Sessions: 1h 30m Visual Studio Code (App.tsx), 45m Google Chrome (Docs). [Incognito session omitted]. Please summarize my focus." }
                  ]
                }, null, 2)}</pre>
              </div>
            </div>
          )}
        </div>
      )}

      {activeMode === 'standalone' && (
        /* Standalone Mode Demonstration */
        <div role="tabpanel" aria-label="Track without AI Panel" className="max-w-4xl mx-auto glass-card p-8 border border-emerald-500/30 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[var(--border-glass)] gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-bold">LifeMirror Desktop Standalone Core Active</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                0% GPU • ~38MB RAM • No AI or Ollama Needed
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Instant Local SQLite Metrics
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Focus statistics and session durations are aggregated on your machine in microseconds using pure SQLCipher queries. No AI processing required.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  Encrypted Manual Reflection Journal
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Capture thoughts, milestones, and daily notes in an encrypted local Markdown journal. Saved safely on your disk with AES-256 encryption.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-300">
                💡 <strong>Customer Choice:</strong> Want automated AI reflections later? Configure On-Device Ollama or enter a Cloud API key anytime from Settings. If not, LifeMirror Desktop remains complete, ultra-fast, and battery-friendly.
              </div>
            </div>

            <div className="bg-black/60 rounded-xl p-5 border border-white/5 font-mono text-xs text-gray-200 flex flex-col justify-between">
              <div>
                <div className="text-emerald-400 font-bold mb-3 flex items-center gap-2">
                  <span>📊 Today's Focus Overview (Instant SQLite Rollup)</span>
                </div>
                <div className="space-y-2 text-[11px] text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Deep Work Duration:</span>
                    <span className="font-bold text-white">4h 30m</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Top Application:</span>
                    <span className="font-bold text-white">Visual Studio Code (1h 30m)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Chrome Tabs Logged:</span>
                    <span className="font-bold text-white">4 Tabs via Stdio Pipe</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Distractions Shielded:</span>
                    <span className="font-bold text-emerald-400">1 Repelled (Reddit regex match)</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Encrypted Manual Note:</div>
                  <p className="text-xs italic text-gray-300">
                    "Completed the core Rust focus loop and verified zero telemetry. Productive flow state today."
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-emerald-400 font-mono mt-4 pt-2 border-t border-white/5">
                ✓ Rendered in 0.4ms • 100% Offline • Zero LLM Tokens Used
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMode === 'continuous' && (
        /* Continuous Mode Demonstration */
        <div role="tabpanel" aria-label="Workstation Continuous Mode Panel" className="max-w-4xl mx-auto glass-card p-8 border border-amber-500/30 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[var(--border-glass)] gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-amber-400">
              <Cpu className="w-4 h-4" />
              <span className="font-bold">Continuous Background Processing (Workstation Mode)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Periodic Embeddings • 3m Boot Grace Period • For Dedicated GPUs
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  3-Minute Boot Grace Period
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  When enabled, the background worker sleeps for the first 180 seconds after boot to ensure OS startup and login scripts finish without CPU/GPU contention.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)]">
                <div className="text-xs font-bold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  Atomic Sync De-duplication Guard
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Background memory sync utilizes an atomic boolean lock (<code className="text-cyan-300">IS_SYNCING</code>) to guarantee forward passes never pile up or overlap during heavy tasks.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-300">
                ⚙️ <strong>Configuration Notice:</strong> Designed specifically for plugged-in desktop PCs with dedicated GPUs. When Cloud AI is active, continuous background loops remain dormant to prevent unintended API billing.
              </div>
            </div>

            <div className="bg-black/60 rounded-xl p-5 border border-white/5 font-mono text-xs text-gray-200 flex flex-col justify-between">
              <div>
                <div className="text-amber-400 font-bold mb-3 flex items-center gap-2">
                  <span>🔄 Background Worker State</span>
                </div>
                <div className="space-y-2 text-[11px] text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Memory Queue Sync:</span>
                    <span className="font-bold text-amber-400">Every 60s (Periodic Flush)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Idle Reflection Check:</span>
                    <span className="font-bold text-white">Every 10m (Active Window Pause)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Boot Delay Status:</span>
                    <span className="font-bold text-emerald-400">Grace Period Elapsed (Active)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span>Atomic Lock (IS_SYNCING):</span>
                    <span className="font-bold text-white">Idle (0 Queued Threads)</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-amber-400 font-mono mt-4 pt-2 border-t border-white/5">
                ⚡ Workstation Mode • Background Indexing • Dedicated GPU Recommended
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};