import React, { useState } from 'react';
import { X, Sparkles, BookOpen, Search, Loader2, Feather } from 'lucide-react';
import { ShakespeareQuote, CategoryType } from '../types';

interface GenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuoteGenerated: (quote: ShakespeareQuote) => void;
}

export const GenerateModal: React.FC<GenerateModalProps> = ({
  isOpen,
  onClose,
  onQuoteGenerated,
}) => {
  if (!isOpen) return null;

  const [category, setCategory] = useState<CategoryType>('All');
  const [subject, setSubject] = useState('');
  const [customQuery, setCustomQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const presetTopics = [
    'Overcoming adversity or hardship',
    'Secret love or longing',
    'Betrayal by a trusted friend',
    'Hesitation and overthinking',
    'Guilt and bad conscience',
    'The passage of time and aging',
    'Power, corruption, and crowns',
    'Courage in the face of death'
  ];

  const handleGenerate = async (queryToUse?: string) => {
    const finalQuery = queryToUse || customQuery;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: category === 'All' ? '' : category,
          subject: subject,
          query: finalQuery || 'Find a deeply moving, authentic quote.'
        })
      });

      const result = await response.json();
      setIsLoading(false);

      if (result.success && result.data) {
        onQuoteGenerated(result.data);
        onClose();
      } else {
        throw new Error(result.error || 'Failed to retrieve quote');
      }
    } catch (err: any) {
      setIsLoading(false);
      setError(err?.message || 'Failed to generate quote. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-amber-50 border border-amber-300 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-amber-950 text-amber-100 p-4 border-b border-amber-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-900 rounded-lg border border-amber-700 text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-amber-100">
                Generate Custom Quote
              </h2>
              <p className="text-xs text-amber-300/80 font-serif italic">
                Ask Shakespeare for quotes on any topic or emotion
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

        {/* Form Content */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-100 border border-red-300 text-red-900 rounded-xl text-xs font-sans">
              {error}
            </div>
          )}

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-serif font-bold text-amber-900 mb-1.5">
              Genre / Category (Optional)
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {(['All', 'Tragedy', 'Comedy', 'History', 'Sonnet'] as CategoryType[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-1.5 rounded-lg text-xs font-serif transition-all ${
                    category === cat
                      ? 'bg-amber-900 text-amber-50 font-bold shadow-xs'
                      : 'bg-amber-200/50 hover:bg-amber-200 text-amber-900 border border-amber-300/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Subject / Prompt Input */}
          <div>
            <label className="block text-xs font-serif font-bold text-amber-900 mb-1.5">
              What topic, emotion, or question are you seeking?
            </label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-amber-700/60" />
              <input
                type="text"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="e.g. 'Quotes about handling betrayals', 'What does Macbeth say about guilt?'"
                className="w-full pl-9 pr-4 py-2.5 bg-amber-100/60 border border-amber-300 rounded-xl text-xs sm:text-sm text-amber-950 placeholder-amber-700/60 focus:outline-none focus:ring-2 focus:ring-amber-600 font-sans"
              />
            </div>
          </div>

          {/* Preset Prompts */}
          <div>
            <span className="text-xs font-serif font-bold text-amber-900 block mb-2">
              Popular Shakespearean Topics:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetTopics.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCustomQuery(topic);
                    handleGenerate(topic);
                  }}
                  disabled={isLoading}
                  className="px-2.5 py-1 bg-amber-200/60 hover:bg-amber-300/80 text-amber-950 text-[11px] font-serif rounded-lg border border-amber-300/70 transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-amber-100 border-t border-amber-200 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-amber-300 text-amber-900 hover:bg-amber-200 text-xs font-serif font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={() => handleGenerate()}
            disabled={isLoading}
            className="px-5 py-2 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-50 text-xs sm:text-sm font-serif font-semibold shadow-md flex items-center gap-2 disabled:opacity-50 transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                <span>Searching Folio...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Discover Quote</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
