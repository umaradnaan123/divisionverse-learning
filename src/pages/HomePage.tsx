import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Sparkles,
  Trophy,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { PiggyBankDemo } from '../components/PiggyBankDemo';
import { PageHead } from '../components/PageHead';
import { FoodObjectSvg, type FoodThemeId } from '../components/FoodObjectSvg';

const floatingItems: { theme: FoodThemeId; className: string; duration: number; delay: number }[] = [
  { theme: 'chocolate', className: 'top-2 right-8 opacity-25 dark:opacity-20', duration: 5, delay: 0 },
  { theme: 'cupcake', className: 'top-24 right-1/3 opacity-25 dark:opacity-20', duration: 6, delay: 0.5 },
  { theme: 'pizza', className: 'bottom-6 left-10 opacity-25 dark:opacity-20', duration: 5.5, delay: 1 },
  { theme: 'fruit', className: 'top-10 left-1/4 opacity-20 dark:opacity-15', duration: 7, delay: 0.3 },
];

export const HomePage: React.FC = () => {
  const { progress } = useProgress();
  const [shared, setShared] = useState(true);

  const completedCount = progress.completedLessons.length;
  const progressPercent = Math.round((completedCount / 10) * 100);

  return (
    <div className="space-y-12">
      <PageHead
        title="Learn Division Online – Free Interactive Division Calculator | DivisionVerse"
        description="Learn division easily with DivisionVerse! Use free interactive division tools, animated chocolates, cakes, and step-by-step examples to master division."
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="relative grid lg:grid-cols-2 gap-8 items-center">
        {/* Floating Animated Food & Math Symbols */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10" aria-hidden="true">
          {floatingItems.map((item, idx) => (
            <motion.div
              key={idx}
              className={`absolute hidden sm:block ${item.className}`}
              animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }}
              transition={{ duration: item.duration, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
            >
              <FoodObjectSvg theme={item.theme} size={44} />
            </motion.div>
          ))}
          <motion.span
            className="absolute top-6 left-4 text-4xl font-extrabold text-blue-500/15 dark:text-blue-400/15 select-none"
            animate={{ y: [0, 12, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ÷
          </motion.span>
          <motion.span
            className="absolute bottom-8 right-12 text-4xl font-extrabold text-purple-500/15 dark:text-purple-400/15 select-none"
            animate={{ y: [0, -12, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            =
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/90 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800/50">
            <Sparkles className="w-3.5 h-3.5" />
            100% Free • Visual • No Calculator Needed
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Division Is Easy{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              When You Can See It!
            </span>
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            Learn mathematics by sharing chocolates, cakes, pizzas, fruits, and much more.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/learn"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm sm:text-base flex items-center gap-2 shadow-xl shadow-blue-500/25 hover:scale-[1.02] transition-transform"
            >
              <BookOpen className="w-5 h-5" />
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/tricks"
              className="px-6 py-3.5 rounded-2xl glass-card border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm sm:text-base flex items-center gap-2 hover:bg-white dark:hover:bg-slate-800 transition-colors"
            >
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Explore Division Tricks
            </Link>
          </div>

          {/* Progress & Streak Cards */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="glass-card rounded-2xl p-3.5 border border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Progress</div>
              <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">
                {progressPercent}%
              </div>
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="glass-card rounded-2xl p-3.5 border border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Lessons</div>
              <div className="text-xl font-extrabold text-purple-600 dark:text-purple-400 mt-0.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {completedCount}/10
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Completed</div>
            </div>

            <div className="glass-card rounded-2xl p-3.5 border border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Streak</div>
              <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 mt-0.5 flex items-center gap-1">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                {progress.streak} {progress.streak === 1 ? 'Day' : 'Days'}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Keep it up!</div>
            </div>
          </div>
        </motion.div>

        {/* Animated Hero Illustration: 12 Chocolates ÷ 3 Children = 4 */}
        <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-2xl shadow-purple-500/10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Interactive Visual Example
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                12 ÷ 3 = 4
              </h2>
            </div>
            <button
              onClick={() => setShared((s) => !s)}
              className="px-3.5 py-2 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center gap-1.5 hover:bg-blue-200 dark:hover:bg-blue-900/60 cursor-pointer"
            >
              {shared ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {shared ? 'Gather Chocolates' : 'Share Equally'}
            </button>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
            12 chocolates are shared equally among 3 children. Each child receives{' '}
            <strong className="text-blue-600 dark:text-blue-400">4 chocolates</strong>!
          </p>

          {!shared && (
            <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-900/20 border border-amber-200/80 dark:border-amber-800/50 mb-4">
              <div className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-2">
                12 Chocolates Waiting to be Shared:
              </div>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="text-2xl"
                    role="img"
                    aria-label="chocolate"
                  >
                    🍫
                  </motion.span>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((child) => (
              <div
                key={child}
                className="rounded-2xl p-4 bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70 text-center"
              >
                <div className="text-3xl mb-1">🧒</div>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Child {child}
                </div>
                <div className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 mb-2">
                  {shared ? '4 chocolates' : '0 chocolates'}
                </div>
                <div className="flex flex-wrap justify-center gap-1 min-h-[48px]">
                  {shared &&
                    Array.from({ length: 4 }).map((_, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ scale: 0, y: -15 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ delay: (child - 1) * 0.15 + idx * 0.05, type: 'spring' }}
                        className="text-xl"
                      >
                        🍫
                      </motion.span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Math Challenge Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 sm:p-8 text-white shadow-xl shadow-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5" />
            Daily Math Challenge
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready for Today&apos;s 10-Question Challenge?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-xl">
            Test your speed and accuracy with 10 curated division questions, a countdown timer, and
            instant explanations.
          </p>
        </div>
        <Link
          to="/daily-challenge"
          className="px-6 py-3.5 rounded-2xl bg-white text-indigo-700 font-extrabold text-sm sm:text-base shadow-lg hover:bg-blue-50 transition-colors shrink-0 flex items-center gap-2"
        >
          Start Daily Challenge
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Piggy Bank Learning Technique */}
      <PiggyBankDemo />

      {/* Educational Guide & Worked Examples for SEO and Beginners */}
      <section className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Learn Division Step by Step with Visual Examples
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Division is simply <strong>equal sharing</strong>. Instead of memorizing dry formulas,
            DivisionVerse helps students, parents, and teachers visualize division using
            chocolates, cakes, pizza slices, fruits, candies, and coins.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              Division Using Chocolates &amp; Cakes
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Example 1: 12 ÷ 3 = 4</strong> — If 12 chocolates are shared equally among 3
              children, each child receives 4 chocolates.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Example 2: 24 ÷ 6 = 4</strong> — If a cake is cut into 24 slices for 6
              plates, each plate gets 4 slices.
            </p>
            <Link
              to="/playground"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline pt-1"
            >
              Try this in the Animated Division Playground →
            </Link>
          </div>

          <div className="p-5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              Division Tricks &amp; Remainders
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Example 3: 100 ÷ 5 = 20</strong> — Using the ÷5 trick, double 100 to 200 and
              divide by 10 to get 20 instantly.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Example 4: 157 ÷ 5 = 31 remainder 2</strong> — 5 × 31 = 155, leaving 2 items
              left over outside the groups.
            </p>
            <Link
              to="/tricks"
              className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline pt-1"
            >
              Explore all 10 Easy Division Tricks →
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <Link
            to="/learn"
            className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-900/20 border border-blue-200/70 dark:border-blue-800/50 hover:border-blue-400 transition-colors"
          >
            <div className="font-extrabold text-sm text-blue-900 dark:text-blue-200">
              10 Beginner-to-Advanced Lessons
            </div>
            <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
              Start from zero and master short division, long division, decimals, and fractions.
            </p>
          </Link>
          <Link
            to="/long-division"
            className="p-4 rounded-2xl bg-purple-50/80 dark:bg-purple-900/20 border border-purple-200/70 dark:border-purple-800/50 hover:border-purple-400 transition-colors"
          >
            <div className="font-extrabold text-sm text-purple-900 dark:text-purple-200">
              Long Division Step by Step
            </div>
            <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">
              Practice Divide, Multiply, Subtract, Bring Down, and Repeat with live hints.
            </p>
          </Link>
          <Link
            to="/practice"
            className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-900/20 border border-emerald-200/70 dark:border-emerald-800/50 hover:border-emerald-400 transition-colors"
          >
            <div className="font-extrabold text-sm text-emerald-900 dark:text-emerald-200">
              Free Online Division Practice
            </div>
            <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">
              Solve beginner, intermediate, and advanced problems with instant explanations.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
};
