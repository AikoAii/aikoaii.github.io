'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { RotateCcw, Play, Volume2, VolumeX } from 'lucide-react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

type GameStatus = 'idle' | 'playing' | 'gameover';

/**
 * 20x16 refined pixel-art CAT sprites facing right:
 * - Distinct pointed triangular cat ears with dark inner-ear shading (D)
 * - Short feline face, dark eye (D), pixel whiskers, vermilion collar (R)
 * - 3-frame animated tail sway & natural paw stride
 */
const CAT_HEAD = [
  '...........W.....W..',
  '..........WDW...WDW.',
  '..........WWWWW.WWW.',
  '..........WWWWWWWDW.',
  '..........DWWWWWWWR.',
  '..........WWWWWRRR..',
];

const CAT_RUN_FRAMES: string[][] = [
  [
    ...CAT_HEAD,
    '.WW.......WWWWWWW...',
    '..WW.....WWWWWWWWW..',
    '...WWWWWWWWWWWWWWW..',
    '....WWWWWWWWWWWWWW..',
    '.....WWWWWWWWWWWW...',
    '....WW..WW....WW.WW.',
    '...WW....W.....W..WW',
    '..WW...............W',
    '..W.................',
    '....................',
  ],
  [
    ...CAT_HEAD,
    '..WW......WWWWWWW...',
    '...WW....WWWWWWWWW..',
    '....WWWWWWWWWWWWWW..',
    '....WWWWWWWWWWWWWW..',
    '.....WWWWWWWWWWWW...',
    '.....WWWW......WWWW.',
    '......WW........WW..',
    '......WW........WW..',
    '.......W.........W..',
    '....................',
  ],
  [
    ...CAT_HEAD,
    '..........WWWWWWW...',
    'W........WWWWWWWWW..',
    '.WWW...WWWWWWWWWWW..',
    '...WWWWWWWWWWWWWWW..',
    '.....WWWWWWWWWWWW...',
    '.....WW.WW...WW..WW.',
    '......W..WW..W....W.',
    '..........W..W......',
    '....................',
    '....................',
  ],
];

const CAT_JUMP_SPRITE: string[] = [
  ...CAT_HEAD,
  'W.........WWWWWWW...',
  '.WW......WWWWWWWWW..',
  '..WWW..WWWWWWWWWWW..',
  '....WWWWWWWWWWWWWW..',
  '.....WWWWWWWWWWWW...',
  '....WWWW......WWWW..',
  '...WW............WW.',
  '....................',
  '....................',
  '....................',
];

const CAT_HIT_SPRITE: string[] = [
  '...........W.....W..',
  '..........WDW...WDW.',
  '..........WWWWW.WWW.',
  '..........WWWRWRWRW.',
  '..........DWWWWWWWR.',
  '..........WWWWWRRR..',
  '.WW.......WWWWWWW...',
  '..WW.....WWWWWWWWW..',
  '...WWWWWWWWWWWWWWW..',
  '....WWWWWWWWWWWWWW..',
  '.....WWWWWWWWWWWW...',
  '....WW..WW....WW.WW.',
  '...WW....W.....W..WW',
  '..WW...............W',
  '..W.................',
  '....................',
];

interface Obstacle {
  x: number;
  width: number;
  height: number;
  variant: 'single' | 'wide' | 'tall' | 'stepped';
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  accent: boolean;
}

const LOGICAL_HEIGHT = 176;
const GROUND_Y = 144;
const PIXEL_SIZE = 2;
const CAT_COLS = 20;
const CAT_ROWS = 16;
const CAT_WIDTH = CAT_COLS * PIXEL_SIZE; // 40px
const CAT_HEIGHT = CAT_ROWS * PIXEL_SIZE; // 32px
const CAT_X = 42;

const JUMP_VELOCITY = -590;
const GRAVITY = 1780;
const BASE_SPEED = 275;
const MAX_SPEED = 540;
const HIGH_SCORE_KEY = 'aiko_cat_runner_best';

