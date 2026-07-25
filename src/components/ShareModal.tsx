import React, { useState } from 'react';
import { X, Copy, Check, Printer, Feather, Share2, Sparkles } from 'lucide-react';
import { ShakespeareQuote } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  quote: ShakespeareQuote | null;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  quote,
}) => {
  if (!isOpen || !quote) return null;

  const [theme, setTheme] = useState<'parchment' | 'velvet' | 'royal'>('parchment');
  const [copied, setCopied] = useState(false);

  const getThemeClasses = () => {
    switch (theme) {
      case 'velvet':
        return 'bg-slate-950 text-slate-100 border-slate-800 shadow-2xl';
      case 'royal':
        return 'bg-gradient-to-br from-red-950 via-amber-950 to-red-950 text-amber-100 border-amber-600 shadow-2xl';
      default:
        return 'bg-amber-100 text-amber-950 border-amber-300 shadow-xl';
    }
  };

  const handleCopyText = () => {
    const text = `"${quote.quote.trim()}"\n\n— ${quote.speaker}, ${quote.play} (${quote.location})\n"No Fear" Translation: ${quote.modernTranslation}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-amber-50 border border-amber-300 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-amber-950 text-amber-100 p-4 border-b border-amber-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Feather className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif font-bold text-lg text-amber-100">
              Export / Share Quote Card
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-300 hover:text-amber-100 hover:bg-amber-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Selectors */}
        <div className="p-4 bg-amber-100/60 border-b border-amber-200/80 flex items-center justify-between">
          <span className="text-xs font-serif font-bold text-amber-950">Card Style Theme:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme('parchment')}
              className={`px-3 py-1 rounded-lg text-xs font-serif transition-all ${
                theme === 'parchment'
                  ? 'bg-amber-900 text-amber-50 font-bold shadow-xs'
                  : 'bg-amber-200 text-amber-900'
              }`}
            >
              📜 Parchment
            </button>
            <button
              onClick={() => setTheme('velvet')}
              className={`px-3 py-1 rounded-lg text-xs font-serif transition-all ${
                theme === 'velvet'
                  ? 'bg-slate-900 text-slate-100 font-bold shadow-xs'
                  : 'bg-amber-200 text-amber-900'
              }`}
            >
              🌌 Velvet Night
            </button>
            <button
              onClick={() => setTheme('royal')}
              className={`px-3 py-1 rounded-lg text-xs font-serif transition-all ${
                theme === 'royal'
                  ? 'bg-red-900 text-amber-100 font-bold shadow-xs'
                  : 'bg-amber-200 text-amber-900'
              }`}
            >
              👑 Royal Gold
            </button>
          </div>
        </div>

        {/* Preview Card */}
        <div className="p-6 overflow-y-auto flex items-center justify-center bg-stone-200/50">
          <div
            id="printable-quote-card"
            className={`p-8 rounded-2xl border-2 max-w-lg w-full space-y-6 transition-all font-serif ${getThemeClasses()}`}
          >
            <div className="flex items-center justify-between border-b border-current/20 pb-3">
              <span className="text-xs tracking-widest uppercase font-sans font-semibold opacity-70">
                William Shakespeare • {quote.category}
              </span>
              <Feather className="w-5 h-5 opacity-70" />
            </div>

            {/* Quote Body */}
            <blockquote className="text-lg sm:text-xl font-serif italic leading-relaxed whitespace-pre-wrap font-medium">
              "{quote.quote}"
            </blockquote>

            {/* Speaker & Play Details */}
            <div className="border-t border-current/20 pt-4 flex flex-col items-end">
              <strong className="text-base font-serif font-bold">{quote.speaker}</strong>
              <span className="text-xs opacity-80 italic">
                {quote.play} ({quote.location})
              </span>
            </div>

            {/* Modern English Footer Note */}
            <div className="bg-black/10 p-3 rounded-xl text-xs font-sans italic opacity-90 border border-current/10">
              <strong className="font-serif not-italic block mb-0.5 opacity-80">
                Modern Translation:
              </strong>
              "{quote.modernTranslation}"
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-amber-100 border-t border-amber-200 flex items-center justify-between">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 text-xs font-serif font-semibold flex items-center gap-1.5 border border-amber-300"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>

          <button
            onClick={handleCopyText}
            className="px-5 py-2 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-50 text-xs font-serif font-semibold flex items-center gap-2 shadow-md"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Formatted Text</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
