import { useEffect, useRef, useState } from 'react';
import { Gamepad2, RotateCcw, Trophy, Zap, Grid3X3, Play } from 'lucide-react';

type ActiveGame = 'snake' | 'memory' | 'reflex';

const MEMORY_SYMBOLS = ['⚡', '🎮', '👾', '🔮', '🚀', '💎'];

function NeonSnakeGame() {
  const GRID = 14;
  const [snake, setSnake] = useState<{ x: number; y: number }[]>([
    { x: 7, y: 7 },
    { x: 6, y: 7 },
  ]);
  const [food, setFood] = useState({ x: 10, y: 7 });
  const [dir, setDir] = useState<{ x: number; y: number }>({ x: 1, y: 0 });
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem('adslogica_snake_best') || 0));

  const dirRef = useRef(dir);
  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  const spawnFood = (occupied: { x: number; y: number }[]) => {
    let next = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    while (occupied.some((s) => s.x === next.x && s.y === next.y)) {
      next = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    }
    return next;
  };

  const resetGame = () => {
    const init = [
      { x: 7, y: 7 },
      { x: 6, y: 7 },
    ];
    setSnake(init);
    setFood({ x: 10, y: 7 });
    setDir({ x: 1, y: 0 });
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  useEffect(() => {
    if (!running || gameOver) return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        const next = {
          x: head.x + dirRef.current.x,
          y: head.y + dirRef.current.y,
        };
        if (
          next.x < 0 ||
          next.x >= GRID ||
          next.y < 0 ||
          next.y >= GRID ||
          prev.some((s) => s.x === next.x && s.y === next.y)
        ) {
          setGameOver(true);
          setRunning(false);
          return prev;
        }
        const ate = next.x === food.x && next.y === food.y;
        const grown = [next, ...prev];
        if (!ate) grown.pop();
        else {
          setScore((s) => {
            const ns = s + 10;
            if (ns > best) {
              setBest(ns);
              localStorage.setItem('adslogica_snake_best', String(ns));
            }
            return ns;
          });
          setFood(spawnFood(grown));
        }
        return grown;
      });
    }, 150);
    return () => window.clearInterval(id);
  }, [running, gameOver, food, best]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running) return;
      const d = dirRef.current;
      if (e.key === 'ArrowUp' && d.y !== 1) setDir({ x: 0, y: -1 });
      else if (e.key === 'ArrowDown' && d.y !== -1) setDir({ x: 0, y: 1 });
      else if (e.key === 'ArrowLeft' && d.x !== 1) setDir({ x: -1, y: 0 });
      else if (e.key === 'ArrowRight' && d.x !== -1) setDir({ x: 1, y: 0 });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-xs items-center justify-between text-xs font-mono">
        <span className="text-purple-300">SCORE: {score}</span>
        <span className="text-cyan-300">BEST: {best}</span>
      </div>

      <div
        className="grid gap-0.5 rounded-xl border border-purple-500/40 bg-[#06030d] p-1.5"
        style={{ gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID;
          const y = Math.floor(idx / GRID);
          const isHead = snake[0]?.x === x && snake[0]?.y === y;
          const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={idx}
              className={`h-4 w-4 sm:h-5 sm:w-5 rounded-[3px] transition-colors ${
                isHead
                  ? 'bg-fuchsia-400 shadow-[0_0_8px_#e879f9]'
                  : isBody
                    ? 'bg-purple-500/80'
                    : isFood
                      ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                      : 'bg-white/[0.03]'
              }`}
            />
          );
        })}
      </div>

      {/* Mobile D-pad + Controls */}
      <div className="flex flex-col items-center gap-1.5">
        <button
          type="button"
          onClick={() => dirRef.current.y !== 1 && setDir({ x: 0, y: -1 })}
          className="h-8 w-12 rounded-lg border border-purple-500/30 bg-purple-500/15 text-xs text-purple-200 active:bg-purple-500/40 cursor-pointer"
        >
          ▲
        </button>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => dirRef.current.x !== 1 && setDir({ x: -1, y: 0 })}
            className="h-8 w-12 rounded-lg border border-purple-500/30 bg-purple-500/15 text-xs text-purple-200 active:bg-purple-500/40 cursor-pointer"
          >
            ◀
          </button>
          <button
            type="button"
            onClick={() => dirRef.current.y !== -1 && setDir({ x: 0, y: 1 })}
            className="h-8 w-12 rounded-lg border border-purple-500/30 bg-purple-500/15 text-xs text-purple-200 active:bg-purple-500/40 cursor-pointer"
          >
            ▼
          </button>
          <button
            type="button"
            onClick={() => dirRef.current.x !== -1 && setDir({ x: 1, y: 0 })}
            className="h-8 w-12 rounded-lg border border-purple-500/30 bg-purple-500/15 text-xs text-purple-200 active:bg-purple-500/40 cursor-pointer"
          >
            ▶
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={resetGame}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
      >
        {running ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {gameOver ? 'Game Over — Play Again' : running ? 'Restart' : 'Start Neon Snake'}
      </button>
    </div>
  );
}

