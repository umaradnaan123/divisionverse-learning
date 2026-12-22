import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useProgress } from '../context/ProgressContext';

interface TrickItem {
  divisor: number;
  title: string;
  meaning: string;
  whenToUse: string;
  steps: string[];
  examples: string[];
  mistake: string;
  practicePrompt: string;
  practiceAnswer: string;
}

const tricks: TrickItem[] = [
  {
    divisor: 2,
    title: 'Division by 2: Find Half',
    meaning: 'Dividing any number by 2 simply means cutting it in half.',
    whenToUse: 'Works exactly on all even numbers; odd numbers end in .5.',
    steps: ['Split the number into tens and ones.', 'Take half of each part.', 'Add the halves together.'],
    examples: ['24 ÷ 2 = 12', '86 ÷ 2 = 43', '150 ÷ 2 = 75'],
    mistake: 'Forgetting to halve the tens digit properly (e.g., half of 30 is 15, not 10).',
    practicePrompt: 'What is 68 ÷ 2?',
    practiceAnswer: '34',
  },
  {
    divisor: 4,
    title: 'Division by 4: Half Twice',
    meaning: 'Divide by 2, and then divide that result by 2 again.',
    whenToUse: 'Best for numbers divisible by 4 (last two digits divisible by 4).',
    steps: ['Find half of the number.', 'Find half of that answer.'],
    examples: ['48 ÷ 4 → 24 ÷ 2 = 12', '100 ÷ 4 → 50 ÷ 2 = 25', '64 ÷ 4 → 32 ÷ 2 = 16'],
    mistake: 'Stopping after halving only once.',
    practicePrompt: 'What is 96 ÷ 4?',
    practiceAnswer: '24',
  },
  {
    divisor: 5,
    title: 'Division by 5: Double & Divide by 10',
    meaning: 'Multiply the number by 2, then move the decimal point 1 place left.',
    whenToUse: 'Works on ANY number, especially fast for numbers ending in 0 or 5.',
    steps: ['Multiply the dividend by 2.', 'Divide by 10 (drop a trailing 0 or shift decimal left).'],
    examples: ['35 ÷ 5 → 70 ÷ 10 = 7', '120 ÷ 5 → 240 ÷ 10 = 24', '14 ÷ 5 → 28 ÷ 10 = 2.8'],
    mistake: 'Forgetting to divide by 10 after doubling.',
    practicePrompt: 'What is 65 ÷ 5?',
    practiceAnswer: '13',
  },
  {
    divisor: 10,
    title: 'Division by 10: Shift Decimal 1 Left',
    meaning: 'Move the decimal point one place to the left.',
    whenToUse: 'Works on every number—no calculation needed!',
    steps: ['Locate the decimal point (at the end for whole numbers).', 'Move it 1 digit to the left.'],
    examples: ['90 ÷ 10 = 9', '45 ÷ 10 = 4.5', '1230 ÷ 10 = 123'],
    mistake: 'Moving the decimal point to the right instead of left.',
    practicePrompt: 'What is 270 ÷ 10?',
    practiceAnswer: '27',
  },
  {
    divisor: 100,
    title: 'Division by 100: Shift Decimal 2 Left',
    meaning: 'Move the decimal point two places to the left.',
    whenToUse: 'Works on every number.',
    steps: ['Locate the decimal point.', 'Jump 2 digits to the left (add a leading 0 if needed).'],
    examples: ['500 ÷ 100 = 5', '345 ÷ 100 = 3.45', '80 ÷ 100 = 0.8'],
    mistake: 'Only shifting 1 place instead of 2.',
    practicePrompt: 'What is 750 ÷ 100?',
    practiceAnswer: '7.5',
  },
  {
    divisor: 8,
    title: 'Division by 8: Half Three Times',
    meaning: 'Divide by 2 three times in a row (2 × 2 × 2 = 8).',
    whenToUse: 'Great for multiples of 8 like 64, 96, 160, 200.',
    steps: ['Halve once (÷ 2).', 'Halve again (÷ 4).', 'Halve a third time (÷ 8).'],
    examples: ['64 ÷ 8 → 32 → 16 → 8', '160 ÷ 8 → 80 → 40 → 20', '200 ÷ 8 → 100 → 50 → 25'],
    mistake: 'Halving only twice (which divides by 4, not 8).',
    practicePrompt: 'What is 120 ÷ 8?',
    practiceAnswer: '15',
  },
  {
    divisor: 25,
    title: 'Division by 25: Multiply by 4, Divide by 100',
    meaning: 'Since 25 × 4 = 100, multiplying by 4 and dividing by 100 gives the exact answer.',
    whenToUse: 'Works on any number; super clean for multiples of 25.',
    steps: ['Multiply the number by 4.', 'Move the decimal point 2 places left (÷ 100).'],
    examples: ['200 ÷ 25 → 800 ÷ 100 = 8', '75 ÷ 25 → 300 ÷ 100 = 3', '150 ÷ 25 → 600 ÷ 100 = 6'],
    mistake: 'Multiplying by 2 instead of 4.',
    practicePrompt: 'What is 300 ÷ 25?',
    practiceAnswer: '12',
  },
  {
    divisor: 50,
    title: 'Division by 50: Multiply by 2, Divide by 100',
    meaning: 'Since 50 × 2 = 100, double the number and divide by 100.',
    whenToUse: 'Works on every number.',
    steps: ['Double the dividend (× 2).', 'Move the decimal point 2 places left (÷ 100).'],
    examples: ['350 ÷ 50 → 700 ÷ 100 = 7', '150 ÷ 50 → 300 ÷ 100 = 3', '25 ÷ 50 → 50 ÷ 100 = 0.5'],
    mistake: 'Dividing by 10 instead of 100.',
    practicePrompt: 'What is 450 ÷ 50?',
    practiceAnswer: '9',
  },
  {
    divisor: 9,
    title: 'Division by 9: Multiplication & Digit Patterns',
    meaning: 'Use 9× table patterns: the tens digit of 9 × n is always n − 1, and digits sum to 9.',
    whenToUse: 'Exact when the sum of the dividend’s digits is a multiple of 9.',
    steps: ['Check if digits add to a multiple of 9.', 'For 2-digit multiples of 9, add 1 to the tens digit!'],
    examples: ['36 ÷ 9 → 3 + 1 = 4', '72 ÷ 9 → 7 + 1 = 8', '81 ÷ 9 → 8 + 1 = 9'],
    mistake: 'Applying the "tens + 1" shortcut to numbers that are not multiples of 9.',
    practicePrompt: 'What is 63 ÷ 9?',
    practiceAnswer: '7',
  },
  {
    divisor: 11,
    title: 'Division by 11: Repeating & Sum Patterns',
    meaning: '2-digit multiples of 11 have identical digits (e.g., 55 ÷ 11 = 5). For 3-digit multiples where middle = first + last, remove the middle digit!',
    whenToUse: 'Exact for multiples of 11.',
    steps: ['For 2-digit: 44 ÷ 11 = 4.', 'For 3-digit like 143: 1 + 3 = 4, so drop the 4 → 13!'],
    examples: ['77 ÷ 11 = 7', '132 ÷ 11 = 12 (1+2=3)', '253 ÷ 11 = 23 (2+3=5)'],
    mistake: 'Forgetting to check if the middle digit equals the sum of the outer digits.',
    practicePrompt: 'What is 165 ÷ 11?',
    practiceAnswer: '15',
  },
];

