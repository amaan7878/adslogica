import { useState } from 'react';
import { Flame, Headphones, Tv, HelpCircle, CheckCircle2, XCircle } from 'lucide-react';

const TRIVIA = [
  {
    q: 'Which rendering engine powers modern Chromium-based browsers?',
    options: ['Gecko', 'Blink', 'WebKit Classic', 'Presto'],
    answer: 1,
  },
  {
    q: 'What does CLS stand for in Core Web Vitals?',
    options: [
      'Cumulative Layout Shift',
      'Client Load Speed',
      'Cached Layer Style',
      'Content Link Score',
    ],
    answer: 0,
  },
  {
    q: 'Which protocol enables low-latency full-duplex communication in web games?',
    options: ['FTP', 'WebSockets', 'SMTP', 'SNMP'],
    answer: 1,
  },
];

const FEATURED_CARDS = [
  {
    tag: 'Esports & Gaming',
    title: 'Browser Arcade Renaissance',
    desc: 'WebGL and WebAssembly are turning zero-install browser games into fast, cross-device experiences.',
    icon: Flame,
    accent: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
  },
  {
    tag: 'Audio & Focus',
    title: 'Synthwave Coding Playlists',
    desc: 'Curated dark-synth and lo-fi beats designed for deep focus during late-night gaming and dev sessions.',
    icon: Headphones,
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    tag: 'Digital Culture',
    title: 'Indie Creator Spotlights',
    desc: 'Weekly highlights of solo developers building open web tools, micro-games, and creative experiments.',
    icon: Tv,
    accent: 'text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10',
  },
];

export function EntertainmentSection() {
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const current = TRIVIA[qIdx];

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === current.answer) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    setPicked(null);
    setQIdx((prev) => (prev + 1) % TRIVIA.length);
  };

  return (
    <section id="entertainment-section" aria-labelledby="entertainment-heading" className="space-y-6">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-fuchsia-400">
          Curated Hub
        </span>
        <h2 id="entertainment-heading" className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
          Entertainment &amp; Interactive Trivia
        </h2>
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {FEATURED_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-2xl border border-purple-500/20 bg-[#0d081a]/90 p-5 transition hover:border-purple-400/45"
            >
              <div>
                <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${card.accent}`}>
                  <Icon className="h-3.5 w-3.5" />
                  {card.tag}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {card.desc}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Trivia Widget */}
      <div className="rounded-2xl border border-purple-500/30 bg-[#0b0718]/95 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-purple-400" />
            <h3 className="font-display text-lg font-semibold text-white">
              Quick Tech &amp; Gaming Trivia
            </h3>
          </div>
          <span className="font-mono text-xs text-cyan-300">
            Question {qIdx + 1}/{TRIVIA.length} • Score: {score}
          </span>
        </div>

        <p className="mt-4 text-sm font-medium text-slate-200">{current.q}</p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {current.options.map((opt, idx) => {
            const isCorrect = idx === current.answer;
            const isSelected = picked === idx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePick(idx)}
                className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm transition cursor-pointer ${
                  picked === null
                    ? 'border-purple-500/25 bg-[#120b24] text-slate-200 hover:border-purple-400'
                    : isCorrect
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                      : isSelected
                        ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                        : 'border-white/5 bg-[#090613] text-slate-500'
                }`}
              >
                <span>{opt}</span>
                {picked !== null && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                {picked !== null && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-400" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <button
            type="button"
            onClick={nextQuestion}
            className="mt-4 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 cursor-pointer"
          >
            Next Question →
          </button>
        )}
      </div>
    </section>
  );
}
