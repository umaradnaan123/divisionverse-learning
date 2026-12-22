import React, { useEffect, useState } from 'react';
import { Clock, Trophy, RefreshCw } from 'lucide-react';
import { generateDailyChallenge, type PracticeQuestion } from '../utils/divisionEngine';
import { useProgress } from '../context/ProgressContext';
import { PageHead } from '../components/PageHead';

export const DailyChallengePage: React.FC = () => {
  const { recordAnswer, recordQuizScore, markDailyChallengeDone } = useProgress();
  const [questions, setQuestions] = useState<PracticeQuestion[]>(() => generateDailyChallenge());
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [finished, setFinished] = useState(false);
  const [inputVal, setInputVal] = useState('');

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      recordQuizScore('Daily Challenge', score, questions.length);
      markDailyChallengeDone();
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, finished, score, questions.length, recordQuizScore, markDailyChallengeDone]);

  const current = questions[idx];

  const handleAnswer = (val: string) => {
    if (finished || !val.trim()) return;
    const ok = val.trim().toLowerCase() === current.answer.toLowerCase();
    recordAnswer(ok);
    const nextScore = score + (ok ? 1 : 0);
    if (ok) setScore(nextScore);

    if (idx + 1 >= questions.length) {
      setFinished(true);
      recordQuizScore('Daily Challenge', nextScore, questions.length);
      markDailyChallengeDone();
    } else {
      setIdx(idx + 1);
      setInputVal('');
    }
  };

  const restart = () => {
    setQuestions(generateDailyChallenge());
    setIdx(0);
    setScore(0);
    setTimeLeft(180);
    setFinished(false);
    setInputVal('');
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = (timeLeft % 60).toString().padStart(2, '0');

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <PageHead
        title="Daily Math Challenge – 10 Division Questions"
        description="Complete today's 10-question timed division challenge and track your accuracy."
        canonicalPath="/daily-challenge"
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-7 h-7 text-amber-500" />
            Daily Math Challenge
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
            10 questions • Beat the clock!
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 font-extrabold flex items-center gap-2">
          <Clock className="w-4 h-4" />
          {mins}:{secs}
        </div>
      </div>

      {finished ? (
        <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 text-center space-y-4">
          <div className="text-5xl">🎉</div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Challenge Complete!
          </h2>
          <div className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">
            {score} / {questions.length}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Accuracy: <strong>{Math.round((score / questions.length) * 100)}%</strong>
          </p>
          <button
            onClick={restart}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Play Again
          </button>
        </div>
      ) : (
        <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Question {idx + 1} of {questions.length}</span>
            <span>Score: {score}</span>
          </div>

          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all"
              style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {current.prompt}
          </h2>

          {current.type === 'mcq' && current.options ? (
            <div className="grid grid-cols-2 gap-3">
              {current.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="py-3.5 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-extrabold hover:border-blue-500 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex gap-3">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAnswer(inputVal);
                }}
                placeholder="Your answer..."
                className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
              <button
                onClick={() => handleAnswer(inputVal)}
                className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
