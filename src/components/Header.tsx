import React from 'react';
import {
  Feather,
  BookOpen,
  Sparkles,
  Shuffle,
  Bookmark,
  Volume2,
  Search,
  X,
  Crown,
  Swords,
  Theater,
  ScrollText
} from 'lucide-react';
import { CategoryType } from '../types';

interface HeaderProps {
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenGenerateModal: () => void;
  onRandomQuote: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenAudioSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenGenerateModal,
  onRandomQuote,
  favoritesCount,
  onOpenFavorites,
  onOpenAudioSettings,
}) => {
  const categories: { type: CategoryType; label: string; icon: React.ReactNode }[] = [
    { type: 'All', label: 'All Works', icon: <BookOpen className="w-4 h-4" /> },
    { type: 'Tragedy', label: 'Tragedies', icon: <Swords className="w-4 h-4 text-red-700" /> },
    { type: 'Comedy', label: 'Comedies', icon: <Theater className="w-4 h-4 text-emerald-700" /> },
    { type: 'History', label: 'Histories', icon: <Crown className="w-4 h-4 text-amber-700" /> },
    { type: 'Sonnet', label: 'Sonnets', icon: <ScrollText className="w-4 h-4 text-purple-700" /> },
  ];

  return (
    <header className="sticky top-0 z-30 bg-amber-950/95 backdrop-blur-md text-amber-50 border-b border-amber-800/60 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Top Bar: Title & Primary Actions */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-2">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-900/80 rounded-xl border border-amber-600/50 shadow-inner text-amber-300">
              <Feather className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-amber-100 tracking-wide flex items-center gap-2">
                The Shakespearean Library
                <span className="text-xs font-sans px-2 py-0.5 rounded-full bg-amber-900/80 border border-amber-600/40 text-amber-300 font-normal">
                  Authentic Folio
                </span>
              </h1>
              <p className="text-xs text-amber-200/80 font-serif italic">
                Quotes • "No Fear" Modern English • Dramatic Audio • Literary Context
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3 w-full md:w-auto justify-end">
            {/* Primary CTA: Random Quote (100% Offline Instant) */}
            <button
              onClick={onRandomQuote}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-amber-50 font-serif font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transition-all transform hover:-translate-y-0.5 border border-amber-500/50"
              title="Discover a random quote instantly from the offline Folio vault"
            >
              <Shuffle className="w-4 h-4 text-amber-200 animate-spin-once" />
              <span>Random Quote</span>
            </button>

            {/* Secondary: Ask / Custom Topic Search */}
            <button
              onClick={onOpenGenerateModal}
              className="px-3 py-2 rounded-xl bg-amber-900/80 hover:bg-amber-800 border border-amber-700/60 text-amber-200 font-serif text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
              title="Search by topic or ask Gemini"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Ask Topic</span>
            </button>

            <button
              onClick={onOpenFavorites}
              className="px-3 py-2 rounded-xl bg-amber-900/80 hover:bg-amber-800 border border-amber-700/60 text-amber-200 font-serif text-xs sm:text-sm flex items-center gap-1.5 transition-colors relative"
              title="View Bookmarked Quotes"
            >
              <Bookmark className="w-4 h-4 text-amber-400 fill-amber-400/30" />
              <span className="hidden sm:inline">Saved</span>
              {favoritesCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-amber-600 text-amber-950 font-bold text-[10px] rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenAudioSettings}
              className="p-2 rounded-xl bg-amber-900/80 hover:bg-amber-800 border border-amber-700/60 text-amber-300 transition-colors"
              title="Audio Speech Settings"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Search & Category Filter Tabs */}
        <div className="pt-2 pb-1 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-amber-900/60">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.type}
                onClick={() => onSelectCategory(cat.type)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-serif font-medium flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeCategory === cat.type
                    ? 'bg-amber-100 text-amber-950 shadow-md font-semibold'
                    : 'text-amber-200/80 hover:text-amber-100 hover:bg-amber-900/50'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-amber-400/80" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search play, character, quote..."
              className="w-full pl-9 pr-8 py-1.5 bg-amber-900/60 border border-amber-700/70 rounded-lg text-xs sm:text-sm text-amber-100 placeholder-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/80 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-amber-400/70 hover:text-amber-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
