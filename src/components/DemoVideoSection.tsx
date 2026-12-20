import React, { useEffect, useRef, useState } from 'react';
import { Play, ShieldCheck, Clock } from 'lucide-react';

interface DemoChapter {
  label: string;
  time: number;
  display: string;
}

const DEMO_CHAPTERS: DemoChapter[] = [
  { label: 'S-Curve & Live Resume', time: 4, display: '0:04' },
  { label: 'Chrome Extension', time: 16, display: '0:16' },
  { label: 'Distraction Toast', time: 24, display: '0:24' },
  { label: 'Session Drawer', time: 31, display: '0:31' },
  { label: 'Goal & Focus Mode', time: 40, display: '0:40' },
  { label: '⌘K Search', time: 49, display: '0:49' },
  { label: 'Ask LifeMirror AI', time: 56, display: '0:56' },
  { label: 'Notes Vault', time: 65, display: '1:05' },
  { label: 'Daily Review', time: 74, display: '1:14' },
];

export const DemoVideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeChapter, setActiveChapter] = useState<number>(0);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const videoSrc = `${baseUrl}lifemirror-demo.mp4`;
  const posterSrc = `${baseUrl}demo-poster.jpg`;

  // Fallback for browsers without native <video loading="lazy"> support
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const supportsNativeLazy = 'loading' in HTMLMediaElement.prototype;
    if (supportsNativeLazy) return;

    video.dataset.poster = posterSrc;
    video.removeAttribute('poster');
    video.preload = 'none';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (video.dataset.poster) {
            video.poster = video.dataset.poster;
            delete video.dataset.poster;
          }
          video.preload = 'metadata';
          video.load();
          observer.unobserve(video);
        }
      },
      { rootMargin: '250px 0px' },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [posterSrc]);

  const handleJumpToChapter = (time: number, idx: number) => {
    const video = videoRef.current;
    if (!video) return;
    setActiveChapter(idx);
    video.currentTime = time;
    void video.play().catch(() => {});
  };

  return (
    <section id="demo-video" className="py-12 pt-16 scroll-mt-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Self-Hosted Video • Zero Third-Party Trackers</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mb-3">
          See LifeMirror in Action
        </h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm sm:text-base">
          An 85-second walkthrough of the S-Curve timeline, Chrome Companion Side Panel, Distraction Toast, Focus Mode, on-device AI, and Obsidian-ready notes.
        </p>
      </div>

      <div className="glass-card p-3 sm:p-4 border border-violet-500/30 rounded-3xl shadow-2xl shadow-violet-950/20">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between px-3 pb-3 mb-2 border-b border-[var(--border-glass)] text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-medium text-[var(--text-primary)]">
              LifeMirror Desktop v1.5.0 + Chrome Companion
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
            <Clock className="w-3 h-3 text-violet-400" />
            1:25
          </span>
        </div>

        {/* Native Video Player */}
        <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10">
          <video
            ref={videoRef}
            width={1440}
            height={900}
            controls
            playsInline
            preload="metadata"
            poster={posterSrc}
            aria-label="LifeMirror Desktop and Chrome Companion Extension 85-second walkthrough video"
            className="w-full h-auto aspect-[16/10] block bg-black"
            {...({ loading: 'lazy' } as React.VideoHTMLAttributes<HTMLVideoElement>)}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        {/* Interactive Chapter Jump Pills */}
        <div className="mt-3 pt-3 border-t border-[var(--border-glass)] flex flex-wrap items-center justify-center gap-2">
          {DEMO_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeChapter;
            return (
              <button
                key={chapter.label}
                type="button"
                onClick={() => handleJumpToChapter(chapter.time, idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-violet-600/15 dark:bg-violet-600/20 text-violet-700 dark:text-violet-300 border-violet-500/40'
                    : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-500/30 border-[var(--border-glass)]'
                }`}
              >
                <Play className="w-3 h-3 text-violet-400 shrink-0" />
                <span>{chapter.label}</span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{chapter.display}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
