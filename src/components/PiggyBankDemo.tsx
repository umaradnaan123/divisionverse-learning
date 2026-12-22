import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Play, RotateCcw } from 'lucide-react';

export const PiggyBankDemo: React.FC = () => {
  const totalCoins = 24;
  const bankCount = 4;
  const perBank = totalCoins / bankCount;

  const [distributed, setDistributed] = useState(false);

  return (
    <section className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-xl shadow-blue-500/5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 mb-2">
            <Coins className="w-3.5 h-3.5" />
            Piggy Bank Learning Technique
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Visual Sharing Before Math: 24 ÷ 4 = 6
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-1 text-sm sm:text-base">
            Imagine you have <strong>24 gold coins</strong> and <strong>4 piggy banks</strong>. Click{' '}
            <em>Distribute Coins</em> to drop them equally one by one!
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setDistributed(true)}
            disabled={distributed}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25 hover:opacity-95 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Distribute Coins
          </button>
          <button
            onClick={() => setDistributed(false)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Coin Pool */}
      <div className="mb-6 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Coin Jar ({distributed ? 0 : totalCoins} coins remaining)
          </span>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            24 ÷ 4 = 6 coins per piggy bank
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 min-h-[36px]">
          {!distributed ? (
            Array.from({ length: totalCoins }).map((_, idx) => (
              <motion.span
                key={idx}
                layoutId={`coin-${idx}`}
                className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 border-2 border-amber-200 shadow-sm flex items-center justify-center text-[11px] font-extrabold text-amber-950"
              >
                $
              </motion.span>
            ))
          ) : (
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold py-1">
              All 24 coins have been shared equally into the 4 piggy banks!
            </p>
          )}
        </div>
      </div>

      {/* 4 Piggy Banks */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: bankCount }).map((_, bankIdx) => (
          <div
            key={bankIdx}
            className="rounded-2xl p-4 bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70 flex flex-col items-center text-center shadow-sm"
          >
            <div className="text-3xl mb-1">🐷</div>
            <div className="font-bold text-sm text-slate-800 dark:text-slate-100">
              Piggy Bank {bankIdx + 1}
            </div>
            <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-3">
              {distributed ? `${perBank} coins` : '0 coins'}
            </div>
            <div className="flex flex-wrap justify-center gap-1.5 min-h-[60px]">
              {distributed &&
                Array.from({ length: perBank }).map((__, cIdx) => {
                  const globalIdx = bankIdx * perBank + cIdx;
                  return (
                    <motion.span
                      key={globalIdx}
                      initial={{ scale: 0, y: -20 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ delay: globalIdx * 0.03, type: 'spring', stiffness: 260 }}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 border border-amber-200 shadow-sm flex items-center justify-center text-[10px] font-extrabold text-amber-950"
                    >
                      $
                    </motion.span>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
