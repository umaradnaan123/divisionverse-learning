import React, { useState } from 'react';
import { Volume2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useProgress } from '../context/ProgressContext';

export const TablesPage: React.FC = () => {
  const { recordAnswer } = useProgress();
  const [selectedTable, setSelectedTable] = useState<number>(12);
  const [quizDividend, setQuizDividend] = useState<number>(24);
  const [quizDivisor, setQuizDivisor] = useState<number>(4);
  const [quizInput, setQuizInput] = useState<string>('');
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  };

  const rows = Array.from({ length: 12 }, (_, i) => i + 1).map((n) => ({
    dividend: selectedTable * n,
    divisor: selectedTable,
    quotient: n,
  }));

  const newQuiz = () => {
    const d = Math.floor(Math.random() * 20) + 1;
    const q = Math.floor(Math.random() * 12) + 1;
    setQuizDivisor(d);
    setQuizDividend(d * q);
    setQuizInput('');
    setQuizFeedback(null);
  };

  const checkQuiz = () => {
    const expected = (quizDividend / quizDivisor).toString();
    const ok = quizInput.trim() === expected;
    recordAnswer(ok);
    setQuizFeedback(
      ok
        ? `Correct! ${quizDividend} ÷ ${quizDivisor} = ${expected}.`
        : `Not quite. ${quizDividend} ÷ ${quizDivisor} = ${expected}.`
    );
  };

  return (
    <div className="space-y-8">
      <PageHead
        title="Division Tables 1 to 20 – Interactive & Audio"
        description="Practice interactive division tables from 1 to 20 with audio pronunciation and missing-number challenges."
        canonicalPath="/tables"
      />

      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Interactive Division Tables (1–20)
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
          Select any number from 1 to 20 to view its division table and hear it read aloud.
        </p>
      </div>

      {/* Table Selector */}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setSelectedTable(num)}
            className={`w-11 h-11 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
              selectedTable === num
                ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                : 'glass-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            {num}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Table Display */}
        <div className="lg:col-span-7 glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Division Table of {selectedTable}
            </h2>
            <button
              onClick={() =>
                speak(
                  rows
                    .slice(0, 5)
                    .map((r) => `${r.dividend} divided by ${r.divisor} equals ${r.quotient}`)
                    .join('. ')
                )
              }
              className="px-3 py-1.5 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Listen
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {rows.map((r) => (
              <button
                key={r.quotient}
                onClick={() => speak(`${r.dividend} divided by ${r.divisor} equals ${r.quotient}`)}
                className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:border-blue-400 transition-colors cursor-pointer"
              >
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {r.dividend} ÷ {r.divisor} ={' '}
                  <span className="text-blue-600 dark:text-blue-400">{r.quotient}</span>
                </span>
                <Volume2 className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Missing Number Challenge */}
        <div className="lg:col-span-5 glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Missing-Number Challenge
            </h2>
            <button
              onClick={newQuiz}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 cursor-pointer"
              title="New Question"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-200/60 dark:border-blue-800/40 text-center space-y-4">
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {quizDividend} ÷ {quizDivisor} = ?
            </div>
            <div className="flex items-center justify-center gap-2">
              <input
                type="number"
                value={quizInput}
                onChange={(e) => setQuizInput(e.target.value)}
                placeholder="Answer"
                className="w-28 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold text-lg"
              />
              <button
                onClick={checkQuiz}
                className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 cursor-pointer"
              >
                Check
              </button>
            </div>
            {quizFeedback && (
              <div className="text-sm font-bold text-blue-700 dark:text-blue-300 flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {quizFeedback}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