function readStoredBestScore(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const saved = window.localStorage.getItem(HIGH_SCORE_KEY);
    const parsed = saved ? Number.parseInt(saved, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function subscribeStorage(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  return () => window.removeEventListener('storage', onStoreChange);
}

function drawCatSprite(
  ctx: CanvasRenderingContext2D,
  sprite: string[],
  x: number,
  y: number,
  scaleX = 1,
  scaleY = 1
) {
  ctx.save();
  ctx.translate(x + CAT_WIDTH / 2, y + CAT_HEIGHT);
  ctx.scale(scaleX, scaleY);
  ctx.translate(-CAT_WIDTH / 2, -CAT_HEIGHT);

  for (let row = 0; row < sprite.length; row++) {
    const line = sprite[row];
    for (let col = 0; col < line.length; col++) {
      const ch = line[col];
      if (ch === '.') continue;
      ctx.fillStyle =
        ch === 'W' ? '#F4F1EA' : ch === 'R' ? '#E63B2E' : '#18181B';
      ctx.fillRect(
        col * PIXEL_SIZE,
        row * PIXEL_SIZE,
        PIXEL_SIZE,
        PIXEL_SIZE
      );
    }
  }
  ctx.restore();
}

export default function CatRunnerGame() {
  const { ui } = portfolioConfig;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    language,
    catMuted,
    toggleCatMute,
    playCatJump,
    playCatLand,
    playCatScore,
    playCatHit,
    playCatGameOver,
  } = usePortfolioExperience();

  const soundRefs = useRef({
    jump: playCatJump,
    land: playCatLand,
    score: playCatScore,
    hit: playCatHit,
    gameOver: playCatGameOver,
  });
  useEffect(() => {
    soundRefs.current = {
      jump: playCatJump,
      land: playCatLand,
      score: playCatScore,
      hit: playCatHit,
      gameOver: playCatGameOver,
    };
  }, [playCatJump, playCatLand, playCatScore, playCatHit, playCatGameOver]);

  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [sessionBest, setSessionBest] = useState(0);
  const storedBestScore = useSyncExternalStore(
    subscribeStorage,
    readStoredBestScore,
    () => 0
  );
  const bestScore = Math.max(sessionBest, storedBestScore);

  const isInViewRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const ensureRunningRef = useRef<() => void>(() => {});

  const simRef = useRef({
    status: 'idle' as GameStatus,
    width: 560,
    catY: GROUND_Y - CAT_HEIGHT,
    catVy: 0,
    isGrounded: true,
    jumpBufferTimer: 0,
    landingTimer: 0,
    legTimer: 0,
    legFrame: 0,
    speed: BASE_SPEED,
    distance: 0,
    score: 0,
    bestScore: 0,
    gameOverAt: 0,
    nextSpawnIn: 240,
    groundOffset: 0,
    speedLineOffset: 0,
    obstacles: [] as Obstacle[],
    dust: [] as DustParticle[],
  });

  const persistBestScore = useCallback((nextBest: number) => {
    try {
      window.localStorage.setItem(HIGH_SCORE_KEY, String(nextBest));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const spawnDust = useCallback((x: number, y: number, count: number) => {
    for (let i = 0; i < count; i++) {
      simRef.current.dust.push({
        x: x + Math.random() * 14,
        y: y - Math.random() * 4,
        vx: -55 - Math.random() * 95,
        vy: -25 - Math.random() * 55,
        life: 0.25 + Math.random() * 0.16,
        maxLife: 0.41,
        accent: i === 0,
      });
    }
  }, []);

  const startOrJump = useCallback(() => {
    const sim = simRef.current;
    const now = performance.now();

    if (sim.status === 'gameover') {
      if (now - sim.gameOverAt < 260) return;
      sim.status = 'playing';
      sim.catY = GROUND_Y - CAT_HEIGHT;
      sim.catVy = 0;
      sim.isGrounded = true;
      sim.jumpBufferTimer = 0;
      sim.landingTimer = 0;
      sim.speed = BASE_SPEED;
      sim.distance = 0;
      sim.score = 0;
      sim.obstacles = [];
      sim.dust = [];
      sim.nextSpawnIn = 260;
      setScore(0);
      setStatus('playing');
      soundRefs.current.jump();
      ensureRunningRef.current();
      return;
    }

    if (sim.status === 'idle') {
      sim.status = 'playing';
      sim.speed = BASE_SPEED;
      sim.distance = 0;
      sim.score = 0;
      sim.obstacles = [];
      sim.nextSpawnIn = 250;
      setScore(0);
      setStatus('playing');
      sim.catVy = JUMP_VELOCITY;
      sim.isGrounded = false;
      spawnDust(CAT_X + 10, GROUND_Y, 4);
      soundRefs.current.jump();
      ensureRunningRef.current();
      return;
    }

    if (sim.isGrounded) {
      sim.catVy = JUMP_VELOCITY;
      sim.isGrounded = false;
      sim.jumpBufferTimer = 0;
      spawnDust(CAT_X + 10, GROUND_Y, 4);
      soundRefs.current.jump();
      ensureRunningRef.current();
    } else {
      sim.jumpBufferTimer = 0.11;
    }
  }, [spawnDust]);

  const cutJumpShort = useCallback(() => {
    const sim = simRef.current;
    if (sim.status === 'playing' && sim.catVy < -240) {
      sim.catVy = -240;
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.code !== 'Space' &&
        e.code !== 'ArrowUp' &&
        e.key !== 'w' &&
        e.key !== 'W'
      ) {
        return;
      }
      const elTarget = e.target as HTMLElement | null;
      if (
        elTarget &&
        (elTarget.tagName === 'INPUT' ||
          elTarget.tagName === 'TEXTAREA' ||
          elTarget.tagName === 'SELECT' ||
          elTarget.isContentEditable)
      ) {
        return;
      }

      if (!isInViewRef.current) return;

      const isFocused =
        containerRef.current &&
        (document.activeElement === containerRef.current ||
          containerRef.current.contains(document.activeElement));

      if (simRef.current.status !== 'playing' && !isFocused) {
        return;
      }

      e.preventDefault();
      if (!e.repeat) {
        startOrJump();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' ||
        e.code === 'ArrowUp' ||
        e.key === 'w' ||
        e.key === 'W'
      ) {
        cutJumpShort();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [startOrJump, cutJumpShort]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const renderFrame = (dt: number) => {
      const sim = simRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = sim.width;

      if (sim.status === 'playing') {
        sim.speed = Math.min(MAX_SPEED, BASE_SPEED + sim.score * 0.45);
        const dx = sim.speed * dt;
        sim.distance += dx;
        sim.groundOffset = (sim.groundOffset + dx) % 48;
        sim.speedLineOffset = (sim.speedLineOffset + dx * 1.55) % w;

        const nextScore = Math.floor(sim.distance / 14);
        if (nextScore !== sim.score) {
          if (
            nextScore >= 100 &&
            Math.floor(nextScore / 100) > Math.floor(sim.score / 100)
          ) {
            soundRefs.current.score();
          }
          sim.score = nextScore;
          setScore(nextScore);
        }

        if (sim.jumpBufferTimer > 0) {
          sim.jumpBufferTimer = Math.max(0, sim.jumpBufferTimer - dt);
        }
        if (sim.landingTimer > 0) {
          sim.landingTimer = Math.max(0, sim.landingTimer - dt);
        }

        const wasGrounded = sim.isGrounded;
        sim.catVy += GRAVITY * dt;
        sim.catY += sim.catVy * dt;

        if (sim.catY >= GROUND_Y - CAT_HEIGHT) {
          sim.catY = GROUND_Y - CAT_HEIGHT;
          sim.catVy = 0;
          sim.isGrounded = true;

          if (!wasGrounded) {
            sim.landingTimer = 0.1;
            spawnDust(CAT_X + 8, GROUND_Y, 4);
            soundRefs.current.land();
            if (sim.jumpBufferTimer > 0) {
              sim.catVy = JUMP_VELOCITY;
              sim.isGrounded = false;
              sim.jumpBufferTimer = 0;
              soundRefs.current.jump();
            }
          }
        } else {
          sim.isGrounded = false;
        }

        if (sim.isGrounded) {
          sim.legTimer += dt * (sim.speed / BASE_SPEED);
          if (sim.legTimer >= 0.085) {
            sim.legTimer = 0;
            sim.legFrame = (sim.legFrame + 1) % CAT_RUN_FRAMES.length;
          }
        }

        sim.nextSpawnIn -= dx;
        if (sim.nextSpawnIn <= 0) {
          const roll = Math.random();
          const variant: Obstacle['variant'] =
            roll < 0.34
              ? 'single'
              : roll < 0.62
                ? 'tall'
                : roll < 0.84
                  ? 'wide'
                  : 'stepped';
          const obsWidth =
            variant === 'wide'
              ? 36
              : variant === 'stepped'
                ? 34
                : variant === 'tall'
                  ? 18
                  : 22;
          const obsHeight =
            variant === 'tall'
              ? 38
              : variant === 'stepped'
                ? 34
                : variant === 'wide'
                  ? 24
                  : 28;

          sim.obstacles.push({
            x: w + 16,
            width: obsWidth,
            height: obsHeight,
            variant,
          });

          const minGap = Math.max(200, sim.speed * 0.7);
          const maxGap = minGap + 150;
          sim.nextSpawnIn = minGap + Math.random() * (maxGap - minGap);
        }

        const catHitX = CAT_X + 12;
        const catHitY = sim.catY + 6;
        const catHitW = CAT_WIDTH - 16;
        const catHitH = CAT_HEIGHT - 8;

        for (let i = sim.obstacles.length - 1; i >= 0; i--) {
          const obs = sim.obstacles[i];
          obs.x -= dx;

          const obsY = GROUND_Y - obs.height;
          const obsHitX = obs.x + 3;
          const obsHitY = obsY + 3;
          const obsHitW = obs.width - 6;
          const obsHitH = obs.height - 4;

          const collided =
            catHitX < obsHitX + obsHitW &&
            catHitX + catHitW > obsHitX &&
            catHitY < obsHitY + obsHitH &&
            catHitY + catHitH > obsHitY;

          if (collided) {
            sim.status = 'gameover';
            sim.gameOverAt = performance.now();
            setStatus('gameover');
            soundRefs.current.hit();
            soundRefs.current.gameOver();
            const currentBest = Math.max(sim.bestScore, readStoredBestScore());
            if (sim.score > currentBest) {
              sim.bestScore = sim.score;
              setSessionBest(sim.score);
              persistBestScore(sim.score);
            } else {
              sim.bestScore = currentBest;
            }
            break;
          }

          if (obs.x + obs.width < -20) {
            sim.obstacles.splice(i, 1);
          }
        }
      } else if (sim.status === 'idle') {
        sim.legFrame = 0;
      }

      for (let i = sim.dust.length - 1; i >= 0; i--) {
        const p = sim.dust[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          sim.dust.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, w, LOGICAL_HEIGHT);
      ctx.fillStyle = '#0D0D0F';
      ctx.fillRect(0, 0, w, LOGICAL_HEIGHT);

      ctx.strokeStyle = 'rgba(244, 241, 234, 0.045)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, GROUND_Y);
        ctx.stroke();
      }
      for (let gy = 32; gy < GROUND_Y; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(244, 241, 234, 0.09)';
      for (let hx = 16; hx < w - 16; hx += 12) {
        ctx.fillRect(hx, 14, 1.5, 1.5);
        ctx.fillRect(hx + 6, 22, 1.5, 1.5);
      }

      const sunX = w - 68;
      const sunY = 52;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(230, 59, 46, 0.16)';
      ctx.fill();
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.arc(sunX, sunY, 23, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(230, 59, 46, 0.35)';
      ctx.stroke();
      ctx.setLineDash([]);

      if (sim.status === 'playing') {
        const speedRatio = (sim.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED);
        ctx.fillStyle = `rgba(244, 241, 234, ${0.12 + speedRatio * 0.16})`;
        const speedLines = [
          { y: 38, len: 26, offset: 0.18 },
          { y: 66, len: 42, offset: 0.52 },
          { y: 94, len: 20, offset: 0.78 },
          { y: 118, len: 34, offset: 0.36 },
        ];
        for (const sl of speedLines) {
          const lx =
            ((w - ((sim.speedLineOffset + w * sl.offset) % w)) + w) % w;
          ctx.fillRect(lx, sl.y, sl.len + speedRatio * 18, 1.5);
        }
      }

      ctx.fillStyle = 'rgba(244, 241, 234, 0.48)';
      ctx.fillRect(0, GROUND_Y, w, 1.5);

      for (let tx = -sim.groundOffset; tx < w; tx += 24) {
        const isMajor = Math.abs(Math.round(tx + sim.groundOffset) % 48) < 2;
        ctx.fillStyle = isMajor
          ? 'rgba(230, 59, 46, 0.65)'
          : 'rgba(244, 241, 234, 0.22)';
        ctx.fillRect(Math.round(tx), GROUND_Y + 4, 2, isMajor ? 7 : 4);
      }

      for (const obs of sim.obstacles) {
        const ox = Math.round(obs.x);
        const oy = GROUND_Y - obs.height;

        if (obs.variant === 'stepped') {
          const leftW = 16;
          const leftH = 22;
          const rightW = obs.width - leftW;
          const rightH = obs.height;

          ctx.fillStyle = '#18181B';
          ctx.fillRect(ox, GROUND_Y - leftH, leftW, leftH);
          ctx.fillRect(ox + leftW, oy, rightW, rightH);

          ctx.strokeStyle = '#F4F1EA';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(ox + 0.75, GROUND_Y - leftH + 0.75, leftW - 1, leftH - 1.5);
          ctx.strokeRect(ox + leftW + 0.25, oy + 0.75, rightW - 1, rightH - 1.5);

          ctx.fillStyle = '#E63B2E';
          ctx.fillRect(ox, GROUND_Y - leftH, leftW, 3);
          ctx.fillRect(ox + leftW, oy, rightW, 4);
        } else {
          ctx.fillStyle = '#18181B';
          ctx.fillRect(ox, oy, obs.width, obs.height);
          ctx.strokeStyle = '#F4F1EA';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(ox + 0.75, oy + 0.75, obs.width - 1.5, obs.height - 1.5);

          ctx.fillStyle = 'rgba(244, 241, 234, 0.22)';
          for (let py = oy + 8; py < GROUND_Y - 4; py += 5) {
            for (let px = ox + 5; px < ox + obs.width - 4; px += 5) {
              ctx.fillRect(px, py, 1.5, 1.5);
            }
          }
          ctx.fillStyle = '#E63B2E';
          ctx.fillRect(ox, oy, obs.width, 4);
        }
      }

      for (const p of sim.dust) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.accent ? '#E63B2E' : '#F4F1EA';
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2.5, 2.5);
      }
      ctx.globalAlpha = 1;

      let sprite: string[];
      if (sim.status === 'gameover') {
        sprite = CAT_HIT_SPRITE;
      } else if (!sim.isGrounded) {
        sprite = CAT_JUMP_SPRITE;
      } else {
        sprite = CAT_RUN_FRAMES[sim.legFrame];
      }

      const squashX = sim.landingTimer > 0 ? 1.12 : 1;
      const squashY = sim.landingTimer > 0 ? 0.86 : 1;
      drawCatSprite(
        ctx,
        sprite,
        Math.round(CAT_X),
        Math.round(sim.catY),
        squashX,
        squashY
      );
    };

    let lastTime = performance.now();

    const stepLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      renderFrame(dt);

      const sim = simRef.current;
      const needsNextFrame =
        isInViewRef.current &&
        !document.hidden &&
        (sim.status === 'playing' || sim.dust.length > 0);

      if (needsNextFrame) {
        rafIdRef.current = requestAnimationFrame(stepLoop);
      } else {
        rafIdRef.current = null;
      }
    };

    const startLoopIfNeeded = () => {
      if (rafIdRef.current !== null) return;
      if (!isInViewRef.current || document.hidden) return;
      const sim = simRef.current;
      if (sim.status !== 'playing' && sim.dust.length === 0) {
        renderFrame(0);
        return;
      }
      lastTime = performance.now();
      rafIdRef.current = requestAnimationFrame(stepLoop);
    };

    ensureRunningRef.current = startLoopIfNeeded;

    const resize = () => {
      const width = Math.max(260, Math.floor(container.clientWidth));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      simRef.current.width = width;
      canvas.width = width * dpr;
      canvas.height = LOGICAL_HEIGHT * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.imageSmoothingEnabled = false;
      }
      renderFrame(0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        isInViewRef.current = visible;
        if (visible) {
          startLoopIfNeeded();
        } else if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [persistBestScore, spawnDust]);

  const formattedScore = String(score).padStart(5, '0');
  const formattedBest = String(bestScore).padStart(5, '0');

  return (
    <div className="border border-[#F4F1EA]/15 bg-[#111113] p-4">
      {/* Compact Arcade Header with Independent Cat SFX Mute Toggle */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[11px] tracking-wider">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-[#E63B2E]" aria-hidden="true" />
          <span className="text-[#F4F1EA]">
            {pickText(ui.catRunnerTitle, language)}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[#8E8C86]">
          <span>
            {pickText(ui.catBestLabel, language)}{' '}
            <span className="text-[#F4F1EA]">{formattedBest}</span>
          </span>
          <span>
            {pickText(ui.catScoreLabel, language)}{' '}
            <span className="text-[#E63B2E]">{formattedScore}</span>
          </span>
          <button
            type="button"
            onClick={toggleCatMute}
            aria-pressed={!catMuted}
            aria-label={catMuted ? 'Enable Cat Runner SFX' : 'Mute Cat Runner SFX'}
            className={`inline-flex h-7 w-7 items-center justify-center border transition-colors ${
              !catMuted
                ? 'border-[#E63B2E] bg-[#E63B2E]/20 text-[#F4F1EA]'
                : 'border-[#F4F1EA]/20 text-[#8E8C86] hover:border-[#E63B2E] hover:text-[#F4F1EA]'
            }`}
          >
            {catMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#E63B2E]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Playable Arena */}
      <div
        ref={containerRef}
        tabIndex={0}
        role="application"
        data-cursor-suppress="true"
        aria-label="Cat Runner mini game. Press Space, Arrow Up, or tap to jump."
        onPointerDown={(e) => {
          e.preventDefault();
          containerRef.current?.focus({ preventScroll: true });
          startOrJump();
        }}
        onPointerUp={() => cutJumpShort()}
        className="relative w-full cursor-pointer select-none overflow-hidden border border-[#F4F1EA]/20 bg-[#0D0D0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
      >
        <canvas ref={canvasRef} className="block h-[176px] w-full" />

        {status === 'idle' && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#0A0A0B]/35 px-4 text-center">
            <div className="inline-flex items-center gap-2 border border-[#F4F1EA]/30 bg-[#0A0A0B]/90 px-3.5 py-1.5 font-mono-tabular text-xs text-[#F4F1EA]">
              <Play className="h-3.5 w-3.5 text-[#E63B2E]" aria-hidden="true" />
              <span>{pickText(ui.catIdlePrompt, language)}</span>
            </div>
          </div>
        )}

        {status === 'gameover' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0A0B]/70 px-4 text-center">
            <p className="font-bitmap text-xl tracking-tight text-[#F4F1EA]">
              {pickText(ui.catGameOver, language)}
            </p>
            <p className="mt-1 font-mono-tabular text-[11px] text-[#8E8C86]">
              {pickText(ui.catScoreLabel, language)} {formattedScore} ·{' '}
              {pickText(ui.catBestLabel, language)} {formattedBest}
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                containerRef.current?.focus({ preventScroll: true });
                startOrJump();
              }}
              className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 border border-[#E63B2E] bg-[#E63B2E] px-3.5 py-1.5 font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors hover:bg-[#F4F1EA] hover:text-[#0A0A0B]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pickText(ui.catRestart, language)}</span>
            </button>
          </div>
        )}
      </div>

      {/* Controls Footer */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[10px] tracking-wider text-[#8E8C86]">
        <span>{pickText(ui.catControlsFooter, language)}</span>
        <span>{pickText(ui.catEngineFooter, language)}</span>
      </div>
    </div>
  );
}
