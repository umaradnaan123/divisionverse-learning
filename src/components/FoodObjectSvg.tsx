import React from 'react';

export type FoodThemeId =
  | 'chocolate'
  | 'cake'
  | 'pizza'
  | 'fruit'
  | 'candy'
  | 'cupcake'
  | 'biscuit'
  | 'icecream'
  | 'coin';

export interface FoodTheme {
  id: FoodThemeId;
  label: string;
  itemSingular: string;
  itemPlural: string;
  groupSingular: string;
  groupPlural: string;
  accent: string;
}

export const FOOD_THEMES: FoodTheme[] = [
  { id: 'chocolate', label: 'Chocolate', itemSingular: 'chocolate', itemPlural: 'chocolates', groupSingular: 'Bowl', groupPlural: 'bowls', accent: 'from-amber-700 to-amber-900' },
  { id: 'cake', label: 'Cake', itemSingular: 'cake slice', itemPlural: 'cake slices', groupSingular: 'Plate', groupPlural: 'plates', accent: 'from-pink-500 to-rose-600' },
  { id: 'pizza', label: 'Pizza', itemSingular: 'pizza slice', itemPlural: 'pizza slices', groupSingular: 'Friend', groupPlural: 'friends', accent: 'from-orange-500 to-red-500' },
  { id: 'fruit', label: 'Fruit', itemSingular: 'apple', itemPlural: 'apples', groupSingular: 'Basket', groupPlural: 'baskets', accent: 'from-emerald-500 to-green-600' },
  { id: 'candy', label: 'Candy', itemSingular: 'candy', itemPlural: 'candies', groupSingular: 'Child', groupPlural: 'children', accent: 'from-purple-500 to-fuchsia-600' },
  { id: 'cupcake', label: 'Cupcake', itemSingular: 'cupcake', itemPlural: 'cupcakes', groupSingular: 'Plate', groupPlural: 'plates', accent: 'from-sky-500 to-indigo-600' },
  { id: 'biscuit', label: 'Biscuit', itemSingular: 'biscuit', itemPlural: 'biscuits', groupSingular: 'Box', groupPlural: 'boxes', accent: 'from-yellow-500 to-amber-600' },
  { id: 'icecream', label: 'Ice Cream', itemSingular: 'scoop', itemPlural: 'scoops', groupSingular: 'Cup', groupPlural: 'cups', accent: 'from-cyan-500 to-blue-600' },
  { id: 'coin', label: 'Coin', itemSingular: 'coin', itemPlural: 'coins', groupSingular: 'Piggy Bank', groupPlural: 'piggy banks', accent: 'from-amber-400 to-yellow-600' },
];

export const FoodObjectSvg: React.FC<{ theme: FoodThemeId; size?: number }> = ({
  theme,
  size = 32,
}) => {
  switch (theme) {
    case 'chocolate':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <rect x="4" y="8" width="32" height="24" rx="5" fill="#6b3e26" stroke="#4a2816" strokeWidth="2" />
          <rect x="8" y="12" width="10" height="7" rx="2" fill="#8b5438" />
          <rect x="22" y="12" width="10" height="7" rx="2" fill="#8b5438" />
          <rect x="8" y="21" width="10" height="7" rx="2" fill="#8b5438" />
          <rect x="22" y="21" width="10" height="7" rx="2" fill="#8b5438" />
        </svg>
      );
    case 'pizza':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <path d="M20 4 L35 32 Q20 37 5 32 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <path d="M5 32 Q20 37 35 32 L33 28 Q20 32 7 28 Z" fill="#d97706" />
          <circle cx="20" cy="17" r="3" fill="#ef4444" />
          <circle cx="15" cy="25" r="2.5" fill="#ef4444" />
          <circle cx="25" cy="24" r="2.5" fill="#ef4444" />
        </svg>
      );
    case 'cake':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <path d="M6 20 L34 14 L34 30 L6 30 Z" fill="#f472b6" stroke="#db2777" strokeWidth="2" />
          <path d="M6 20 L34 14 L24 8 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
          <circle cx="21" cy="10" r="3" fill="#ef4444" />
        </svg>
      );
    case 'fruit':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <circle cx="20" cy="22" r="13" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
          <path d="M20 9 Q23 4 28 6 Q25 11 20 9" fill="#22c55e" />
          <ellipse cx="15" cy="17" rx="3" ry="5" fill="#fca5a5" opacity="0.5" />
        </svg>
      );
    case 'candy':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <polygon points="4,14 12,20 4,26" fill="#c084fc" />
          <polygon points="36,14 28,20 36,26" fill="#c084fc" />
          <circle cx="20" cy="20" r="9" fill="#a855f7" stroke="#7e22ce" strokeWidth="2" />
          <path d="M15 16 Q20 13 25 16" stroke="#f3e8ff" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'cupcake':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <polygon points="10,22 30,22 27,35 13,35" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <path d="M8 22 Q8 11 20 11 Q32 11 32 22 Z" fill="#60a5fa" stroke="#2563eb" strokeWidth="2" />
          <circle cx="20" cy="9" r="3" fill="#ef4444" />
        </svg>
      );
    case 'biscuit':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <circle cx="20" cy="20" r="13" fill="#eab308" stroke="#a16207" strokeWidth="2" />
          <circle cx="15" cy="16" r="2" fill="#713f12" />
          <circle cx="24" cy="17" r="2" fill="#713f12" />
          <circle cx="19" cy="25" r="2" fill="#713f12" />
        </svg>
      );
    case 'icecream':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <polygon points="12,20 28,20 20,37" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
          <circle cx="20" cy="15" r="9" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
        </svg>
      );
    case 'coin':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" className="drop-shadow-md">
          <circle cx="20" cy="20" r="13" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" />
          <text x="20" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#854d0e">
            $
          </text>
        </svg>
      );
  }
};