export const TricksPage: React.FC = () => {
  const { recordAnswer } = useProgress();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const handleCheck = (divisor: number, expected: string) => {
    const userVal = (answers[divisor] || '').trim();
    if (!userVal) return;
    setChecked((prev) => ({ ...prev, [divisor]: true }));
    recordAnswer(userVal === expected);
  };

  return (
    <div className="space-y-8">
      <PageHead
        title="Easy Division Tricks – Mental Math Shortcuts"
        description="Learn 10 easy division tricks for dividing by 2, 4, 5, 8, 9, 10, 11, 25, 50, and 100 without a calculator."
        canonicalPath="/tricks"
      />

      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Mental Math Shortcuts
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          10 Easy Division Tricks
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
          Master these shortcuts to divide numbers in your head in seconds.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {tricks.map((trick) => {
          const isChecked = checked[trick.divisor];
          const isCorrect = (answers[trick.divisor] || '').trim() === trick.practiceAnswer;

          return (
            <div
              key={trick.divisor}
              className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white font-extrabold flex items-center justify-center text-lg shadow-md">
                  ÷{trick.divisor}
                </div>
                <div>
                  <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    {trick.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{trick.whenToUse}</p>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300">{trick.meaning}</p>

              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Steps
                </div>
                <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-300 space-y-0.5">
                  {trick.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {trick.examples.map((ex, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold"
                  >
                    {ex}
                  </span>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-900/20 border border-amber-200/70 dark:border-amber-800/40 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  <strong>Common Mistake:</strong> {trick.mistake}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0">
                  {trick.practicePrompt}
                </span>
                <input
                  type="text"
                  value={answers[trick.divisor] || ''}
                  onChange={(e) => {
                    setAnswers((p) => ({ ...p, [trick.divisor]: e.target.value }));
                    setChecked((p) => ({ ...p, [trick.divisor]: false }));
                  }}
                  placeholder="?"
                  className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-center"
                />
                <button
                  onClick={() => handleCheck(trick.divisor, trick.practiceAnswer)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                >
                  Check
                </button>
                {isChecked && (
                  <span
                    className={`text-xs font-bold flex items-center gap-1 ${
                      isCorrect ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : `Ans: ${trick.practiceAnswer}`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
