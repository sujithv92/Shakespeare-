import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Bookmark,
  Share2,
  Sparkles,
  BookOpen,
  HelpCircle,
  Crown,
  Swords,
  Theater,
  ScrollText,
  Copy,
  Check,
  Columns,
  Layers,
  Info,
  Clock,
  Zap,
  Tag
} from 'lucide-react';
import { ShakespeareQuote, AudioSettings } from '../types';
import { playSystemSpeech, playGeminiPcmAudio, stopAllAudio } from '../utils/audioSpeech';

interface QuoteCardProps {
  quote: ShakespeareQuote;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  audioSettings: AudioSettings;
  onOpenScholar: (quote: ShakespeareQuote) => void;
  onOpenShare: (quote: ShakespeareQuote) => void;
  defaultTab?: 'original' | 'modern' | 'context' | 'split';
  showFullContext?: boolean;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  isFavorite,
  onToggleFavorite,
  audioSettings,
  onOpenScholar,
  onOpenShare,
  defaultTab = 'original',
  showFullContext = false,
}) => {
  const [activeTab, setActiveTab] = useState<'original' | 'modern' | 'context' | 'split'>(
    showFullContext ? 'context' : defaultTab
  );

  React.useEffect(() => {
    setActiveTab(showFullContext ? 'context' : defaultTab);
  }, [quote.id, defaultTab, showFullContext]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedWord, setSelectedWord] = useState<{ word: string; definition: string } | null>(null);
  const [localVoicePreset, setLocalVoicePreset] = useState(audioSettings.voicePreset);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Tragedy':
        return <Swords className="w-3.5 h-3.5 text-red-700" />;
      case 'Comedy':
        return <Theater className="w-3.5 h-3.5 text-emerald-700" />;
      case 'History':
        return <Crown className="w-3.5 h-3.5 text-amber-700" />;
      default:
        return <ScrollText className="w-3.5 h-3.5 text-purple-700" />;
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Tragedy':
        return 'bg-red-100 text-red-900 border-red-300';
      case 'Comedy':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'History':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      default:
        return 'bg-purple-100 text-purple-900 border-purple-300';
    }
  };

  const handleCopyQuote = () => {
    const textToCopy = `"${quote.quote.trim()}"\n— ${quote.speaker}, ${quote.play} (${quote.location})`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlayAudio = async () => {
    if (isPlaying) {
      stopAllAudio();
      setIsPlaying(false);
      return;
    }

    if (audioSettings.mode === 'gemini') {
      setIsLoadingAudio(true);
      try {
        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: quote.quote,
            voice: localVoicePreset,
            tone: 'Recite theatrically in classical Elizabethan accent'
          })
        });

        const data = await response.json();
        setIsLoadingAudio(false);

        if (data.success && data.audioBase64) {
          playGeminiPcmAudio(
            data.audioBase64,
            24000,
            () => setIsPlaying(true),
            () => setIsPlaying(false),
            (err) => {
              console.warn('Gemini audio error, falling back to Web Speech:', err);
              fallbackToWebSpeech();
            }
          );
        } else {
          fallbackToWebSpeech();
        }
      } catch (err) {
        setIsLoadingAudio(false);
        console.warn('TTS API failed, falling back to system speech:', err);
        fallbackToWebSpeech();
      }
    } else {
      fallbackToWebSpeech();
    }
  };

  const fallbackToWebSpeech = () => {
    playSystemSpeech(
      quote.quote,
      audioSettings,
      () => setIsPlaying(true),
      () => setIsPlaying(false),
      (err) => {
        setIsPlaying(false);
        console.error('Speech synthesis error:', err);
      }
    );
  };

  // Render original text with line numbers
  const lines = quote.quote.split('\n');

  return (
    <article className="bg-amber-50/90 rounded-2xl border border-amber-200/90 shadow-lg overflow-hidden transition-all hover:shadow-xl hover:border-amber-300">
      {/* Header Info Bar */}
      <div className="bg-amber-100/80 px-5 py-3.5 border-b border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center flex-wrap gap-2">
          {/* Play Title */}
          <h2 className="text-lg sm:text-xl font-serif font-bold text-amber-950 tracking-wide flex items-center gap-2">
            <span>{quote.play}</span>
          </h2>

          {/* Category Badge */}
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-serif font-semibold border flex items-center gap-1.5 shadow-xs ${getCategoryBadgeClass(
              quote.category
            )}`}
          >
            {getCategoryIcon(quote.category)}
            <span>{quote.category}</span>
          </span>

          {/* Location Badge */}
          <span className="text-xs font-serif italic text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded border border-amber-300/60">
            {quote.location}
          </span>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleFavorite(quote.id)}
            className={`p-1.5 rounded-lg border transition-colors ${
              isFavorite
                ? 'bg-amber-700 text-amber-100 border-amber-800'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-200 border-amber-300'
            }`}
            title={isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-amber-200' : ''}`} />
          </button>

          <button
            onClick={handleCopyQuote}
            className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-200 border border-amber-300 text-amber-800 transition-colors"
            title="Copy Quote"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={() => onOpenShare(quote)}
            className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-200 border border-amber-300 text-amber-800 transition-colors"
            title="Export / Share Card"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Speaker & Context Sub-header */}
      <div className="px-6 py-2 bg-amber-900/10 border-b border-amber-200/60 flex items-center justify-between text-xs font-serif">
        <div className="text-amber-900 font-medium">
          <span className="text-amber-700">Spoken by:</span>{' '}
          <strong className="text-amber-950 font-semibold">{quote.speaker}</strong>
          {quote.listener && (
            <span className="text-amber-800/80 ml-1">
              (to <span className="italic">{quote.listener}</span>)
            </span>
          )}
        </div>

        {quote.popularity && (
          <div className="text-amber-700/80 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>Iconic Score: {quote.popularity}/100</span>
          </div>
        )}
      </div>

      {/* Mode & View Tabs */}
      <div className="px-6 pt-3 flex items-center justify-between border-b border-amber-200/50 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('original')}
            className={`px-3 py-1.5 text-xs font-serif font-semibold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'original'
                ? 'border-amber-800 text-amber-950 font-bold bg-amber-100/50 rounded-t-lg'
                : 'border-transparent text-amber-800/80 hover:text-amber-950'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            <span>Original Folio Text</span>
          </button>

          <button
            onClick={() => setActiveTab('modern')}
            className={`px-3 py-1.5 text-xs font-serif font-semibold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'modern'
                ? 'border-amber-800 text-amber-950 font-bold bg-amber-100/50 rounded-t-lg'
                : 'border-transparent text-amber-800/80 hover:text-amber-950'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>"No Fear" Translation</span>
          </button>

          <button
            onClick={() => setActiveTab('context')}
            className={`px-3 py-1.5 text-xs font-serif font-semibold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'context'
                ? 'border-amber-800 text-amber-950 font-bold bg-amber-100/50 rounded-t-lg'
                : 'border-transparent text-amber-800/80 hover:text-amber-950'
            }`}
          >
            <Info className="w-3.5 h-3.5 text-amber-700" />
            <span>Literary Context</span>
          </button>

          <button
            onClick={() => setActiveTab('split')}
            className={`px-3 py-1.5 text-xs font-serif font-semibold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap hidden md:flex ${
              activeTab === 'split'
                ? 'border-amber-800 text-amber-950 font-bold bg-amber-100/50 rounded-t-lg'
                : 'border-transparent text-amber-800/80 hover:text-amber-950'
            }`}
          >
            <Columns className="w-3.5 h-3.5 text-amber-700" />
            <span>Side-by-Side</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        {/* TAB 1: Original Text */}
        {activeTab === 'original' && (
          <div className="space-y-4">
            <div className="bg-amber-100/40 border border-amber-200/80 rounded-xl p-5 shadow-inner">
              <div className="font-serif text-base sm:text-lg lg:text-xl text-amber-950 leading-relaxed font-medium space-y-1">
                {lines.map((line, idx) => (
                  <div key={idx} className="flex items-start gap-4 hover:bg-amber-200/40 px-2 py-0.5 rounded transition-colors">
                    <span className="text-[11px] font-sans text-amber-700/60 select-none w-5 text-right shrink-0 pt-1">
                      {(idx + 1) % 5 === 0 ? idx + 1 : ''}
                    </span>
                    <p className="flex-1 tracking-wide">{line}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Archaic Words Glossary Interactive Pills */}
            {quote.archaicWords && quote.archaicWords.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-serif font-semibold text-amber-900 mb-2 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                  <span>Archaic Elizabethan Vocabulary in this quote:</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {quote.archaicWords.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        setSelectedWord(selectedWord?.word === item.word ? null : item)
                      }
                      className={`px-2.5 py-1 rounded-lg text-xs font-serif border transition-all ${
                        selectedWord?.word === item.word
                          ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md ring-2 ring-amber-600'
                          : 'bg-amber-100/80 hover:bg-amber-200 text-amber-900 border-amber-300'
                      }`}
                    >
                      <strong className="underline decoration-dotted decoration-amber-600">{item.word}</strong>
                    </button>
                  ))}
                </div>

                {/* Definition Card Popover */}
                {selectedWord && (
                  <div className="mt-2 p-3 bg-amber-900 text-amber-50 rounded-xl text-xs font-serif shadow-lg border border-amber-700 animate-fadeIn flex items-start justify-between gap-3">
                    <div>
                      <strong className="text-amber-300 text-sm">{selectedWord.word}:</strong>{' '}
                      <span className="text-amber-100">{selectedWord.definition}</span>
                    </div>
                    <button
                      onClick={() => setSelectedWord(null)}
                      className="text-amber-400 hover:text-amber-200 text-xs font-sans px-1"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Modern Translation */}
        {activeTab === 'modern' && (
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-5 shadow-inner space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-serif font-bold text-sm border-b border-emerald-200 pb-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>"No Fear Shakespeare" Plain Modern English</span>
            </div>
            <p className="font-sans text-sm sm:text-base text-slate-800 leading-relaxed italic">
              "{quote.modernTranslation}"
            </p>
          </div>
        )}

        {/* TAB 3: Deep Literary Context */}
        {activeTab === 'context' && (
          <div className="space-y-4">
            {/* Quote Verse Header */}
            <div className="bg-amber-100/60 border border-amber-300/80 rounded-xl p-4 shadow-sm">
              <span className="text-xs font-serif font-bold text-amber-900 block mb-1 uppercase tracking-wider">
                Original Folio Verse
              </span>
              <blockquote className="font-serif text-base sm:text-lg text-amber-950 italic font-medium leading-relaxed whitespace-pre-wrap">
                "{quote.quote}"
              </blockquote>
            </div>

            {/* Plain English Translation */}
            <div className="bg-emerald-50/80 border border-emerald-200/90 rounded-xl p-4 shadow-sm">
              <span className="text-xs font-serif font-bold text-emerald-900 block mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                "No Fear Shakespeare" Plain Modern English
              </span>
              <p className="font-sans text-xs sm:text-sm text-slate-800 leading-relaxed italic">
                "{quote.modernTranslation}"
              </p>
            </div>

            {/* Passage Summary */}
            <div className="p-4 bg-amber-100/50 border border-amber-200 rounded-xl">
              <h3 className="font-serif font-bold text-amber-950 text-sm mb-1">
                Summary of the Passage
              </h3>
              <p className="text-xs sm:text-sm font-sans text-amber-900 leading-relaxed">
                {quote.literaryContext.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm font-sans">
              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200">
                <strong className="font-serif text-amber-950 block mb-1 flex items-center gap-1.5">
                  🎭 Dramatic Situation
                </strong>
                <p className="text-amber-900/90 leading-relaxed">
                  {quote.literaryContext.dramaticSituation}
                </p>
              </div>

              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200">
                <strong className="font-serif text-amber-950 block mb-1 flex items-center gap-1.5">
                  🧠 Speaker Motivation
                </strong>
                <p className="text-amber-900/90 leading-relaxed">
                  {quote.literaryContext.characterMotivation}
                </p>
              </div>

              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200">
                <strong className="font-serif text-amber-950 block mb-1 flex items-center gap-1.5">
                  ✒️ Literary Devices & Verse
                </strong>
                <p className="text-amber-900/90 leading-relaxed">
                  {quote.literaryContext.literaryDevices}
                </p>
              </div>

              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200">
                <strong className="font-serif text-amber-950 block mb-1 flex items-center gap-1.5">
                  📜 Historical Elizabethan Context
                </strong>
                <p className="text-amber-900/90 leading-relaxed">
                  {quote.literaryContext.historicalBackground}
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-amber-900 text-amber-50 rounded-xl border border-amber-800 shadow-md">
              <strong className="font-serif text-amber-300 block text-xs mb-1">
                💡 Timeless Takeaway:
              </strong>
              <p className="text-xs sm:text-sm leading-relaxed text-amber-100">
                {quote.literaryContext.keyTakeaway}
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: Side-by-Side View */}
        {activeTab === 'split' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-amber-100/50 border border-amber-200/80 rounded-xl p-4 shadow-inner">
              <h3 className="font-serif font-bold text-amber-950 text-xs mb-2 border-b border-amber-200 pb-1">
                Original Folio Verse
              </h3>
              <div className="font-serif text-sm text-amber-950 leading-relaxed space-y-1">
                {lines.map((l, i) => (
                  <p key={i}>{l}</p>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-4 shadow-inner">
              <h3 className="font-serif font-bold text-emerald-950 text-xs mb-2 border-b border-emerald-200 pb-1">
                "No Fear" Modern Translation
              </h3>
              <p className="font-sans text-sm text-slate-800 leading-relaxed italic">
                "{quote.modernTranslation}"
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Audio Speech Controls Bar */}
      <div className="px-6 py-3.5 bg-amber-900/95 text-amber-100 border-t border-amber-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Play/Stop Button */}
          <button
            onClick={handlePlayAudio}
            disabled={isLoadingAudio}
            className={`px-4 py-2 rounded-xl font-serif font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all ${
              isPlaying
                ? 'bg-red-700 hover:bg-red-800 text-white animate-pulse'
                : 'bg-amber-600 hover:bg-amber-500 text-amber-950'
            }`}
          >
            {isLoadingAudio ? (
              <>
                <div className="w-4 h-4 border-2 border-amber-950 border-t-transparent rounded-full animate-spin" />
                <span>Preparing Voice...</span>
              </>
            ) : isPlaying ? (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Stop Recitation</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Hear Read Aloud</span>
              </>
            )}
          </button>

          {/* Voice Selector */}
          <select
            value={localVoicePreset}
            onChange={(e) => setLocalVoicePreset(e.target.value as any)}
            className="px-2.5 py-1.5 bg-amber-950 border border-amber-700/80 rounded-lg text-xs font-serif text-amber-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
          >
            <option value="Kore">Dramatic (Kore)</option>
            <option value="Puck">Whimsical (Puck)</option>
            <option value="Charon">Monarch (Charon)</option>
            <option value="Fenrir">Fiery (Fenrir)</option>
            <option value="Zephyr">Gentle Bard (Zephyr)</option>
          </select>
        </div>

        {/* Scholar Q&A Deep Dive Trigger */}
        <button
          onClick={() => onOpenScholar(quote)}
          className="px-3.5 py-2 rounded-xl bg-amber-800/80 hover:bg-amber-700 border border-amber-600/60 text-amber-200 text-xs font-serif font-medium flex items-center gap-1.5 transition-colors shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Ask Scholar AI About This Quote</span>
        </button>
      </div>

      {/* Subject Tags Footer */}
      <div className="px-6 py-2.5 bg-amber-100/40 border-t border-amber-200/50 flex flex-wrap items-center gap-1.5">
        <Tag className="w-3 h-3 text-amber-700" />
        {quote.subjects.map((subj, idx) => (
          <span
            key={idx}
            className="px-2 py-0.5 rounded-md bg-amber-200/60 text-amber-900 text-[11px] font-serif border border-amber-300/50"
          >
            #{subj}
          </span>
        ))}
      </div>
    </article>
  );
};
