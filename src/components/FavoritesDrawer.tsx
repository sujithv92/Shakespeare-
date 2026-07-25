import React from 'react';
import { X, Bookmark, Trash2, BookOpen, ChevronRight, Feather } from 'lucide-react';
import { ShakespeareQuote } from '../types';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: ShakespeareQuote[];
  onSelectQuote: (quote: ShakespeareQuote) => void;
  onRemoveFavorite: (id: string) => void;
  onClearAllFavorites: () => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  onSelectQuote,
  onRemoveFavorite,
  onClearAllFavorites,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="bg-amber-50 border-l border-amber-300 w-full max-w-md h-full shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="bg-amber-950 text-amber-100 p-4 border-b border-amber-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
            <div>
              <h2 className="font-serif font-bold text-lg text-amber-100">
                Saved Quotes ({favorites.length})
              </h2>
              <p className="text-xs text-amber-300/80 font-serif italic">
                Your bookmarked Shakespeare passages
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-300 hover:text-amber-100 hover:bg-amber-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quotes List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 font-serif">
          {favorites.length === 0 ? (
            <div className="text-center py-16 px-4 text-amber-800/80 space-y-3">
              <Feather className="w-10 h-10 mx-auto text-amber-600/40" />
              <p className="text-sm">No saved quotes yet.</p>
              <p className="text-xs text-amber-700/60 font-sans italic">
                Click the bookmark icon on any quote card to save it here for study or quick reference.
              </p>
            </div>
          ) : (
            favorites.map((quote) => (
              <div
                key={quote.id}
                className="bg-amber-100/70 border border-amber-300/80 rounded-xl p-4 shadow-sm hover:shadow-md transition-all group relative flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-amber-800 font-bold mb-1">
                    <span>{quote.play}</span>
                    <span className="text-[10px] bg-amber-200 px-1.5 py-0.5 rounded border border-amber-300 font-sans">
                      {quote.category}
                    </span>
                  </div>
                  <blockquote className="text-xs text-amber-950 italic line-clamp-3 mb-2">
                    "{quote.quote.split('\n')[0]}..."
                  </blockquote>
                  <p className="text-[11px] font-sans text-amber-900/80">
                    Spoken by <strong>{quote.speaker}</strong> ({quote.location})
                  </p>
                </div>

                <div className="pt-2 border-t border-amber-200 flex items-center justify-between">
                  <button
                    onClick={() => {
                      onSelectQuote(quote);
                      onClose();
                    }}
                    className="text-xs font-serif font-bold text-amber-900 hover:text-amber-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>View Quote Card</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onRemoveFavorite(quote.id)}
                    className="p-1 rounded text-red-700/80 hover:text-red-900 hover:bg-red-100/60 transition-colors"
                    title="Remove Bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {favorites.length > 0 && (
          <div className="p-4 bg-amber-100 border-t border-amber-200 flex items-center justify-between">
            <button
              onClick={onClearAllFavorites}
              className="text-xs font-serif text-red-800 hover:text-red-950 underline flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear All Saved</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-amber-900 text-amber-50 text-xs font-serif font-semibold"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
