'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export interface PianoKeyDef {
  id: string;
  note: string;
  midi: number;
  isBlack: boolean;
  computerKey: string;
  whiteIndex: number;
}

const PIANO_KEYS: PianoKeyDef[] = [
  // Octave 3
  { id: 'C3', note: 'C3', midi: 48, isBlack: false, computerKey: 'Z', whiteIndex: 0 },
  { id: 'C#3', note: 'C#3', midi: 49, isBlack: true, computerKey: 'S', whiteIndex: 0 },
  { id: 'D3', note: 'D3', midi: 50, isBlack: false, computerKey: 'X', whiteIndex: 1 },
  { id: 'D#3', note: 'D#3', midi: 51, isBlack: true, computerKey: 'D', whiteIndex: 1 },
  { id: 'E3', note: 'E3', midi: 52, isBlack: false, computerKey: 'C', whiteIndex: 2 },
  { id: 'F3', note: 'F3', midi: 53, isBlack: false, computerKey: 'V', whiteIndex: 3 },
  { id: 'F#3', note: 'F#3', midi: 54, isBlack: true, computerKey: 'G', whiteIndex: 3 },
  { id: 'G3', note: 'G3', midi: 55, isBlack: false, computerKey: 'B', whiteIndex: 4 },
  { id: 'G#3', note: 'G#3', midi: 56, isBlack: true, computerKey: 'H', whiteIndex: 4 },
  { id: 'A3', note: 'A3', midi: 57, isBlack: false, computerKey: 'N', whiteIndex: 5 },
  { id: 'A#3', note: 'A#3', midi: 58, isBlack: true, computerKey: 'J', whiteIndex: 5 },
  { id: 'B3', note: 'B3', midi: 59, isBlack: false, computerKey: 'M', whiteIndex: 6 },
  // Octave 4
  { id: 'C4', note: 'C4', midi: 60, isBlack: false, computerKey: 'Q', whiteIndex: 7 },
  { id: 'C#4', note: 'C#4', midi: 61, isBlack: true, computerKey: '2', whiteIndex: 7 },
  { id: 'D4', note: 'D4', midi: 62, isBlack: false, computerKey: 'W', whiteIndex: 8 },
  { id: 'D#4', note: 'D#4', midi: 63, isBlack: true, computerKey: '3', whiteIndex: 8 },
  { id: 'E4', note: 'E4', midi: 64, isBlack: false, computerKey: 'E', whiteIndex: 9 },
  { id: 'F4', note: 'F4', midi: 65, isBlack: false, computerKey: 'R', whiteIndex: 10 },
  { id: 'F#4', note: 'F#4', midi: 66, isBlack: true, computerKey: '5', whiteIndex: 10 },
  { id: 'G4', note: 'G4', midi: 67, isBlack: false, computerKey: 'T', whiteIndex: 11 },
  { id: 'G#4', note: 'G#4', midi: 68, isBlack: true, computerKey: '6', whiteIndex: 11 },
  { id: 'A4', note: 'A4', midi: 69, isBlack: false, computerKey: 'Y', whiteIndex: 12 },
  { id: 'A#4', note: 'A#4', midi: 70, isBlack: true, computerKey: '7', whiteIndex: 12 },
  { id: 'B4', note: 'B4', midi: 71, isBlack: false, computerKey: 'U', whiteIndex: 13 },
];

const WHITE_KEYS = PIANO_KEYS.filter((k) => !k.isBlack);
const BLACK_KEYS = PIANO_KEYS.filter((k) => k.isBlack);

const KEYBOARD_MAP = new Map<string, PianoKeyDef>(
  PIANO_KEYS.map((k) => [k.computerKey.toLowerCase(), k])
);

function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

interface ActiveVoice {
  stop: () => void;
}

interface InteractivePianoProps {
  isSectionActive: boolean;
  ensureAudioGraph: () => {
    ctx: AudioContext;
    masterGain: GainNode;
  } | null;
  volume: number;
  isMuted: boolean;
  onVolumeChange: (nextVolume: number) => void;
  onToggleMute: () => void;
  onActiveNotesChange: (notes: string[]) => void;
}

