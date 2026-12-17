'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, ArrowUpRight, Disc3 } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';

const WAVEFORM_BARS = [
  24, 42, 68, 36, 54, 88, 62, 30, 48, 76, 92, 58, 34, 66, 84, 46, 28, 72, 95,
  60, 40, 78, 52, 32, 64, 86, 44, 26, 58, 74, 48, 36, 62, 40, 28, 20,
];

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function SoundNotesSection() {
  const { music } = portfolioConfig;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const hasAudio = music.audioSrc.trim().length > 0;

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    const handleTimeUpdate = () => setCurrentTime(audioEl.currentTime);
    const handleLoadedMetadata = () => setDuration(audioEl.duration || 0);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audioEl.addEventListener('timeupdate', handleTimeUpdate);
    audioEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioEl.addEventListener('ended', handleEnded);

    return () => {
      audioEl.removeEventListener('timeupdate', handleTimeUpdate);
      audioEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audioEl.removeEventListener('ended', handleEnded);
    };
  }, [hasAudio]);

  if (!music.enabled) {
    return null;
  }

  const togglePlayback = async () => {
    const audioEl = audioRef.current;
    if (!audioEl || !hasAudio) return;

    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioEl.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const progressRatio = duration > 0 ? currentTime / duration : 0;

  return (
    <section
      id="sound"
      className="relative w-full border-t border-[#F4F1EA]/12 bg-[#0A0A0B] py-20 text-[#F4F1EA] md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Guitar-String Header Rule with Fret Marker */}
        <div className="relative mb-10">
          <div className="flex flex-col gap-[5px]" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((str) => (
              <div
                key={str}
                className="h-px w-full bg-[#F4F1EA]/15"
                style={{ opacity: 0.4 + str * 0.1 }}
              />
            ))}
          </div>
          <span
            aria-hidden="true"
            className="absolute left-[22%] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#E63B2E]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          {/* Left: Track & Instrument Metadata */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 font-mono-tabular text-xs tracking-wider text-[#8E8C86]">
              <span className="text-[#E63B2E]">04</span>
              <span aria-hidden="true">·</span>
              <span>{music.sectionSubtitle}</span>
              <span aria-hidden="true">·</span>
              <span>{music.tempo}</span>
            </div>

            <h2 className="mt-3 font-bitmap text-3xl tracking-tight text-[#F4F1EA] md:text-4xl">
              {music.sectionTitle}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tabular text-xs text-[#C9C5BC]">
              <span>{music.instrument}</span>
              <span aria-hidden="true" className="text-[#E63B2E]">
                /
              </span>
              <span>{music.tuning}</span>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8E8C86] md:text-base">
              {music.description}
            </p>

            {music.externalLinkUrl.trim().length > 0 && (
              <a
                href={music.externalLinkUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-mono-tabular text-xs text-[#F4F1EA] transition-colors hover:text-[#E63B2E]"
              >
                <span>{music.externalLinkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Right: Conditional Audio Controller or Honest Waveform Placeholder */}
          <div className="lg:col-span-6">
            <div className="border border-[#F4F1EA]/15 bg-[#141416] p-6">
              <div className="flex items-center justify-between gap-4 border-b border-[#F4F1EA]/12 pb-4">
                <div className="flex items-center gap-3">
                  <Disc3
                    className={`h-4 w-4 text-[#E63B2E] ${
                      isPlaying ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-bitmap text-lg text-[#F4F1EA]">
                    {music.trackTitle}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs text-[#8E8C86]">
                  {hasAudio
                    ? `${formatSeconds(currentTime)} / ${formatSeconds(duration)}`
                    : 'WAVEFORM PLACEHOLDER'}
                </span>
              </div>

              {/* Waveform Bars */}
              <div
                aria-hidden="true"
                className="my-6 flex h-16 items-center justify-between gap-1"
              >
                {WAVEFORM_BARS.map((heightPct, barIdx) => {
                  const barRatio = barIdx / WAVEFORM_BARS.length;
                  const isActive = hasAudio && barRatio <= progressRatio;

                  return (
                    <span
                      key={barIdx}
                      style={{ height: `${heightPct}%` }}
                      className={`w-1 transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#E63B2E]'
                          : barIdx % 9 === 0
                            ? 'bg-[#E63B2E]/55'
                            : 'bg-[#F4F1EA]/25'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Controls Row */}
              {hasAudio ? (
                <div className="flex items-center justify-between gap-4">
                  <audio ref={audioRef} src={music.audioSrc} preload="metadata" />
                  <button
                    type="button"
                    onClick={togglePlayback}
                    className="inline-flex items-center gap-2 border border-[#F4F1EA]/25 bg-[#F4F1EA] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A0A0B] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] hover:text-[#F4F1EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Play Track</span>
                      </>
                    )}
                  </button>
                  <span className="font-mono-tabular text-[11px] text-[#8E8C86]">
                    AUDIO PREVIEW READY
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[11px] text-[#8E8C86]">
                  <span>AUDIO SLOT · ADD audioSrc IN portfolio-config.ts</span>
                  <span className="text-[#E63B2E]">STANDBY</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
