import { useState } from 'react';
import { KeyRound, Braces, Palette, FileText, Copy, Check, RefreshCw } from 'lucide-react';

export function ToolsSection() {
  // 1. Password Generator
  const [pwLen, setPwLen] = useState(16);
  const [pwSymbols, setPwSymbols] = useState(true);
  const [password, setPassword] = useState(() => 'AdsL0g!ca#94xQ2');
  const [copiedPw, setCopiedPw] = useState(false);

  const generatePassword = () => {
    const base = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const charset = pwSymbols ? `${base}!@#$%^&*_-+=` : base;
    let out = '';
    const arr = new Uint32Array(pwLen);
    crypto.getRandomValues(arr);
    for (let i = 0; i < pwLen; i++) {
      out += charset[arr[i] % charset.length];
    }
    setPassword(out);
    setCopiedPw(false);
  };

  // 2. JSON Formatter
  const [jsonInput, setJsonInput] = useState('{"platform":"AdsLogica","status":"online","phase":1}');
  const [jsonError, setJsonError] = useState('');

  const formatJson = (pretty: boolean) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(pretty ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed));
      setJsonError('');
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Invalid JSON');
    }
  };

  // 3. Neon Gradient Studio
  const [c1, setC1] = useState('#7e22ce');
  const [c2, setC2] = useState('#06b6d4');
  const [copiedCss, setCopiedCss] = useState(false);
  const gradientCss = `linear-gradient(135deg, ${c1}, ${c2})`;

  const randomizeColors = () => {
    const hex = () => `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`;
    setC1(hex());
    setC2(hex());
    setCopiedCss(false);
  };

  // 4. Word & Character Counter
  const [text, setText] = useState('AdsLogica combines fast browser games, useful creator tools, and clean monetization architecture.');
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const readMins = Math.max(1, Math.ceil(words / 200));

  return (
    <section id="tools-section" aria-labelledby="tools-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Client-Side Utilities
          </span>
          <h2 id="tools-heading" className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Useful Tools
          </h2>
        </div>
        <p className="text-sm text-slate-400">
          Fast, private utilities running 100% in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Tool 1: Password Generator */}
        <div className="rounded-2xl border border-purple-500/25 bg-[#0d081a]/90 p-5">
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-5 w-5 text-purple-400" />
            <h3 className="font-display text-lg font-semibold text-white">Password &amp; Key Generator</h3>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-purple-500/25 bg-[#070410] px-3 py-2.5 font-mono text-xs text-purple-200">
            <span className="flex-1 truncate">{password}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(password);
                setCopiedPw(true);
              }}
              className="rounded-md p-1 text-slate-400 hover:bg-purple-500/20 hover:text-white cursor-pointer"
              aria-label="Copy password"
            >
              {copiedPw ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <label className="flex items-center gap-2">
              Length: <span className="font-mono text-purple-300">{pwLen}</span>
              <input
                type="range"
                min={8}
                max={32}
                value={pwLen}
                onChange={(e) => setPwLen(Number(e.target.value))}
                className="accent-purple-500"
              />
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={pwSymbols}
                onChange={(e) => setPwSymbols(e.target.checked)}
                className="accent-purple-500"
              />
              Symbols
            </label>
            <button
              type="button"
              onClick={generatePassword}
              className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3 py-1.5 font-semibold text-white hover:bg-purple-500 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Generate
            </button>
          </div>
        </div>

        {/* Tool 2: JSON Formatter */}
        <div className="rounded-2xl border border-cyan-500/25 bg-[#080d1a]/90 p-5">
          <div className="flex items-center gap-2.5">
            <Braces className="h-5 w-5 text-cyan-400" />
            <h3 className="font-display text-lg font-semibold text-white">JSON Formatter &amp; Validator</h3>
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            rows={4}
            aria-label="JSON input"
            className="mt-3 w-full rounded-xl border border-cyan-500/25 bg-[#050811] p-3 font-mono text-xs text-cyan-100 focus:border-cyan-400 focus:outline-none"
          />
          {jsonError && <p className="mt-1.5 text-xs text-rose-400">{jsonError}</p>}
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => formatJson(true)}
              className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-500 cursor-pointer"
            >
              Beautify
            </button>
            <button
              type="button"
              onClick={() => formatJson(false)}
              className="rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 cursor-pointer"
            >
              Minify
            </button>
          </div>
        </div>

        {/* Tool 3: Neon Gradient Studio */}
        <div className="rounded-2xl border border-fuchsia-500/25 bg-[#11081a]/90 p-5">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-fuchsia-400" />
            <h3 className="font-display text-lg font-semibold text-white">Neon Gradient Studio</h3>
          </div>
          <div
            className="mt-3 h-20 w-full rounded-xl border border-white/10"
            style={{ background: gradientCss }}
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <input type="color" value={c1} onChange={(e) => setC1(e.target.value)} aria-label="Start color" />
              <input type="color" value={c2} onChange={(e) => setC2(e.target.value)} aria-label="End color" />
              <button
                type="button"
                onClick={randomizeColors}
                className="rounded-lg border border-fuchsia-500/30 bg-fuchsia-500/10 px-2.5 py-1 text-fuchsia-200 hover:bg-fuchsia-500/20 cursor-pointer"
              >
                Randomize
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(`background: ${gradientCss};`);
                setCopiedCss(true);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-fuchsia-600 px-3 py-1.5 font-semibold text-white hover:bg-fuchsia-500 cursor-pointer"
            >
              {copiedCss ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCss ? 'Copied CSS' : 'Copy CSS'}
            </button>
          </div>
        </div>

        {/* Tool 4: Word & Character Counter */}
        <div className="rounded-2xl border border-purple-500/25 bg-[#0d081a]/90 p-5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-purple-400" />
            <h3 className="font-display text-lg font-semibold text-white">Word &amp; Character Counter</h3>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            aria-label="Text to analyze"
            className="mt-3 w-full rounded-xl border border-purple-500/25 bg-[#070410] p-3 text-xs text-slate-200 focus:border-purple-400 focus:outline-none"
          />
          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="rounded-lg bg-purple-500/10 p-2 border border-purple-500/20">
              <div className="text-purple-300 font-bold">{words}</div>
              <div className="text-[10px] text-slate-400">WORDS</div>
            </div>
            <div className="rounded-lg bg-purple-500/10 p-2 border border-purple-500/20">
              <div className="text-cyan-300 font-bold">{chars}</div>
              <div className="text-[10px] text-slate-400">CHARS</div>
            </div>
            <div className="rounded-lg bg-purple-500/10 p-2 border border-purple-500/20">
              <div className="text-fuchsia-300 font-bold">{readMins}m</div>
              <div className="text-[10px] text-slate-400">READ TIME</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
