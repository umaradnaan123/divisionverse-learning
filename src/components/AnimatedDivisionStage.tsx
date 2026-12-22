import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { FOOD_THEMES, FoodObjectSvg, type FoodThemeId } from './FoodObjectSvg';

interface AnimatedDivisionStageProps {
  dividend: number;
  divisor: number;
  themeId: FoodThemeId;
}

export const AnimatedDivisionStage: React.FC<AnimatedDivisionStageProps> = ({
  dividend,
  divisor,
  themeId,
}) => {
  const theme = FOOD_THEMES.find((t) => t.id === themeId) ?? FOOD_THEMES[0];
  const [scene, setScene] = useState<number>(1); // 1..5
  const [playing, setPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);

  const safeDividend = Math.max(0, Math.trunc(dividend));
  const safeDivisor = Math.max(1, Math.trunc(divisor));
  const quotient = Math.floor(safeDividend / safeDivisor);
  const remainder = safeDividend % safeDivisor;

  const isLarge = safeDividend > 48 || safeDivisor > 8;
  const displayGroups = Math.min(safeDivisor, 8);

  useEffect(() => {
    setScene(1);
    setPlaying(true);
  }, [dividend, divisor, themeId]);

  useEffect(() => {
    if (!playing || scene >= 5) return;
    const delay = Math.round(1800 / speed);
    const timer = setTimeout(() => {
      setScene((s) => Math.min(5, s + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [playing, scene, speed]);

  const sceneTitles = [
    `Scene 1: We have ${safeDividend} ${theme.itemPlural}.`,
    `Scene 2: We want to share them equally among ${safeDivisor} ${theme.groupPlural}.`,
    `Scene 3: Moving ${safeDividend} ${theme.itemPlural} one by one into ${safeDivisor} ${theme.groupPlural} (${quotient} ${theme.itemPlural} each).`,
    `Scene 4: Each ${theme.groupSingular.toLowerCase()} receives ${quotient} ${theme.itemPlural}${
      remainder > 0 ? `, with ${remainder} left over!` : '!'
    }`,
    `Scene 5: ${safeDividend} ÷ ${safeDivisor} = ${quotient}${
      remainder > 0 ? ` remainder ${remainder}` : ''
    }`,
  ];

  return (
    <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 shadow-xl shadow-blue-500/5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            5-Scene Visual Story • Scene {scene}/5
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {sceneTitles[scene - 1]}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              setPlaying(false);
              setScene((s) => Math.max(1, s - 1));
            }}
            aria-label="Previous Step"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause' : 'Play'}
            className="px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setScene((s) => Math.min(5, s + 1));
            }}
            aria-label="Next Step"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setScene(1);
              setPlaying(true);
            }}
            aria-label="Restart"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <select
            aria-label="Animation Speed"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
          </select>
        </div>
      </div>

      {/* Scene 1 & 2: Source Pool */}
      {(scene === 1 || scene === 2) && (
        <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          {isLarge ? (
            <div className="flex items-center gap-3">
              <FoodObjectSvg theme={themeId} size={40} />
              <span className="font-extrabold text-lg text-slate-800 dark:text-slate-100">
                {safeDividend} {theme.itemPlural} ready to share
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: safeDividend }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.015 }}
                >
                  <FoodObjectSvg theme={themeId} size={28} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Scene 2..5: Groups */}
      {scene >= 2 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Array.from({ length: displayGroups }).map((_, gIdx) => (
            <motion.div
              key={gIdx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: gIdx * 0.06, type: 'spring', stiffness: 240 }}
              className="p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-center space-y-2"
            >
              <div className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                {theme.groupSingular} {gIdx + 1}
              </div>
              <div className="min-h-[44px] flex flex-wrap justify-center items-center gap-1">
                {scene >= 3 &&
                  (isLarge ? (
                    <div className="flex items-center gap-1.5">
                      <FoodObjectSvg theme={themeId} size={26} />
                      <span className="font-extrabold text-blue-600 dark:text-blue-400">
                        × {quotient}
                      </span>
                    </div>
                  ) : (
                    Array.from({ length: quotient }).map((__, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, y: -12 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ delay: (gIdx * quotient + i) * 0.02 }}
                      >
                        <FoodObjectSvg theme={themeId} size={24} />
                      </motion.div>
                    ))
                  ))}
              </div>
              {scene >= 4 && (
                <div className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
                  {quotient} {theme.itemPlural}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {safeDivisor > 8 && scene >= 2 && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Showing 8 of {safeDivisor} {theme.groupPlural} (each receives {quotient} {theme.itemPlural}).
        </p>
      )}

      {/* Remainder Left Outside */}
      {scene >= 4 && remainder > 0 && (
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 flex items-center gap-3">
          <FoodObjectSvg theme={themeId} size={28} />
          <span className="text-sm font-bold text-amber-800 dark:text-amber-200">
            Remainder left outside: {remainder} {theme.itemPlural}
          </span>
        </div>
      )}

      {/* Scene 5: Final Equation */}
      <AnimatePresence>
        {scene === 5 && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center space-y-1 shadow-lg shadow-blue-500/20"
          >
            <div className="text-2xl sm:text-3xl font-extrabold">
              {safeDividend} ÷ {safeDivisor} = {quotient}
              {remainder > 0 ? ` remainder ${remainder}` : ''}
            </div>
            <p className="text-xs sm:text-sm text-blue-100">
              Every {theme.groupSingular.toLowerCase()} receives {quotient} {theme.itemPlural}
              {remainder > 0 ? `, and ${remainder} ${theme.itemPlural} are left over.` : '.'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
