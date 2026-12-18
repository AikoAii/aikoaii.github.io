'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  ArrowUpRight,
  ArrowLeft,
  Disc3,
  AudioWaveform,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  portfolioConfig,
  pickText,
  type MusicTrackItem,
} from '@/lib/portfolio-config';
import { createSynthLoopUrl, type SynthLoopAsset } from '@/lib/audio-synth';
import InteractivePiano from '@/components/InteractivePiano';
import { CutoutStamp, OrbitSwoosh } from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

const STATIC_WAVEFORM_BARS = [
  18, 28, 44, 24, 38, 62, 46, 22, 34, 54, 68, 42, 26, 48, 60, 32, 20, 52, 70,
  44, 30, 56, 38, 24, 46, 64, 34, 20, 42, 54, 36, 26, 44, 30, 22, 16, 28, 40,
  24, 18,
];

const BAR_COUNT = STATIC_WAVEFORM_BARS.length;
const SVG_HEIGHT = 76;
const SVG_WIDTH = 400;

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function SoundNotesSection({
  isFocused = false,
}: {
  isFocused?: boolean;
}) {
  const { music, ui } = portfolioConfig;
  const {
    language,
    pianoMuted,
    pianoVolume,
    setPianoMuted,
    setPianoVolume,
    togglePianoMute,
    playClick,
    playHover,
    playZap,
    exitFocusedMode,
  } = usePortfolioExperience();

  const sectionRef = useRef<HTMLElement>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(isFocused);
  const [mobileTab, setMobileTab] = useState<'synth' | 'tracks'>('synth');

  // Shared Web Audio API refs (strictly scoped to Sound Notes piano + loop analyser)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const mediaElRef = useRef<HTMLAudioElement | null>(null);
  const mediaConnectedRef = useRef(false);
  const synthCacheRef = useRef<Map<string, SynthLoopAsset>>(new Map());

  // Direct SVG bar refs for smooth 60fps waveform rendering
  const barRectRefs = useRef<(SVGRectElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  const [activeNotes, setActiveNotes] = useState<string[]>([]);

  const volumeRef = useRef(pianoVolume);
  const isMutedRef = useRef(pianoMuted);
  useEffect(() => {
    volumeRef.current = pianoVolume;
  }, [pianoVolume]);
  useEffect(() => {
    isMutedRef.current = pianoMuted;
  }, [pianoMuted]);

  // Original Track List state (single track active at a time, loop enabled, no autoplay)
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isTrackPlaying, setIsTrackPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTimeRef = useRef(0);
  const durationRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setIsSectionVisible(isFocused ? true : visible);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    const handleVisibilityChange = () => {
      if (document.hidden && mediaElRef.current && !mediaElRef.current.paused) {
        mediaElRef.current.pause();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isFocused]);

  const ensureAudioGraph = useCallback(() => {
    if (typeof window === 'undefined') return null;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.8;

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(
          isMutedRef.current ? 0 : volumeRef.current,
          ctx.currentTime
        );

        masterGain.connect(analyser);
        analyser.connect(ctx.destination);

        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        masterGainRef.current = masterGain;
      } catch {
        return null;
      }
    }

    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    const analyser = analyserRef.current;
    if (!ctx || !masterGain || !analyser) return null;

    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    return { ctx, masterGain, analyser };
  }, []);

  // Sync piano & <audio> loop master volume with channel controls
  useEffect(() => {
    const target = pianoMuted ? 0 : pianoVolume;
    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    if (ctx && masterGain && ctx.state !== 'closed') {
      try {
        masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.015);
      } catch {
        // Ignore AudioContext error
      }
    }
    if (mediaElRef.current) {
      mediaElRef.current.volume = target;
    }
  }, [pianoVolume, pianoMuted]);

  // Cleanup AudioContext, generated blob URLs & RAF on unmount
  useEffect(() => {
    const synthCache = synthCacheRef.current;
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      for (const asset of synthCache.values()) {
        URL.revokeObjectURL(asset.url);
      }
      synthCache.clear();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Wire HTML5 <audio> events
  useEffect(() => {
    const el = mediaElRef.current;
    if (!el) return;

    const onTimeUpdate = () => {
      currentTimeRef.current = el.currentTime;
      setCurrentTime(el.currentTime);
    };
    const onLoadedMetadata = () => {
      const dur = el.duration || 0;
      durationRef.current = dur;
      setDuration(dur);
    };
    const onEnded = () => {
      currentTimeRef.current = 0;
      setIsTrackPlaying(false);
      setCurrentTime(0);
    };
    const onPause = () => setIsTrackPlaying(false);
    const onPlay = () => setIsTrackPlaying(true);

    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('loadedmetadata', onLoadedMetadata);
    el.addEventListener('ended', onEnded);
    el.addEventListener('pause', onPause);
    el.addEventListener('play', onPlay);

    return () => {
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('loadedmetadata', onLoadedMetadata);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('play', onPlay);
    };
  }, []);

  // Drive Waveform Visualizer directly from Web Audio AnalyserNode when visible & live
  const isLiveAudio =
    (!pianoMuted && activeNotes.length > 0) || (isTrackPlaying && !pianoMuted);

  useEffect(() => {
    const resetToStatic = () => {
      for (let i = 0; i < BAR_COUNT; i++) {
        const rect = barRectRefs.current[i];
        if (!rect) continue;
        const pct = STATIC_WAVEFORM_BARS[i] / 100;
        const barH = Math.max(6, Math.round(pct * (SVG_HEIGHT - 10)));
        const y = Math.round((SVG_HEIGHT - barH) / 2);
        rect.setAttribute('y', String(y));
        rect.setAttribute('height', String(barH));
        rect.setAttribute(
          'fill',
          i % 8 === 0 ? 'rgba(230, 59, 46, 0.55)' : 'rgba(244, 241, 234, 0.25)'
        );
      }
    };

    if (!isLiveAudio || !isSectionVisible) {
      resetToStatic();
      return;
    }

    const analyser = analyserRef.current;
    if (!analyser) {
      resetToStatic();
      return;
    }

    const freqData = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      analyser.getByteFrequencyData(freqData);
      let hasSignal = false;

      for (let i = 0; i < BAR_COUNT; i++) {
        const rect = barRectRefs.current[i];
        if (!rect) continue;

        const binIdx = Math.min(
          freqData.length - 1,
          Math.floor((i / BAR_COUNT) * (freqData.length * 0.72))
        );
        const energy = freqData[binIdx] / 255;
        if (energy > 0.02) hasSignal = true;

        const baseStatic = (STATIC_WAVEFORM_BARS[i] / 100) * 0.22;
        const level = Math.min(1, Math.max(0.1, baseStatic + energy * 0.9));
        const barH = Math.max(6, Math.round(level * (SVG_HEIGHT - 8)));
        const y = Math.round((SVG_HEIGHT - barH) / 2);

        rect.setAttribute('y', String(y));
        rect.setAttribute('height', String(barH));
        rect.setAttribute(
          'fill',
          energy > 0.42
            ? '#E63B2E'
            : energy > 0.14
              ? '#F4F1EA'
              : 'rgba(244, 241, 234, 0.35)'
        );
      }

      if (!hasSignal && isTrackPlaying && durationRef.current > 0) {
        const ratio = currentTimeRef.current / durationRef.current;
        for (let i = 0; i < BAR_COUNT; i++) {
          const rect = barRectRefs.current[i];
          if (!rect) continue;
          const pct = STATIC_WAVEFORM_BARS[i] / 100;
          const barH = Math.max(6, Math.round(pct * (SVG_HEIGHT - 10)));
          const y = Math.round((SVG_HEIGHT - barH) / 2);
          rect.setAttribute('y', String(y));
          rect.setAttribute('height', String(barH));
          rect.setAttribute(
            'fill',
            i / BAR_COUNT <= ratio ? '#E63B2E' : 'rgba(244, 241, 234, 0.25)'
          );
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isLiveAudio, isTrackPlaying, isSectionVisible]);

  if (!music.enabled) {
    return null;
  }

  const resolveTrackUrl = (track: MusicTrackItem): string => {
    if (track.audioSrc.trim().length > 0) {
      return track.audioSrc;
    }
    const existing = synthCacheRef.current.get(track.synthPreset);
    if (existing) return existing.url;
    const generated = createSynthLoopUrl(track.synthPreset);
    synthCacheRef.current.set(track.synthPreset, generated);
    return generated.url;
  };

  const handleToggleTrack = async (track: MusicTrackItem) => {
    playZap();
    const el = mediaElRef.current;
    if (!el) return;

    // Clicking play on a track is explicit user audio consent for the Piano & Loops channel
    if (pianoMuted) {
      setPianoMuted(false);
    }

    const srcUrl = resolveTrackUrl(track);
    const graph = ensureAudioGraph();
    if (graph && !mediaConnectedRef.current) {
      try {
        const source = graph.ctx.createMediaElementSource(el);
        source.connect(graph.analyser);
        graph.analyser.connect(graph.ctx.destination);
        mediaConnectedRef.current = true;
      } catch {
        // Native HTMLAudio fallback
      }
    }

    if (activeTrackId === track.id) {
      if (isTrackPlaying) {
        el.pause();
        setIsTrackPlaying(false);
      } else {
        el.volume = pianoVolume;
        try {
          await el.play();
          setIsTrackPlaying(true);
        } catch {
          setIsTrackPlaying(false);
        }
      }
      return;
    }

    el.pause();
    el.src = srcUrl;
    el.loop = true;
    el.volume = pianoVolume;
    el.currentTime = 0;
    currentTimeRef.current = 0;
    durationRef.current = 0;
    setActiveTrackId(track.id);
    setCurrentTime(0);
    setDuration(0);

    try {
      await el.play();
      setIsTrackPlaying(true);
    } catch {
      setIsTrackPlaying(false);
    }
  };

  const handleSeekTrack = (
    track: MusicTrackItem,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const el = mediaElRef.current;
    if (!el || activeTrackId !== track.id || duration <= 0) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    el.currentTime = clickRatio * duration;
    currentTimeRef.current = el.currentTime;
    setCurrentTime(el.currentTime);
  };

  const activeTrack = music.tracks.find((t) => t.id === activeTrackId) ?? null;

  const sectionPaddingClass = isFocused
    ? 'flex min-h-[calc(100dvh-4.125rem)] flex-col justify-between py-5 md:py-7'
    : 'py-20 md:py-24';

  return (
    <section
      id="sound"
      ref={sectionRef}
      data-cursor-mode="sound"
      className={`relative w-full scroll-mt-20 overflow-hidden border-t border-[#F4F1EA]/12 bg-[#0A0A0B] text-[#F4F1EA] zine-grain ${sectionPaddingClass}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-6 md:px-10">
        <div>
          {/* Guitar-String Header Rule with Fret Marker */}
          <div className={`relative ${isFocused ? 'mb-4 sm:mb-5' : 'mb-9'}`}>
            <div className="flex flex-col gap-[5px]" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((str) => (
                <div
                  key={str}
                  className="h-px w-full bg-[#F4F1EA]/15"
                  style={{ opacity: 0.35 + str * 0.1 }}
                />
              ))}
            </div>
            <span
              aria-hidden="true"
              className="absolute left-[22%] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#E63B2E]"
            />
          </div>

          {/* Section Heading Row */}
          <div
            className={`grid grid-cols-1 border-b border-[#F4F1EA]/12 lg:grid-cols-12 lg:items-end ${
              isFocused ? 'mb-5 gap-4 pb-4' : 'mb-10 gap-6 pb-6'
            }`}
          >
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-xs tracking-wider text-[#8E8C86]">
                <span className="text-[#E63B2E]">05</span>
                <span aria-hidden="true">·</span>
                <span>{pickText(music.sectionSubtitle, language)}</span>
                <span aria-hidden="true">·</span>
                <span>{music.tuning}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-3">
                <h2
                  className={`font-bitmap tracking-tight text-[#F4F1EA] ${
                    isFocused ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-3xl md:text-5xl'
                  }`}
                >
                  {pickText(music.sectionTitle, language)}
                </h2>
                <CutoutStamp code="05" label={pickText(music.stampLabel, language)} />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2.5 lg:col-span-6 lg:items-end lg:text-right">
              <p className="max-w-xl text-xs leading-relaxed text-[#8E8C86] sm:text-sm">
                {pickText(music.description, language)}
              </p>
              {music.externalLinkUrl.trim().length > 0 && (
                <a
                  href={music.externalLinkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tabular text-xs text-[#F4F1EA] transition-colors hover:text-[#E63B2E]"
                >
                  <span>{pickText(music.externalLinkLabel, language)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Mobile Focused Tab Switcher (< lg) */}
          {isFocused && (
            <div
              role="tablist"
              aria-label="Sound studio panels"
              className="mb-4 grid grid-cols-2 border border-[#F4F1EA]/15 bg-[#111113] lg:hidden"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'synth'}
                onClick={() => {
                  playClick();
                  setMobileTab('synth');
                }}
                className={`min-h-[42px] px-3 py-2 font-mono-tabular text-[11px] tracking-wider transition-colors ${
                  mobileTab === 'synth'
                    ? 'bg-[#E63B2E] text-[#F4F1EA]'
                    : 'text-[#8E8C86] hover:text-[#F4F1EA]'
                }`}
              >
                {pickText(ui.soundSynthTab, language)}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'tracks'}
                onClick={() => {
                  playClick();
                  setMobileTab('tracks');
                }}
                className={`min-h-[42px] border-l border-[#F4F1EA]/15 px-3 py-2 font-mono-tabular text-[11px] tracking-wider transition-colors ${
                  mobileTab === 'tracks'
                    ? 'bg-[#E63B2E] text-[#F4F1EA]'
                    : 'text-[#8E8C86] hover:text-[#F4F1EA]'
                }`}
              >
                {pickText(ui.soundTracksTab, language)}
              </button>
            </div>
          )}

          {/* Hidden Shared Audio Element (Single Active Track, No Autoplay) */}
          <audio ref={mediaElRef} preload="metadata" />

          {/* Compact Two-Column Japanese Indie Music Zine Layout */}
          <motion.div
            initial={isFocused ? false : { opacity: 0, y: 16 }}
            animate={isFocused ? { opacity: 1, y: 0 } : undefined}
            whileInView={isFocused ? undefined : { opacity: 1, y: 0 }}
            viewport={isFocused ? undefined : { once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`grid grid-cols-1 items-start lg:grid-cols-12 ${
              isFocused ? 'gap-5 lg:gap-6' : 'gap-8'
            }`}
          >
            {/* Left: Original Instrumental Loops */}
            <div
              className={`min-w-0 border border-[#F4F1EA]/15 bg-[#111113] p-4 sm:p-5 lg:col-span-5 ${
                isFocused && mobileTab !== 'tracks' ? 'hidden lg:block' : 'block'
              }`}
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#F4F1EA]/12 pb-2.5 font-mono-tabular text-[11px] tracking-wider">
                <span className="text-[#F4F1EA]">
                  {pickText(ui.soundTrackLogHeader, language)}
                </span>
                <span className="text-[#E63B2E]">
                  {pickText(ui.soundSlotsLabel, language)}
                </span>
              </div>

              <div className="divide-y divide-[#F4F1EA]/10">
                {music.tracks.map((track) => {
                  const isThisActive = activeTrackId === track.id;
                  const isThisPlaying = isThisActive && isTrackPlaying;
                  const trackProgressPct =
                    isThisActive && duration > 0
                      ? Math.min(100, (currentTime / duration) * 100)
                      : 0;

                  return (
                    <div
                      key={track.id}
                      className={`${isFocused ? 'py-2.5' : 'py-3.5'} first:pt-1 last:pb-1`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[10px] tracking-wider text-[#8E8C86]">
                            <span className="text-[#E63B2E]">{track.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{pickText(track.genre, language)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{track.bpm} BPM</span>
                          </div>
                          <h3 className="mt-1 truncate font-bitmap text-base tracking-tight text-[#F4F1EA]">
                            {track.title}
                          </h3>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-mono-tabular text-[11px] text-[#8E8C86]">
                            {isThisActive && duration > 0
                              ? `${formatSeconds(currentTime)} / ${formatSeconds(duration)}`
                              : track.duration}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleTrack(track)}
                            onMouseEnter={playHover}
                            data-cursor-label="PLAY"
                            aria-label={
                              isThisPlaying ? `Pause ${track.title}` : `Play ${track.title}`
                            }
                            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E] ${
                              isThisPlaying
                                ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA]'
                                : 'border-[#F4F1EA]/25 bg-[#F4F1EA] text-[#0A0A0B] hover:border-[#E63B2E] hover:bg-[#E63B2E] hover:text-[#F4F1EA]'
                            }`}
                          >
                            {isThisPlaying ? (
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Seekable Track Progress Bar */}
                      <button
                        type="button"
                        onClick={(e) => handleSeekTrack(track, e)}
                        disabled={!isThisActive}
                        aria-label={`Track progress for ${track.title}`}
                        className="mt-2 block h-2 w-full overflow-hidden bg-[#F4F1EA]/10 text-left disabled:cursor-default"
                      >
                        <span
                          className="block h-full bg-[#E63B2E] transition-[width] duration-150"
                          style={{ width: `${trackProgressPct}%` }}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Waveform Visualizer + Two-Octave Interactive Piano */}
            <div
              data-cursor-label="PLAY"
              className={`relative min-w-0 overflow-hidden border border-[#F4F1EA]/15 bg-[#111113] p-4 sm:p-5 lg:col-span-7 ${
                isFocused && mobileTab !== 'synth' ? 'hidden lg:block' : 'block'
              }`}
            >
              <OrbitSwoosh className="pointer-events-none absolute -right-12 -top-10 h-32 w-52 text-[#F4F1EA] opacity-30" />
              {/* Waveform Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EA]/12 pb-2.5">
                <div className="flex items-center gap-2.5">
                  {isTrackPlaying && !pianoMuted ? (
                    <Disc3
                      className="h-4 w-4 animate-spin text-[#E63B2E]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AudioWaveform
                      className={`h-4 w-4 ${
                        activeNotes.length > 0 && !pianoMuted
                          ? 'text-[#E63B2E]'
                          : 'text-[#8E8C86]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-mono-tabular text-[11px] tracking-wider text-[#F4F1EA]">
                    {activeNotes.length > 0 && !pianoMuted
                      ? pickText(ui.waveformPolyLive, language)
                      : isTrackPlaying && activeTrack
                        ? `${pickText(ui.waveformPlayingPrefix, language)} · ${activeTrack.title}`
                        : pickText(ui.waveformStaticTrace, language)}
                  </span>
                </div>

                <span className="font-mono-tabular text-[11px] text-[#8E8C86]">
                  {isLiveAudio ? (
                    <span className="text-[#E63B2E]">
                      {pickText(ui.waveformActive, language)}
                    </span>
                  ) : (
                    pickText(ui.waveformStandby, language)
                  )}
                </span>
              </div>

              {/* Responsive SVG Waveform Visualizer */}
              <div
                className={`relative border border-[#F4F1EA]/10 bg-[#0A0A0B] px-3 py-2 ${
                  isFocused ? 'my-3' : 'my-4'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="mb-1 flex items-center justify-between font-mono-tabular text-[9px] text-[#8E8C86]/70"
                >
                  <span>0dB</span>
                  <span>CH 01 / 02 — ANALYSER</span>
                  <span>-24dB</span>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                  className={`w-full ${isFocused ? 'h-14' : 'h-20'}`}
                  preserveAspectRatio="none"
                >
                  <line
                    x1="0"
                    y1={SVG_HEIGHT / 2}
                    x2={SVG_WIDTH}
                    y2={SVG_HEIGHT / 2}
                    stroke="rgba(244, 241, 234, 0.12)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  {STATIC_WAVEFORM_BARS.map((heightPct, idx) => {
                    const slotW = SVG_WIDTH / BAR_COUNT;
                    const barW = Math.max(3, slotW - 4);
                    const x = idx * slotW + 2;
                    const barH = Math.max(
                      6,
                      Math.round((heightPct / 100) * (SVG_HEIGHT - 10))
                    );
                    const y = Math.round((SVG_HEIGHT - barH) / 2);

                    return (
                      <rect
                        key={idx}
                        ref={(el) => {
                          barRectRefs.current[idx] = el;
                        }}
                        x={x}
                        y={y}
                        width={barW}
                        height={barH}
                        fill={
                          idx % 8 === 0
                            ? 'rgba(230, 59, 46, 0.55)'
                            : 'rgba(244, 241, 234, 0.25)'
                        }
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Interactive Two-Octave Piano Keyboard (independent channel control) */}
              <InteractivePiano
                isSectionActive={isSectionVisible}
                ensureAudioGraph={ensureAudioGraph}
                volume={pianoVolume}
                isMuted={pianoMuted}
                onVolumeChange={(next) => {
                  setPianoVolume(next);
                  if (next > 0 && pianoMuted) setPianoMuted(false);
                }}
                onToggleMute={togglePianoMute}
                onActiveNotesChange={setActiveNotes}
              />
            </div>
          </motion.div>
        </div>

        {/* Focused Mode Return Strip */}
        {isFocused && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-3 font-mono-tabular text-[11px] tracking-wider text-[#8E8C86]">
            <span>{pickText(ui.soundFooterTag, language)}</span>
            <button
              type="button"
              onClick={() => {
                playClick();
                exitFocusedMode();
              }}
              onMouseEnter={playHover}
              data-cursor-label="EXIT"
              className="inline-flex min-h-[36px] items-center gap-2 border border-[#F4F1EA]/18 px-3 py-1.5 text-[#F4F1EA] transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(ui.returnToFreeScroll, language)}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