export default function InteractivePiano({
  isSectionActive,
  ensureAudioGraph,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  onActiveNotesChange,
}: InteractivePianoProps) {
  const { ui } = portfolioConfig;
  const { language } = usePortfolioExperience();
  const [activeNoteIds, setActiveNoteIds] = useState<string[]>([]);
  const [isPianoFocused, setIsPianoFocused] = useState(false);

  const pianoFocusRef = useRef<HTMLDivElement>(null);
  const activeVoicesRef = useRef<Map<string, ActiveVoice>>(new Map());
  const pointerToNoteRef = useRef<Map<number, string>>(new Map());
  const cleanupTimersRef = useRef<number[]>([]);
  const isSectionActiveRef = useRef(isSectionActive);

  useEffect(() => {
    isSectionActiveRef.current = isSectionActive;
  }, [isSectionActive]);

  const syncActiveNotes = useCallback(() => {
    const next = Array.from(activeVoicesRef.current.keys());
    setActiveNoteIds(next);
    onActiveNotesChange(next);
  }, [onActiveNotesChange]);

  const stopNote = useCallback(
    (noteId: string) => {
      const voice = activeVoicesRef.current.get(noteId);
      if (!voice) return;
      activeVoicesRef.current.delete(noteId);
      voice.stop();
      syncActiveNotes();
    },
    [syncActiveNotes]
  );

  const startNote = useCallback(
    (noteId: string, midi: number) => {
      if (!isSectionActiveRef.current) return;
      if (activeVoicesRef.current.has(noteId)) return;

      const graph = ensureAudioGraph();
      if (!graph) return;

      const { ctx, masterGain } = graph;
      if (ctx.state === 'closed') return;

      try {
        const now = ctx.currentTime;
        const freq = midiToFrequency(midi);

        const oscPrimary = ctx.createOscillator();
        const oscHarmonic = ctx.createOscillator();
        const harmonicGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const envelope = ctx.createGain();

        oscPrimary.type = 'triangle';
        oscPrimary.frequency.setValueAtTime(freq, now);

        oscHarmonic.type = 'sine';
        oscHarmonic.frequency.setValueAtTime(freq * 2, now);
        harmonicGain.gain.setValueAtTime(0.16, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now);
        filter.Q.setValueAtTime(0.7, now);

        envelope.gain.setValueAtTime(0.0001, now);
        envelope.gain.linearRampToValueAtTime(0.26, now + 0.012);
        envelope.gain.exponentialRampToValueAtTime(0.16, now + 0.22);

        oscPrimary.connect(filter);
        oscHarmonic.connect(harmonicGain);
        harmonicGain.connect(filter);
        filter.connect(envelope);
        envelope.connect(masterGain);

        oscPrimary.start(now);
        oscHarmonic.start(now);

        let stopped = false;
        const stop = () => {
          if (stopped) return;
          stopped = true;
          try {
            if (ctx.state !== 'closed') {
              const releaseStart = ctx.currentTime;
              envelope.gain.cancelScheduledValues(releaseStart);
              envelope.gain.setValueAtTime(
                Math.max(envelope.gain.value, 0.0001),
                releaseStart
              );
              envelope.gain.exponentialRampToValueAtTime(0.0001, releaseStart + 0.16);
              oscPrimary.stop(releaseStart + 0.18);
              oscHarmonic.stop(releaseStart + 0.18);
            }
          } catch {
            // Ignore already-stopped oscillator
          }
          const tid = window.setTimeout(() => {
            try {
              oscPrimary.disconnect();
              oscHarmonic.disconnect();
              harmonicGain.disconnect();
              filter.disconnect();
              envelope.disconnect();
            } catch {
              // Safe cleanup
            }
          }, 220);
          cleanupTimersRef.current.push(tid);
        };

        activeVoicesRef.current.set(noteId, { stop });
        syncActiveNotes();
      } catch {
        // Guard against Web Audio errors
      }
    },
    [ensureAudioGraph, syncActiveNotes]
  );

  const stopAllNotes = useCallback(() => {
    pointerToNoteRef.current.clear();
    if (activeVoicesRef.current.size === 0) return;
    const voices = Array.from(activeVoicesRef.current.values());
    activeVoicesRef.current.clear();
    for (const v of voices) {
      v.stop();
    }
    syncActiveNotes();
  }, [syncActiveNotes]);

  useEffect(() => {
    if (!isSectionActive) {
      stopAllNotes();
      const el = pianoFocusRef.current;
      if (el && document.activeElement && el.contains(document.activeElement)) {
        (document.activeElement as HTMLElement).blur();
      }
    }
  }, [isSectionActive, stopAllNotes]);

  useEffect(() => {
    const timers = cleanupTimersRef.current;
    return () => {
      stopAllNotes();
      for (const tid of timers) {
        window.clearTimeout(tid);
      }
      timers.length = 0;
    };
  }, [stopAllNotes]);

  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isSectionActive || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;

    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }

    const matched = KEYBOARD_MAP.get(e.key.toLowerCase());
    if (matched) {
      e.preventDefault();
      e.stopPropagation();
      startNote(matched.id, matched.midi);
    }
  };

  const handleContainerKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const matched = KEYBOARD_MAP.get(e.key.toLowerCase());
    if (matched) {
      e.preventDefault();
      stopNote(matched.id);
    }
  };

  const handleKeyPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    key: PianoKeyDef
  ) => {
    if (!isSectionActive) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    e.preventDefault();
    e.stopPropagation();

    pianoFocusRef.current?.focus({ preventScroll: true });

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    pointerToNoteRef.current.set(e.pointerId, key.id);
    startNote(key.id, key.midi);
  };

  const releasePointerNote = (pointerId: number) => {
    const noteId = pointerToNoteRef.current.get(pointerId);
    if (!noteId) return;
    pointerToNoteRef.current.delete(pointerId);
    const stillHeld = Array.from(pointerToNoteRef.current.values()).includes(noteId);
    if (!stillHeld) {
      stopNote(noteId);
    }
  };

  const effectiveVolumePct = isMuted ? 0 : Math.round(volume * 100);

  return (
    <div className="border-t border-[#F4F1EA]/12 pt-5">
      {/* Synth Header & Channel Volume */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 font-mono-tabular text-[11px] tracking-wider text-[#8E8C86]">
          <span className="shrink-0 text-[#F4F1EA]">C3–B4</span>
          <span aria-hidden="true" className="shrink-0 text-[#E63B2E]">
            ·
          </span>
          <span className="truncate">
            {activeNoteIds.length > 0
              ? `${pickText(ui.synthNotePrefix, language)} ${activeNoteIds.slice(0, 3).join(' ')}`
              : isPianoFocused
                ? pickText(ui.synthKeysActive, language)
                : pickText(ui.synthTapHint, language)}
          </span>
        </div>

        {/* Piano & Loops Channel Volume Control */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute piano audio' : 'Mute piano audio'}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/20 text-[#F4F1EA] transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 text-[#E63B2E]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <label htmlFor="sound-piano-volume" className="sr-only">
            Piano Volume
          </label>
          <input
            id="sound-piano-volume"
            type="range"
            min={0}
            max={100}
            value={effectiveVolumePct}
            onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
            className="h-1 w-20 cursor-pointer accent-[#E63B2E] sm:w-24"
          />
          <span className="w-8 text-right font-mono-tabular text-[11px] text-[#8E8C86]">
            {effectiveVolumePct}%
          </span>
        </div>
      </div>

      {/* Explicit Unmute Prompt When Default-Muted */}
      {isMuted && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border border-[#E63B2E]/35 bg-[#E63B2E]/10 px-3 py-2 font-mono-tabular text-[10px] tracking-wider">
          <span className="text-[#F4F1EA]">
            {pickText(ui.synthMutedBanner, language)}
          </span>
          <button
            type="button"
            onClick={onToggleMute}
            className="border border-[#E63B2E] bg-[#E63B2E] px-2.5 py-1 text-[10px] font-semibold text-[#F4F1EA] transition-colors hover:bg-[#F4F1EA] hover:text-[#0A0A0B]"
          >
            {pickText(ui.synthEnableBtn, language)}
          </button>
        </div>
      )}

      {/* Focus-Scoped Interactive Piano Container */}
      <div
        ref={pianoFocusRef}
        tabIndex={0}
        role="group"
        aria-label="Interactive two-octave piano keyboard. Focus this keyboard to play with computer keys Z to M and Q to U, or tap notes."
        onFocus={() => setIsPianoFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsPianoFocused(false);
            stopAllNotes();
          }
        }}
        onKeyDown={handleContainerKeyDown}
        onKeyUp={handleContainerKeyUp}
        className={`border transition-colors duration-150 focus-visible:outline-none ${
          isPianoFocused
            ? 'border-[#E63B2E]/80'
            : 'border-[#F4F1EA]/20'
        } bg-[#0A0A0B]`}
      >
        <div className="overflow-x-auto overscroll-x-contain">
          <div className="relative h-36 min-w-[560px] select-none bg-[#0A0A0B]">
            {/* 14 White Keys */}
            <div className="grid h-full grid-cols-[repeat(14,minmax(0,1fr))]">
              {WHITE_KEYS.map((key) => {
                const isPressed = activeNoteIds.includes(key.id);
                return (
                  <button
                    key={key.id}
                    type="button"
                    tabIndex={-1}
                    aria-label={`Play ${key.note} (${key.computerKey})`}
                    aria-pressed={isPressed}
                    onPointerDown={(e) => handleKeyPointerDown(e, key)}
                    onPointerUp={(e) => releasePointerNote(e.pointerId)}
                    onPointerCancel={(e) => releasePointerNote(e.pointerId)}
                    onLostPointerCapture={(e) => releasePointerNote(e.pointerId)}
                    onContextMenu={(e) => e.preventDefault()}
                    style={{ touchAction: 'manipulation' }}
                    className={`relative flex h-full select-none flex-col items-center justify-end border-r border-[#0A0A0B]/25 pb-2.5 transition-[background-color,box-shadow] duration-75 last:border-r-0 focus:outline-none ${
                      isPressed
                        ? 'bg-[#E63B2E] text-[#F4F1EA] shadow-[inset_0_3px_0_rgba(10,10,11,0.35)]'
                        : 'bg-[#F3EFE6] text-[#0E0E10] shadow-[inset_0_-3px_0_rgba(10,10,11,0.14)] md:hover:bg-[#EAE4D7]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none font-mono-tabular text-[10px] font-semibold ${
                        isPressed ? 'text-[#F4F1EA]' : 'text-[#0E0E10]/55'
                      }`}
                    >
                      {key.computerKey}
                    </span>
                    <span
                      className={`pointer-events-none mt-0.5 font-mono-tabular text-[9px] ${
                        isPressed ? 'text-[#F4F1EA]/90' : 'text-[#0E0E10]/40'
                      }`}
                    >
                      {key.note}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 10 Black Keys */}
            {BLACK_KEYS.map((key) => {
              const isPressed = activeNoteIds.includes(key.id);
              const leftPct = ((key.whiteIndex + 1) / 14) * 100;

              return (
                <button
                  key={key.id}
                  type="button"
                  tabIndex={-1}
                  aria-label={`Play ${key.note} (${key.computerKey})`}
                  aria-pressed={isPressed}
                  style={{ left: `${leftPct}%`, width: '4.6%', touchAction: 'manipulation' }}
                  onPointerDown={(e) => handleKeyPointerDown(e, key)}
                  onPointerUp={(e) => releasePointerNote(e.pointerId)}
                  onPointerCancel={(e) => releasePointerNote(e.pointerId)}
                  onLostPointerCapture={(e) => releasePointerNote(e.pointerId)}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`absolute top-0 z-20 flex h-[58%] -translate-x-1/2 select-none flex-col items-center justify-end border border-[#F4F1EA]/20 pb-2 transition-[background-color,box-shadow,border-color] duration-75 focus:outline-none ${
                    isPressed
                      ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA] shadow-[inset_0_2px_0_rgba(10,10,11,0.4)]'
                      : 'bg-[#141416] text-[#F4F1EA]/70 shadow-[inset_0_-2px_0_rgba(0,0,0,0.6)] md:hover:bg-[#1E1E22]'
                  }`}
                >
                  <span className="pointer-events-none font-mono-tabular text-[9px]">
                    {key.computerKey}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Scroll / Focus Hint */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[10px] tracking-wider text-[#8E8C86]">
        <span>{pickText(ui.synthSwipeHint, language)}</span>
        <span className={isPianoFocused ? 'text-[#E63B2E]' : undefined}>
          {isPianoFocused
            ? pickText(ui.synthFocusLocked, language)
            : pickText(ui.synthClickToType, language)}
        </span>
      </div>
    </div>
  );
}
