import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RefreshCw, Target, XCircle } from 'lucide-react';
import { generatePracticeQuestion, type PracticeQuestion } from '../utils/divisionEngine';
import { useProgress } from '../context/ProgressContext';
import { PageHead } from '../components/PageHead';

export const PracticePage: React.FC = () => {
  const { recordAnswer } = useProgress();
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [question, setQuestion] = useState<PracticeQuestion>(() => generatePracticeQuestion('beginner'));
  const [userInput, setUserInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [incorrectQueue, setIncorrectQueue] = useState<PracticeQuestion[]>([]);
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 });

  const loadNew = (lvl: 'beginner' | 'intermediate' | 'advanced' = level) => {
    setQuestion(generatePracticeQuestion(lvl));
    setUserInput('');
    setSubmitted(false);
    setShowHint(false);
  };

  const handleLevelChange = (lvl: 'beginner' | 'intermediate' | 'advanced') => {
    setLevel(lvl);
    loadNew(lvl);
  };

  const submitAnswer = (val: string) => {
    if (submitted || !val.trim()) return;
    const ok = val.trim().toLowerCase() === question.answer.toLowerCase();
    setUserInput(val);
    setSubmitted(true);
    setIsCorrect(ok);
    recordAnswer(ok);
    setSessionScore((s) => ({
      correct: s.correct + (ok ? 1 : 0),
      total: s.total + 1,
    }));
    if (!ok) {
      setIncorrectQueue((q) => [...q, question]);
    }
  };

  const retryIncorrect = () => {
    if (incorrectQueue.length === 0) return;
    const [next, ...rest] = incorrectQueue;
    setIncorrectQueue(rest);
    setQuestion(next);
    setUserInput('');
    setSubmitted(false);
    setShowHint(false);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <PageHead
        title="Practice Centre – Beginner to Advanced Division"
        description="Practice division with dynamically generated beginner, intermediate, and advanced questions, instant feedback, hints, and retry mode."
        canonicalPath="/practice"
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-7 h-7 text-blue-600" />
            Practice Centre
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
            Session Score: <strong>{sessionScore.correct}/{sessionScore.total}</strong>
          </p>
        </div>

        <div className="flex gap-2">
          {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => handleLevelChange(lvl)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold capitalize cursor-pointer ${
                level === lvl
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'glass-card border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold capitalize">
            {question.level} Level
          </span>
          <button
            onClick={() => setShowHint((h) => !h)}
            className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {question.prompt}
        </h2>

        {showHint && (
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-sm text-amber-800 dark:text-amber-200">
            <strong>Hint:</strong> {question.hint}
          </div>
        )}

        {question.type === 'mcq' && question.options ? (
          <div className="grid grid-cols-2 gap-3">
            {question.options.map((opt) => (
              <button
                key={opt}
                onClick={() => submitAnswer(opt)}
                disabled={submitted}
                className={`py-3.5 px-4 rounded-2xl border font-extrabold text-base transition-all cursor-pointer ${
                  submitted
                    ? opt === question.answer
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : opt === userInput
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-500'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitAnswer(userInput);
              }}
              disabled={submitted}
              placeholder="Type your answer..."
              className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-lg"
            />
            <button
              onClick={() => submitAnswer(userInput)}
              disabled={submitted}
              className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
              Submit
            </button>
          </div>
        )}

        {submitted && (
          <div
            className={`p-4 rounded-2xl text-sm space-y-1 ${
              isCorrect
                ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-100 dark:bg-rose-900/40 text-rose-900 dark:text-rose-200'
            }`}
          >
            <div className="font-extrabold flex items-center gap-1.5">
              {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {isCorrect ? 'Awesome! Correct Answer!' : `Incorrect. The answer is ${question.answer}.`}
            </div>
            <p>{question.explanation}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {incorrectQueue.length > 0 && (
            <button
              onClick={retryIncorrect}
              className="px-4 py-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs font-bold cursor-pointer"
            >
              Retry Incorrect ({incorrectQueue.length})
            </button>
          )}
          <button
            onClick={() => loadNew()}
            className="ml-auto px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Next Question
          </button>
        </div>
      </div>
    </div>
  );
};
