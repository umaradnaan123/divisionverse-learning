import React, { createContext, useContext, useEffect, useState } from 'react';

export interface QuizRecord {
  date: string;
  mode: string;
  score: number;
  total: number;
}

export interface ProgressState {
  completedLessons: number[];
  totalQuestionsAnswered: number;
  correctAnswers: number;
  quizScores: QuizRecord[];
  streak: number;
  lastActiveDate: string;
  dailyChallengeCompletedDate: string | null;
  darkMode: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  icon: string;
}

interface ProgressContextValue {
  progress: ProgressState;
  completeLesson: (lessonId: number) => void;
  recordAnswer: (isCorrect: boolean) => void;
  recordQuizScore: (mode: string, score: number, total: number) => void;
  markDailyChallengeDone: () => void;
  toggleDarkMode: () => void;
  resetProgress: () => void;
  badges: Badge[];
  accuracy: number;
}

const STORAGE_KEY = 'divisionverse_progress_v1';

const getToday = () => new Date().toISOString().split('T')[0];

const defaultState: ProgressState = {
  completedLessons: [],
  totalQuestionsAnswered: 0,
  correctAnswers: 0,
  quizScores: [],
  streak: 1,
  lastActiveDate: getToday(),
  dailyChallengeCompletedDate: null,
  darkMode: false,
};

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProgressState;
        const today = getToday();
        if (parsed.lastActiveDate !== today) {
          const last = new Date(parsed.lastActiveDate);
          const now = new Date(today);
          const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
          return {
            ...defaultState,
            ...parsed,
            streak: diffDays === 1 ? parsed.streak + 1 : 1,
            lastActiveDate: today,
          };
        }
        return { ...defaultState, ...parsed };
      }
    } catch {
      // ignore storage errors
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
    if (progress.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [progress]);

  const completeLesson = (lessonId: number) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId].sort((a, b) => a - b),
      };
    });
  };

  const recordAnswer = (isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
    }));
  };

  const recordQuizScore = (mode: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: [
        { date: new Date().toLocaleDateString(), mode, score, total },
        ...prev.quizScores,
      ].slice(0, 20),
    }));
  };

  const markDailyChallengeDone = () => {
    setProgress((prev) => ({
      ...prev,
      dailyChallengeCompletedDate: getToday(),
    }));
  };

  const toggleDarkMode = () => {
    setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const resetProgress = () => {
    setProgress({ ...defaultState, darkMode: progress.darkMode });
  };

  const accuracy =
    progress.totalQuestionsAnswered > 0
      ? Math.round((progress.correctAnswers / progress.totalQuestionsAnswered) * 100)
      : 0;

  const badges: Badge[] = [
    {
      id: 'beginner',
      name: 'Division Beginner',
      description: 'Complete Lesson 1 or answer 5 practice questions.',
      unlocked: progress.completedLessons.includes(1) || progress.totalQuestionsAnswered >= 5,
      icon: '🌱',
    },
    {
      id: 'multiplication',
      name: 'Multiplication Master',
      description: 'Complete Lesson 2 (Multiplication Link) or Lesson 3 (Tables).',
      unlocked: progress.completedLessons.includes(2) || progress.completedLessons.includes(3),
      icon: '✖️',
    },
    {
      id: 'mental',
      name: 'Mental Math Explorer',
      description: 'Complete Lesson 4 (Easy Tricks) or Lesson 10 (Mental Division).',
      unlocked: progress.completedLessons.includes(4) || progress.completedLessons.includes(10),
      icon: '⚡',
    },
    {
      id: 'long',
      name: 'Long Division Expert',
      description: 'Complete Lesson 5 (Short Division) or Lesson 6 (Long Division).',
      unlocked: progress.completedLessons.includes(5) || progress.completedLessons.includes(6),
      icon: '🧮',
    },
    {
      id: 'champion',
      name: 'Division Champion',
      description: 'Complete at least 8 lessons or answer 20+ questions with 80%+ accuracy.',
      unlocked:
        progress.completedLessons.length >= 8 ||
        (progress.correctAnswers >= 20 && accuracy >= 80),
      icon: '🏆',
    },
  ];

  return (
    <ProgressContext.Provider
      value={{
        progress,
        completeLesson,
        recordAnswer,
        recordQuizScore,
        markDailyChallengeDone,
        toggleDarkMode,
        resetProgress,
        badges,
        accuracy,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
};
