import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Lightbulb, Sparkles } from 'lucide-react';
import { lessonsData } from '../data/lessonsData';
import { useProgress } from '../context/ProgressContext';
import { PageHead } from '../components/PageHead';

export const LearnPage: React.FC = () => {
  const { progress, completeLesson, recordAnswer } = useProgress();
  const [activeId, setActiveId] = useState<number>(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sharingPreset, setSharingPreset] = useState<'chocolates' | 'apples' | 'pencils'>('chocolates');

  const lesson = lessonsData.find((l) => l.id === activeId) ?? lessonsData[0];
  const isCompleted = progress.completedLessons.includes(lesson.id);

  const handleSelectLesson = (id: number) => {
    setActiveId(id);
    setSelectedOption(null);
  };

  const handleAnswer = (opt: string) => {
    if (selectedOption) return;
    setSelectedOption(opt);
    const correct = opt === lesson.practiceQuestion.answer;
    recordAnswer(correct);
    if (correct) {
      completeLesson(lesson.id);
    }
  };

  const sharingConfig = {
    chocolates: { total: 12, groups: 3, emoji: '🍫', label: '12 chocolates ÷ 3 children = 4 each' },
    apples: { total: 20, groups: 4, emoji: '🍎', label: '20 apples ÷ 4 baskets = 5 each' },
    pencils: { total: 15, groups: 5, emoji: '✏️', label: '15 pencils ÷ 5 students = 3 each' },
  }[sharingPreset];

  return (
    <div className="space-y-6">
      <PageHead
        title="Learn Division – 10 Step-by-Step Modules"
        description="Learn division from zero with 10 beginner-friendly modules covering equal sharing, multiplication links, tables, tricks, short & long division, remainders, decimals, fractions, and mental math."
        canonicalPath="/learn"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Learn Division Step by Step
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
            Start at Module 1 and work your way up. {progress.completedLessons.length}/10 lessons completed.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Module Sidebar */}
        <aside className="lg:col-span-4 space-y-2">
          {lessonsData.map((item) => {
            const done = progress.completedLessons.includes(item.id);
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectLesson(item.id)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/20'
                    : 'glass-card border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800/80'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold opacity-80">Lesson {item.id}</div>
                  <div className="font-bold text-sm truncate">{item.title.replace(`Module ${item.id}: `, '')}</div>
                </div>
                {done ? (
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${active ? 'text-white' : 'text-emerald-500'}`} />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0 opacity-60" />
                )}
              </button>
            );
          })}
        </aside>

        {/* Active Lesson Content */}
        <div className="lg:col-span-8 space-y-6">
          <motion.div
            key={lesson.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {lesson.subtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {lesson.title}
                </h2>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                </span>
              )}
            </div>

            {/* 1. Simple English Concept */}
            <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-900/20 border border-blue-200/70 dark:border-blue-800/50">
              <h3 className="font-bold text-sm text-blue-900 dark:text-blue-300 mb-1">
                1. What It Means
              </h3>
              <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                {lesson.concept}
              </p>
            </div>

            {/* 2. Real-Life Example */}
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                2. Real-Life Example
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {lesson.realLifeExample}
              </p>
            </div>

            {/* 3. Visual Representation (Interactive for Module 1, contextual for others) */}
            {lesson.visualType === 'sharing' && (
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Interactive Equal Sharing: {sharingConfig.label}
                  </span>
                  <div className="flex gap-1.5">
                    {(['chocolates', 'apples', 'pencils'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => setSharingPreset(p)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                          sharingPreset === p
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {Array.from({ length: sharingConfig.groups }).map((_, gIdx) => (
                    <div
                      key={gIdx}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center"
                    >
                      <div className="text-[11px] font-bold text-slate-500 mb-1">Group {gIdx + 1}</div>
                      <div className="flex flex-wrap justify-center gap-0.5">
                        {Array.from({ length: sharingConfig.total / sharingConfig.groups }).map((__, i) => (
                          <span key={i} className="text-base">{sharingConfig.emoji}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Step-by-Step Calculation */}
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                3. Step-by-Step Calculation
              </h3>
              <ol className="space-y-2">
                {lesson.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 5. Easy Trick */}
            <div className="p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-900/20 border border-amber-200/80 dark:border-amber-800/50 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-amber-900 dark:text-amber-300">Easy Trick</h3>
                <p className="text-sm text-amber-800 dark:text-amber-200 mt-0.5">{lesson.easyTrick}</p>
              </div>
            </div>

            {/* 6. Practice Question & 7. Answer Explanation */}
            <div className="p-5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                <Sparkles className="w-4 h-4" />
                Quick Check
              </div>
              <p className="font-bold text-slate-900 dark:text-white">{lesson.practiceQuestion.prompt}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {lesson.practiceQuestion.options.map((opt) => {
                  const isPicked = selectedOption === opt;
                  const isRight = opt === lesson.practiceQuestion.answer;
                  let btnClass =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-blue-500';
                  if (selectedOption) {
                    if (isRight) {
                      btnClass = 'bg-emerald-600 border-emerald-600 text-white';
                    } else if (isPicked) {
                      btnClass = 'bg-rose-600 border-rose-600 text-white';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(opt)}
                      className={`py-2.5 px-3 rounded-xl border font-bold text-sm transition-all cursor-pointer ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOption && (
                <div
                  className={`p-3 rounded-xl text-sm font-medium ${
                    selectedOption === lesson.practiceQuestion.answer
                      ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  <strong>
                    {selectedOption === lesson.practiceQuestion.answer ? 'Correct! ' : 'Not quite! '}
                  </strong>
                  {lesson.practiceQuestion.explanation}
                </div>
              )}
            </div>

            {!isCompleted && (
              <button
                onClick={() => completeLesson(lesson.id)}
                className="w-full py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                Mark Lesson {lesson.id} as Completed
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
