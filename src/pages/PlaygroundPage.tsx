import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  Calculator,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  Play,
  Sparkles,
} from 'lucide-react';
import { solveDivisionInput } from '../utils/divisionEngine';
import { PageHead } from '../components/PageHead';
import { useProgress } from '../context/ProgressContext';
import { trackEvent } from '../utils/analytics';
import { FOOD_THEMES, FoodObjectSvg, type FoodThemeId } from '../components/FoodObjectSvg';
import { AnimatedDivisionStage } from '../components/AnimatedDivisionStage';

export const PlaygroundPage: React.FC = () => {
  const { recordAnswer } = useProgress();
  const [dividendInput, setDividendInput] = useState('24');
  const [divisorInput, setDivisorInput] = useState('4');
  const [submittedPair, setSubmittedPair] = useState({ a: '24', b: '4' });
  const [themeId, setThemeId] = useState<FoodThemeId>('chocolate');
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Try It Yourself state
  const [tryMode, setTryMode] = useState(false);
  const [userQuotient, setUserQuotient] = useState('');
  const [userRemainder, setUserRemainder] = useState('');
  const [tryFeedback, setTryFeedback] = useState<string | null>(null);
  const [tryHintShown, setTryHintShown] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const solution = solveDivisionInput(submittedPair.a, submittedPair.b);

  const handleLearnDivision = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSubmittedPair({ a: dividendInput, b: divisorInput });
    trackEvent('division_calculation', { theme: themeId });
    trackEvent('animation_started', { theme: themeId });
    setActiveStepIdx(0);
    setUserQuotient('');
    setUserRemainder('');
    setTryFeedback(null);
    setTryHintShown(false);
    setRevealed(false);
  };

  const applyPreset = (a: string, b: string) => {
    setDividendInput(a);
    setDivisorInput(b);
    setSubmittedPair({ a, b });
    setActiveStepIdx(0);
    setUserQuotient('');
    setUserRemainder('');
    setTryFeedback(null);
    setTryHintShown(false);
    setRevealed(false);
  };

  const checkTryItYourself = () => {
    if (!solution.valid) return;
    const qOk = userQuotient.trim() === solution.quotientStr;
    const rOk =
      !solution.isIntegerDivision ||
      (userRemainder.trim() === '' ? '0' : userRemainder.trim()) === solution.remainderStr;

    const ok = qOk && rOk;
    recordAnswer(ok);

    if (ok) {
      setTryFeedback('Correct! You solved it yourself! 🎉');
      setRevealed(true);
    } else if (!qOk) {
      setTryFeedback(
        `Not quite! Check your quotient. Hint: ${solution.divisorStr} × ? gets closest to ${solution.dividendStr}.`
      );
    } else {
      setTryFeedback(
        `Your quotient is right, but check the remainder! Subtract ${solution.divisorStr} × ${solution.quotientStr} from ${solution.dividendStr}.`
      );
    }
  };

  return (
    <div className="space-y-8">
      <PageHead
        title="Interactive Division Teacher & Playground"
        description="Enter any two numbers to learn how to divide them step by step with smart tricks, long division animation, and Try It Yourself mode."
        canonicalPath="/playground"
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            Personal Division Teacher
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Learn Any Division Problem
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
            Enter any integers, decimals, or negative numbers—and learn how to solve them step by step.
          </p>
        </div>

        <button
          onClick={() => setTryMode((m) => !m)}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
            tryMode
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
              : 'glass-card border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          {tryMode ? 'Exit Try It Yourself' : 'Try It Yourself Mode'}
        </button>
      </div>

      {/* 1. Number Input Form */}
      <form
        onSubmit={handleLearnDivision}
        className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
      >
        <div className="flex flex-wrap items-end gap-4">
          <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            First Number (Dividend)
            <input
              type="text"
              inputMode="decimal"
              value={dividendInput}
              onChange={(e) => setDividendInput(e.target.value)}
              placeholder="e.g. 144"
              className="mt-1.5 block w-36 sm:w-44 px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xl font-extrabold text-slate-900 dark:text-white"
            />
          </label>

          <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 pb-2.5">÷</span>

          <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            Second Number (Divisor)
            <input
              type="text"
              inputMode="decimal"
              value={divisorInput}
              onChange={(e) => setDivisorInput(e.target.value)}
              placeholder="e.g. 12"
              className="mt-1.5 block w-36 sm:w-44 px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xl font-extrabold text-slate-900 dark:text-white"
            />
          </label>

          <button
            type="submit"
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-blue-500/25 hover:opacity-95 flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Start Animation
          </button>
        </div>

        {/* Food & Object Theme Selector */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          {FOOD_THEMES.map((t) => (
            <button
              type="button"
              key={t.id}
              onClick={() => setThemeId(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                themeId === t.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700'
              }`}
            >
              <FoodObjectSvg theme={t.id} size={18} />
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { a: '144', b: '12' },
            { a: '250', b: '5' },
            { a: '300', b: '25' },
            { a: '45.6', b: '10' },
            { a: '17', b: '5' },
            { a: '12', b: '0' },
          ].map((ex) => (
            <button
              type="button"
              key={`${ex.a}-${ex.b}`}
              onClick={() => applyPreset(ex.a, ex.b)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-blue-900/40 cursor-pointer"
            >
              Try {ex.a} ÷ {ex.b}
            </button>
          ))}
        </div>
      </form>

      {!solution.valid ? (
        <div className="p-6 rounded-3xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/60 flex items-start gap-3 text-rose-800 dark:text-rose-200">
          <AlertCircle className="w-6 h-6 shrink-0 mt-0.5 text-rose-600" />
          <div>
            <h2 className="font-extrabold text-lg">Invalid Division Input</h2>
            <p className="text-sm mt-1">{solution.error}</p>
          </div>
        </div>
      ) : (
        <>
          {/* 5-Scene Animated Division Stage */}
          {solution.isIntegerDivision && Number(solution.divisorStr) > 0 && Number(solution.dividendStr) >= 0 && (
            <AnimatedDivisionStage
              dividend={Number(solution.dividendStr)}
              divisor={Number(solution.divisorStr)}
              themeId={themeId}
            />
          )}

          {/* Try It Yourself Interactive Panel */}
          {tryMode && (
            <div className="glass-card rounded-3xl border-2 border-purple-400/60 dark:border-purple-600/50 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Try It Yourself: {solution.dividendStr} ÷ {solution.divisorStr}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTryHintShown((h) => !h)}
                    className="px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Hint
                  </button>
                  <button
                    onClick={() => setRevealed(true)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Reveal Solution
                  </button>
                </div>
              </div>

              {tryHintShown && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-xs text-amber-800 dark:text-amber-200">
                  <strong>Hint:</strong> {solution.smartTrick.name} — {solution.smartTrick.description}
                </div>
              )}

              <div className="flex flex-wrap items-end gap-3">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Quotient
                  <input
                    type="text"
                    value={userQuotient}
                    onChange={(e) => setUserQuotient(e.target.value)}
                    placeholder="?"
                    className="mt-1 block w-32 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
                  />
                </label>

                {solution.isIntegerDivision && (
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Remainder (optional, 0 if none)
                    <input
                      type="text"
                      value={userRemainder}
                      onChange={(e) => setUserRemainder(e.target.value)}
                      placeholder="0"
                      className="mt-1 block w-32 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
                    />
                  </label>
                )}

                <button
                  onClick={checkTryItYourself}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-sm hover:bg-purple-700 cursor-pointer"
                >
                  Check Answer
                </button>
              </div>

              {tryFeedback && (
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-sm font-bold text-blue-800 dark:text-blue-200">
                  {tryFeedback}
                </div>
              )}
            </div>
          )}

          {(!tryMode || revealed) && (
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Left Column: Analysis + Teacher Explanation + Smart Trick */}
              <div className="lg:col-span-5 space-y-5">
                <motion.div
                  key={`${solution.dividendStr}-${solution.divisorStr}`}
                  initial={{ scale: 0.98, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-600 dark:text-blue-400">
                    <Calculator className="w-4 h-4" />
                    {solution.dividendStr} ÷ {solution.divisorStr}
                  </div>
                  <div className="text-4xl font-extrabold text-slate-900 dark:text-white">
                    {solution.quotientStr}
                    {solution.isIntegerDivision && solution.remainderStr !== '0' && (
                      <span className="text-xl text-purple-600 dark:text-purple-400 ml-2">
                        R {solution.remainderStr}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Decimal Result: <strong>{solution.decimalResult}</strong>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 text-sm text-emerald-800 dark:text-emerald-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <strong>Verification:</strong> {solution.verification}
                    </div>
                  </div>
                </motion.div>

                {/* Teacher Step-by-Step Explanation */}
                <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
                  <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    Teacher&apos;s Step-by-Step Explanation
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {solution.teacherExplanation.map((line, i) => (
                      <li key={i} className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Smart Easy Trick Finder */}
                <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-600 dark:text-amber-400">
                    <Lightbulb className="w-4 h-4" />
                    Smart Easy Trick Finder
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {solution.smartTrick.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {solution.smartTrick.description}
                  </p>
                  <ul className="list-disc list-inside text-sm text-slate-700 dark:text-slate-200 space-y-1">
                    {solution.smartTrick.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Multiple Methods + Animated Long Division */}
              <div className="lg:col-span-7 space-y-5">
                <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
                  <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    Multiple Solving Methods
                  </h2>
                  <div className="p-3 rounded-xl bg-blue-50/90 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 text-sm text-blue-900 dark:text-blue-200">
                    <strong>Easiest Method:</strong> {solution.easiestMethodReason}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                      <div className="font-bold text-purple-600 dark:text-purple-400 mb-1">
                        Multiplication Method
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{solution.multiplicationMethod}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
                      <div className="font-bold text-blue-600 dark:text-blue-400 mb-1">
                        Mental Calculation
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{solution.mentalMethod}</p>
                    </div>
                  </div>
                </div>

                {solution.steps.length > 0 && (
                  <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                        Interactive Long Division Steps
                      </h2>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                          className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                        >
                          Prev
                        </button>
                        <button
                          onClick={() =>
                            setActiveStepIdx((i) => Math.min(solution.steps.length - 1, i + 1))
                          }
                          className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                        >
                          Next Step
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                      {solution.steps.map((s, idx) => {
                        const isActive = idx === activeStepIdx;
                        return (
                          <button
                            key={s.stepNumber}
                            onClick={() => setActiveStepIdx(idx)}
                            className={`w-full text-left p-3 rounded-2xl border flex items-start gap-3 text-sm transition-all cursor-pointer ${
                              isActive
                                ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 shadow-sm'
                                : 'bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-80'
                            }`}
                          >
                            <span className="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold text-xs shrink-0">
                              {s.action}
                            </span>
                            <span className="text-slate-700 dark:text-slate-200">{s.description}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
