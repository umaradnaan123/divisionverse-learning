import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { PageHead } from '../components/PageHead';

const presets = [
  { dividend: 144, divisor: 12, q1: '1', p1: '12', r1: '2', bd: '24', q2: '2', p2: '24', r2: '0' },
  { dividend: 168, divisor: 14, q1: '1', p1: '14', r1: '2', bd: '28', q2: '2', p2: '28', r2: '0' },
  { dividend: 195, divisor: 15, q1: '1', p1: '15', r1: '4', bd: '45', q2: '3', p2: '45', r2: '0' },
];

export const LongDivisionPage: React.FC = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const p = presets[presetIdx];

  const [q1, setQ1] = useState('');
  const [p1, setP1] = useState('');
  const [r1, setR1] = useState('');
  const [bd, setBd] = useState('');
  const [q2, setQ2] = useState('');
  const [hint, setHint] = useState<string | null>(null);

  const reset = (idx: number) => {
    setPresetIdx(idx);
    setQ1('');
    setP1('');
    setR1('');
    setBd('');
    setQ2('');
    setHint(null);
  };

  const allCorrect =
    q1.trim() === p.q1 &&
    p1.trim() === p.p1 &&
    r1.trim() === p.r1 &&
    bd.trim() === p.bd &&
    q2.trim() === p.q2;

  const checkHints = () => {
    if (q1.trim() !== p.q1) {
      setHint(`Step 1 (Divide): How many times does ${p.divisor} fit into ${p.dividend.toString().slice(0, 2)}?`);
    } else if (p1.trim() !== p.p1) {
      setHint(`Step 2 (Multiply): What is ${p.q1} × ${p.divisor}?`);
    } else if (r1.trim() !== p.r1) {
      setHint(`Step 3 (Subtract): What is ${p.dividend.toString().slice(0, 2)} − ${p.p1}?`);
    } else if (bd.trim() !== p.bd) {
      setHint(`Step 4 (Bring Down): Bring down ${p.dividend.toString()[2]} next to ${p.r1}.`);
    } else if (q2.trim() !== p.q2) {
      setHint(`Step 5 (Repeat): How many times does ${p.divisor} fit into ${p.bd}?`);
    } else {
      setHint('Every step is 100% correct! Great job!');
    }
  };

  return (
    <div className="space-y-8">
      <PageHead
        title="Long Division Step by Step – Interactive Workspace"
        description="Learn long division with the 5-step method: Divide, Multiply, Subtract, Bring down, Repeat."
        canonicalPath="/long-division"
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Interactive Long Division Workspace
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
            Follow the 5 steps: <strong>1. Divide → 2. Multiply → 3. Subtract → 4. Bring Down → 5. Repeat</strong>.
          </p>
        </div>

        <div className="flex gap-2">
          {presets.map((item, idx) => (
            <button
              key={item.dividend}
              onClick={() => reset(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                presetIdx === idx
                  ? 'bg-blue-600 text-white'
                  : 'glass-card border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {item.dividend} ÷ {item.divisor}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 max-w-2xl space-y-5">
        <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Solve: {p.dividend} ÷ {p.divisor}
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <span><strong>1. Divide:</strong> {p.dividend.toString().slice(0, 2)} ÷ {p.divisor} =</span>
            <input
              value={q1}
              onChange={(e) => setQ1(e.target.value)}
              placeholder="?"
              className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-bold"
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <span><strong>2. Multiply:</strong> {q1 || '?'} × {p.divisor} =</span>
            <input
              value={p1}
              onChange={(e) => setP1(e.target.value)}
              placeholder="?"
              className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-bold"
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <span><strong>3. Subtract:</strong> {p.dividend.toString().slice(0, 2)} − {p1 || '?'} =</span>
            <input
              value={r1}
              onChange={(e) => setR1(e.target.value)}
              placeholder="?"
              className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-bold"
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <span><strong>4. Bring Down:</strong> Bring down {p.dividend.toString()[2]} next to {r1 || '?'} →</span>
            <input
              value={bd}
              onChange={(e) => setBd(e.target.value)}
              placeholder="?"
              className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-bold"
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <span><strong>5. Repeat:</strong> {bd || '?'} ÷ {p.divisor} =</span>
            <input
              value={q2}
              onChange={(e) => setQ2(e.target.value)}
              placeholder="?"
              className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-bold"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={checkHints}
            className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center gap-1.5 hover:bg-blue-700 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            Check / Get Hint
          </button>
          <button
            onClick={() => reset(presetIdx)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        {hint && (
          <div
            className={`p-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              allCorrect
                ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200'
                : 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {hint}
          </div>
        )}
      </div>
    </div>
  );
};