function MemoryMatrixGame() {
  const createDeck = () =>
    [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, id) => ({ id, symbol, matched: false }));

  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || cards[index].matched) return;
    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nextFlipped;
      if (cards[a].symbol === cards[b].symbol) {
        setCards((prev) =>
          prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
        );
        setFlipped([]);
      } else {
        window.setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const reset = () => {
    setCards(createDeck());
    setFlipped([]);
    setMoves(0);
  };

  const won = cards.every((c) => c.matched);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-xs items-center justify-between text-xs font-mono">
        <span className="text-purple-300">MOVES: {moves}</span>
        <span className="text-emerald-300">
          MATCHED: {cards.filter((c) => c.matched).length / 2}/{MEMORY_SYMBOLS.length}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((card, i) => {
          const revealed = flipped.includes(i) || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(i)}
              className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl border text-xl transition-all cursor-pointer ${
                card.matched
                  ? 'border-emerald-400/50 bg-emerald-500/15'
                  : revealed
                    ? 'border-purple-400 bg-purple-500/25'
                    : 'border-purple-500/25 bg-[#120b24] hover:border-purple-400/60'
              }`}
            >
              {revealed ? card.symbol : '?'}
            </button>
          );
        })}
      </div>

      {won && (
        <p className="text-xs font-semibold text-emerald-300">
          Matrix Cleared in {moves} moves!
        </p>
      )}

      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center gap-2 rounded-xl border border-purple-500/35 bg-purple-500/15 px-4 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-500/25 cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Shuffle Deck
      </button>
    </div>
  );
}

function ReactionReflexGame() {
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'ready' | 'result' | 'early'>('idle');
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);
  const startRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  const startRound = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('waiting');
    const delay = 1200 + Math.random() * 2200;
    timerRef.current = window.setTimeout(() => {
      startRef.current = performance.now();
      setPhase('ready');
    }, delay);
  };

  const handlePadClick = () => {
    if (phase === 'idle' || phase === 'result' || phase === 'early') {
      startRound();
    } else if (phase === 'waiting') {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPhase('early');
    } else if (phase === 'ready') {
      const elapsed = Math.round(performance.now() - startRef.current);
      setReactionMs(elapsed);
      setBestMs((prev) => (prev === null || elapsed < prev ? elapsed : prev));
      setPhase('result');
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-xs items-center justify-between text-xs font-mono">
        <span className="text-purple-300">
          LAST: {reactionMs !== null ? `${reactionMs} ms` : '—'}
        </span>
        <span className="text-cyan-300">
          BEST: {bestMs !== null ? `${bestMs} ms` : '—'}
        </span>
      </div>

      <button
        type="button"
        onClick={handlePadClick}
        className={`flex h-44 w-full max-w-xs flex-col items-center justify-center rounded-2xl border p-6 text-center transition-all cursor-pointer ${
          phase === 'ready'
            ? 'border-emerald-400 bg-emerald-500/25 shadow-[0_0_30px_rgba(16,185,129,0.4)]'
            : phase === 'waiting'
              ? 'border-amber-400/50 bg-amber-500/10'
              : phase === 'early'
                ? 'border-rose-400/60 bg-rose-500/15'
                : 'border-purple-500/35 bg-[#120b24] hover:border-purple-400'
        }`}
      >
        <Zap className="mb-2 h-7 w-7 text-purple-300" />
        <span className="font-display text-base font-bold text-white">
          {phase === 'idle' && 'Tap to Start Reflex Test'}
          {phase === 'waiting' && 'Wait for Neon Green...'}
          {phase === 'ready' && 'CLICK NOW!'}
          {phase === 'early' && 'Too Early! Tap to Retry'}
          {phase === 'result' && `${reactionMs} ms — Tap to Go Again`}
        </span>
      </button>
    </div>
  );
}

export function GamesSection() {
  const [activeGame, setActiveGame] = useState<ActiveGame>('snake');

  const games: { id: ActiveGame; title: string; desc: string; icon: typeof Gamepad2 }[] = [
    {
      id: 'snake',
      title: 'Neon Snake',
      desc: 'Classic cyber-grid snake with high-score persistence.',
      icon: Gamepad2,
    },
    {
      id: 'memory',
      title: 'Cyber Memory Matrix',
      desc: 'Match all neon pairs in the fewest possible moves.',
      icon: Grid3X3,
    },
    {
      id: 'reflex',
      title: 'Reaction Reflex',
      desc: 'Measure your millisecond visual-motor reaction speed.',
      icon: Trophy,
    },
  ];

  return (
    <section id="games-section" aria-labelledby="games-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Interactive Arcade
          </span>
          <h2 id="games-heading" className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Online Games
          </h2>
        </div>
        <p className="text-sm text-slate-400">
          Zero downloads. Instant browser play on mobile and desktop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Game Selector Cards */}
        <div className="space-y-3 lg:col-span-5">
          {games.map((g) => {
            const Icon = g.icon;
            const selected = activeGame === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGame(g.id)}
                className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  selected
                    ? 'border-purple-400 bg-purple-500/15 shadow-[0_0_20px_rgba(168,85,247,0.25)]'
                    : 'border-purple-500/20 bg-[#0d081a]/90 hover:border-purple-500/40'
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{g.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{g.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Game Arena */}
        <div className="flex items-center justify-center rounded-2xl border border-purple-500/30 bg-[#0b0718]/95 p-6 lg:col-span-7 neon-glow-purple">
          {activeGame === 'snake' && <NeonSnakeGame />}
          {activeGame === 'memory' && <MemoryMatrixGame />}
          {activeGame === 'reflex' && <ReactionReflexGame />}
        </div>
      </div>
    </section>
  );
}
