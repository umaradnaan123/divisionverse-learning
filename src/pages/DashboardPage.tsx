import React from 'react';
import { Award, CheckCircle2, Flame, RotateCcw, Target } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { PageHead } from '../components/PageHead';

export const DashboardPage: React.FC = () => {
  const { progress, badges, accuracy, resetProgress } = useProgress();

  return (
    <div className="space-y-8">
      <PageHead
        title="Learning Progress Dashboard"
        description="Track your completed division lessons, quiz scores, accuracy percentage, learning streak, and unlocked achievement badges."
        canonicalPath="/dashboard"
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Your Learning Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
            All progress is saved automatically in your browser.
          </p>
        </div>

        <button
          onClick={resetProgress}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 hover:bg-rose-100 hover:text-rose-700 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Progress
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-500">Lessons Completed</div>
          <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-1 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6" />
            {progress.completedLessons.length}/10
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-500">Questions Answered</div>
          <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400 mt-1 flex items-center gap-2">
            <Target className="w-6 h-6" />
            {progress.totalQuestionsAnswered}
          </div>
          <div className="text-xs text-slate-500 mt-1">{progress.correctAnswers} correct</div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-500">Accuracy</div>
          <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {accuracy}%
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-500">Learning Streak</div>
          <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 mt-1 flex items-center gap-2">
            <Flame className="w-6 h-6 fill-amber-500 text-amber-500" />
            {progress.streak}d
          </div>
        </div>
      </div>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-600" />
          Achievement Badges
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-2xl p-4 border text-center transition-all ${
                b.unlocked
                  ? 'glass-card border-amber-300 dark:border-amber-700/60 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-55'
              }`}
            >
              <div className="text-3xl mb-2">{b.icon}</div>
              <div className="font-extrabold text-sm text-slate-900 dark:text-white">{b.name}</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{b.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
