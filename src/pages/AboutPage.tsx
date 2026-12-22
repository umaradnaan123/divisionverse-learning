import React from 'react';
import { PageHead } from '../components/PageHead';

const faqs = [
  {
    q: 'Do I need to know multiplication before starting DivisionVerse?',
    a: 'No! Module 1 starts from absolute zero using real-life equal sharing (chocolates, apples, and piggy banks) before introducing multiplication links in Module 2.',
  },
  {
    q: 'Is DivisionVerse completely free?',
    a: 'Yes! DivisionVerse is 100% free, requires no login or account, and runs completely in your browser using LocalStorage to save your progress.',
  },
  {
    q: 'How can I learn division without a calculator?',
    a: 'Start with our 10 Learning Modules, practice the 10 Easy Division Tricks (like dividing by 2, 5, 10, 25, and 50), and test yourself in the Practice Centre.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <PageHead
        title="About DivisionVerse & FAQ"
        description="Learn how DivisionVerse teaches division from beginner to advanced level using visual animations and mental math tricks."
        canonicalPath="/about"
      />

      <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          About DivisionVerse
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          DivisionVerse is an interactive educational platform designed to help students master
          division from absolute zero—without relying on calculators. Through visual sharing,
          step-by-step long division, and mental math tricks, anyone can build confidence in math.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        {faqs.map((f, i) => (
          <div
            key={i}
            className="glass-card rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-1.5"
          >
            <h3 className="font-bold text-slate-900 dark:text-white">{f.q}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
