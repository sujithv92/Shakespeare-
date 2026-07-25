/**
 * @license
 * Shakespeare Quotes & Literary Companion Application
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  CategoryType,
  SubjectType,
  ShakespeareQuote,
  AudioSettings
} from './types';
import { INITIAL_QUOTES } from './data/shakespeareQuotes';
import { Header } from './components/Header';
import { SubjectBar } from './components/SubjectBar';
import { QuoteCard } from './components/QuoteCard';
import { ScholarModal } from './components/ScholarModal';
import { GenerateModal } from './components/GenerateModal';
import { ShareModal } from './components/ShareModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import {
  Feather,
  Sparkles,
  Shuffle,
  BookOpen,
  Search,
  Bookmark,
  Crown,
  Swords,
  Theater,
  ScrollText,
  HelpCircle,
  X
} from 'lucide-react';

export default function App() {
  // Quotes list (initial + dynamically generated ones)
  const [quotes, setQuotes] = useState<ShakespeareQuote[]>(() => {
    const savedCustom = localStorage.getItem('shakespeare_custom_quotes');
    if (savedCustom) {
      try {
        const parsed = JSON.parse(savedCustom);
        return [...parsed, ...INITIAL_QUOTES];
      } catch (e) {
        return INITIAL_QUOTES;
      }
    }
    return INITIAL_QUOTES;
  });

  // Filter States
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [activeSubject, setActiveSubject] = useState<SubjectType>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Favorites
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('shakespeare_favorites');
    return saved ? JSON.parse(saved) : ['hamlet-to-be', 'romeo-juliet-rose', 'macbeth-tomorrow'];
  });

  useEffect(() => {
    localStorage.setItem('shakespeare_favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // Audio Settings
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => {
    const saved = localStorage.getItem('shakespeare_audio_settings');
    return saved
      ? JSON.parse(saved)
      : {
          mode: 'gemini',
          voicePreset: 'Kore',
          rate: 1.0,
          pitch: 1.0,
        };
  });

  useEffect(() => {
    localStorage.setItem('shakespeare_audio_settings', JSON.stringify(audioSettings));
  }, [audioSettings]);

  // Modals
  const [scholarModalOpen, setScholarModalOpen] = useState(false);
  const [scholarQuote, setScholarQuote] = useState<ShakespeareQuote | null>(null);

  const [generateModalOpen, setGenerateModalOpen] = useState(false);

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareQuote, setShareQuote] = useState<ShakespeareQuote | null>(null);

  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);
  const [audioSettingsOpen, setAudioSettingsOpen] = useState(false);

  // Toggle Favorite
  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Add newly generated quote
  const handleQuoteGenerated = (newQuote: ShakespeareQuote) => {
    newQuote.isCustomAi = true;
    setQuotes((prev) => [newQuote, ...prev]);

    // Save custom quotes to localStorage
    const savedCustom = localStorage.getItem('shakespeare_custom_quotes');
    const existing = savedCustom ? JSON.parse(savedCustom) : [];
    localStorage.setItem(
      'shakespeare_custom_quotes',
      JSON.stringify([newQuote, ...existing])
    );
  };

  // Random quote notification state & single selected quote ID
  const [randomQuoteAlert, setRandomQuoteAlert] = useState<string | null>(null);
  const [singleRandomQuoteId, setSingleRandomQuoteId] = useState<string | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Pick random quote
  const handleRandomQuote = () => {
    if (quotes.length === 0) return;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQ = quotes[randomIndex];
    setSingleRandomQuoteId(randomQ.id);
    setFeaturedIndex(randomIndex);
    setActiveCategory('All');
    setActiveSubject('All');
    setSearchQuery('');

    setRandomQuoteAlert(`🎲 Random Selection in Context: "${randomQ.play}" (${randomQ.speaker})`);
    setTimeout(() => setRandomQuoteAlert(null), 4000);

    const feed = document.getElementById('quotes-feed-section');
    if (feed) {
      feed.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Calculate subject counts
  const subjectsCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    quotes.forEach((q) => {
      q.subjects.forEach((subj) => {
        map[subj] = (map[subj] || 0) + 1;
      });
    });
    return map;
  }, [quotes]);

  // Filtered Quotes
  const filteredQuotes = useMemo(() => {
    // Single Random Quote Mode
    if (
      singleRandomQuoteId &&
      activeCategory === 'All' &&
      activeSubject === 'All' &&
      !searchQuery.trim()
    ) {
      const match = quotes.find((q) => q.id === singleRandomQuoteId);
      if (match) return [match];
    }

    return quotes.filter((q) => {
      // Category Filter
      if (activeCategory !== 'All' && q.category !== activeCategory) {
        return false;
      }

      // Subject Filter
      if (activeSubject !== 'All' && !q.subjects.includes(activeSubject)) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesPlay = q.play.toLowerCase().includes(query);
        const matchesSpeaker = q.speaker.toLowerCase().includes(query);
        const matchesQuote = q.quote.toLowerCase().includes(query);
        const matchesTranslation = q.modernTranslation.toLowerCase().includes(query);
        const matchesSubjects = q.subjects.some((s) => s.toLowerCase().includes(query));

        if (!matchesPlay && !matchesSpeaker && !matchesQuote && !matchesTranslation && !matchesSubjects) {
          return false;
        }
      }

      return true;
    });
  }, [quotes, singleRandomQuoteId, activeCategory, activeSubject, searchQuery]);

  // Favorites list
  const favoriteQuotes = useMemo(() => {
    return quotes.filter((q) => favoriteIds.includes(q.id));
  }, [quotes, favoriteIds]);

  // Featured Quote of the Day / Selected Random Quote
  const featuredQuote = quotes[featuredIndex % quotes.length] || INITIAL_QUOTES[0];

  return (
    <div className="min-h-screen bg-amber-50/50 text-amber-950 font-serif flex flex-col selection:bg-amber-800 selection:text-amber-100">
      {/* Navigation Header */}
      <Header
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setActiveSubject('All');
          setSingleRandomQuoteId(null);
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setSingleRandomQuoteId(null);
        }}
        onOpenGenerateModal={() => setGenerateModalOpen(true)}
        onRandomQuote={handleRandomQuote}
        favoritesCount={favoriteIds.length}
        onOpenFavorites={() => setFavoritesDrawerOpen(true)}
        onOpenAudioSettings={() => setAudioSettingsOpen(true)}
      />

      {/* Subject Theme Bar */}
      <SubjectBar
        activeSubject={activeSubject}
        onSelectSubject={(subj) => {
          setActiveSubject(subj);
          setSingleRandomQuoteId(null);
        }}
        subjectsCountMap={subjectsCountMap}
      />

      {/* Random Quote Alert Toast */}
      {randomQuoteAlert && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-950 text-amber-100 border border-amber-600 px-5 py-3 rounded-2xl shadow-2xl text-xs sm:text-sm font-serif flex items-center gap-3 animate-fadeIn">
          <Shuffle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{randomQuoteAlert}</span>
          <button
            onClick={() => setRandomQuoteAlert(null)}
            className="ml-2 text-amber-400 hover:text-amber-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Body Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner Hero / Quote of the Day (Only show when no specific search active) */}
        {!searchQuery && activeCategory === 'All' && activeSubject === 'All' && (
          <div className="bg-gradient-to-r from-amber-950 via-red-950 to-amber-950 text-amber-100 rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-800/80 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-8 -translate-y-8">
              <Feather className="w-96 h-96 text-amber-200" />
            </div>

            <div className="relative z-10 max-w-3xl space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-800/80 border border-amber-600/60 text-amber-300 text-xs font-sans font-bold tracking-wider uppercase">
                    Featured Folio Passage
                  </span>
                  <span className="text-xs text-amber-300/80 font-serif italic">
                    {featuredQuote.play} ({featuredQuote.location})
                  </span>
                </div>

                <button
                  onClick={handleRandomQuote}
                  className="px-3 py-1 rounded-full bg-amber-800/90 hover:bg-amber-700 text-amber-200 text-xs font-serif font-semibold border border-amber-600/60 flex items-center gap-1.5 transition-colors"
                >
                  <Shuffle className="w-3.5 h-3.5 text-amber-300" />
                  <span>Surprise Me / Next Quote</span>
                </button>
              </div>

              <blockquote className="text-xl sm:text-2xl font-serif italic leading-relaxed text-amber-50">
                "{featuredQuote.quote.split('\n').slice(0, 4).join('\n')}..."
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-amber-800/60 text-xs font-serif">
                <p className="text-amber-200">
                  Spoken by <strong className="text-amber-100">{featuredQuote.speaker}</strong>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRandomQuote}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-200 font-semibold flex items-center gap-1.5 border border-amber-700/80"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Random Quote</span>
                  </button>

                  <button
                    onClick={() => {
                      setScholarQuote(featuredQuote);
                      setScholarModalOpen(true);
                    }}
                    className="px-4 py-1.5 rounded-xl bg-amber-800 hover:bg-amber-700 text-amber-100 font-semibold flex items-center gap-2 transition-colors border border-amber-600/50"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Analyze Quote</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section Header */}
        <div id="quotes-feed-section" className="flex items-center justify-between border-b border-amber-200 pb-3">
          <div>
            <h2 className="text-xl font-serif font-bold text-amber-950 flex items-center gap-2">
              <span>
                {singleRandomQuoteId
                  ? 'Random Quote Selection in Context'
                  : activeCategory !== 'All'
                  ? `${activeCategory} Works`
                  : 'Shakespearean Quotes'}
              </span>
              {!singleRandomQuoteId && activeSubject !== 'All' && (
                <span className="text-sm font-normal text-amber-800">
                  ({activeSubject})
                </span>
              )}
            </h2>
            <p className="text-xs text-amber-800/80 font-serif italic">
              {singleRandomQuoteId
                ? 'Displaying 1 selected quote in full literary context • 100% Offline Folio Vault'
                : `Showing ${filteredQuotes.length} authentic quote${filteredQuotes.length === 1 ? '' : 's'} • 100% Offline Folio Vault`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRandomQuote}
              className="px-3 py-1.5 rounded-xl bg-amber-900 text-amber-100 hover:bg-amber-800 text-xs font-serif font-bold flex items-center gap-1.5 shadow-xs border border-amber-800"
            >
              <Shuffle className="w-3.5 h-3.5 text-amber-300" />
              <span>{singleRandomQuoteId ? 'Next Random Quote' : 'Random Quote'}</span>
            </button>

            {singleRandomQuoteId ? (
              <button
                onClick={() => setSingleRandomQuoteId(null)}
                className="px-3 py-1.5 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 text-xs font-serif font-semibold flex items-center gap-1 border border-amber-300"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Show All Vault Quotes</span>
              </button>
            ) : (
              (activeCategory !== 'All' || activeSubject !== 'All' || searchQuery) && (
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveSubject('All');
                    setSearchQuery('');
                  }}
                  className="text-xs font-serif text-amber-900 hover:text-amber-700 underline flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Quotes Feed */}
        {filteredQuotes.length === 0 ? (
          <div className="text-center py-20 px-4 bg-amber-100/40 rounded-3xl border border-amber-200/80 space-y-4">
            <Feather className="w-12 h-12 mx-auto text-amber-600/50 animate-bounce" />
            <h3 className="text-lg font-serif font-bold text-amber-950">
              No Quotes Found Matching Your Query
            </h3>
            <p className="text-xs sm:text-sm text-amber-800/80 max-w-md mx-auto font-sans">
              We couldn't find an existing quote in our local vault matching "{searchQuery}". You can discover a random quote from our offline Folio collection or reset your search filters!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRandomQuote}
                className="px-5 py-2.5 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-50 text-xs sm:text-sm font-serif font-semibold inline-flex items-center gap-2 shadow-md"
              >
                <Shuffle className="w-4 h-4 text-amber-300" />
                <span>Discover Random Quote</span>
              </button>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setActiveSubject('All');
                  setSearchQuery('');
                  setSingleRandomQuoteId(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 text-xs sm:text-sm font-serif font-semibold inline-flex items-center gap-1 border border-amber-300"
              >
                <X className="w-4 h-4" />
                <span>Clear Search & Filters</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {filteredQuotes.map((quote) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                isFavorite={favoriteIds.includes(quote.id)}
                onToggleFavorite={handleToggleFavorite}
                audioSettings={audioSettings}
                defaultTab={singleRandomQuoteId ? 'context' : 'original'}
                showFullContext={Boolean(singleRandomQuoteId)}
                onOpenScholar={(q) => {
                  setScholarQuote(q);
                  setScholarModalOpen(true);
                }}
                onOpenShare={(q) => {
                  setShareQuote(q);
                  setShareModalOpen(true);
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-200/80 text-xs font-serif py-8 border-t border-amber-900 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-amber-100 font-bold text-sm">
            <Feather className="w-4 h-4 text-amber-400" />
            <span>The Shakespearean Library & Literary Companion</span>
          </div>
          <p className="italic">
            "All the world's a stage, and all the men and women merely players."
          </p>
          <p className="text-[11px] text-amber-300/60 font-sans pt-2">
            Powered by Gemini AI • High-Fidelity Audio • "No Fear Shakespeare" Modern English Translations
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ScholarModal
        isOpen={scholarModalOpen}
        onClose={() => setScholarModalOpen(false)}
        quote={scholarQuote}
      />

      <GenerateModal
        isOpen={generateModalOpen}
        onClose={() => setGenerateModalOpen(false)}
        onQuoteGenerated={handleQuoteGenerated}
      />

      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        quote={shareQuote}
      />

      <FavoritesDrawer
        isOpen={favoritesDrawerOpen}
        onClose={() => setFavoritesDrawerOpen(false)}
        favorites={favoriteQuotes}
        onSelectQuote={(q) => {
          setSearchQuery(q.play);
        }}
        onRemoveFavorite={handleToggleFavorite}
        onClearAllFavorites={() => setFavoriteIds([])}
      />

      <AudioSettingsModal
        isOpen={audioSettingsOpen}
        onClose={() => setAudioSettingsOpen(false)}
        settings={audioSettings}
        onUpdateSettings={setAudioSettings}
      />
    </div>
  );
}
