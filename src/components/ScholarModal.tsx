import React, { useState } from 'react';
import { X, Send, Sparkles, BookOpen, Feather, User, Bot, Loader2 } from 'lucide-react';
import { ShakespeareQuote, ScholarMessage } from '../types';

interface ScholarModalProps {
  isOpen: boolean;
  onClose: () => void;
  quote: ShakespeareQuote | null;
}

export const ScholarModal: React.FC<ScholarModalProps> = ({
  isOpen,
  onClose,
  quote,
}) => {
  if (!isOpen || !quote) return null;

  const [messages, setMessages] = useState<ScholarMessage[]>([
    {
      id: 'init',
      sender: 'scholar',
      text: `Greetings! I am your Shakespearean Scholar companion. What literary nuances, historical mysteries, or theatrical details would you like to explore regarding this quote from *${quote.play}*?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sampleQuestions = [
    'What key metaphors or poetic devices are used here?',
    'How does this speech advance the main conflict of the play?',
    'How would an Elizabethan audience in 1600 react to this?',
    'How does this quote compare to other famous soliloquies?'
  ];

  const handleSendQuestion = async (textToSend?: string) => {
    const questionText = textToSend || inputQuestion;
    if (!questionText.trim() || isLoading) return;

    const userMsg: ScholarMessage = {
      id: 'user_' + Date.now(),
      sender: 'user',
      text: questionText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuestion('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/deep-dive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quote: quote.quote,
          play: quote.play,
          speaker: quote.speaker,
          question: questionText
        })
      });

      const data = await response.json();
      setIsLoading(false);

      if (data.success && data.answer) {
        const scholarMsg: ScholarMessage = {
          id: 'scholar_' + Date.now(),
          sender: 'scholar',
          text: data.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, scholarMsg]);
      } else {
        throw new Error(data.error || 'Failed to get scholar response');
      }
    } catch (err: any) {
      setIsLoading(false);
      const errorMsg: ScholarMessage = {
        id: 'error_' + Date.now(),
        sender: 'scholar',
        text: 'Apologies, my library archives experienced an interruption. Please ask your question once more.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-amber-50 border border-amber-300 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="bg-amber-950 text-amber-100 p-4 border-b border-amber-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-900 rounded-lg border border-amber-700 text-amber-300">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-amber-100 flex items-center gap-2">
                Scholar Deep-Dive
                <span className="text-xs bg-amber-800 text-amber-300 px-2 py-0.5 rounded-full font-sans">
                  AI Literature Tutor
                </span>
              </h2>
              <p className="text-xs text-amber-300/80 font-serif italic">
                Discussing *{quote.play}* ({quote.location})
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

        {/* Quote Context Box */}
        <div className="bg-amber-100/80 px-5 py-3 border-b border-amber-200 text-xs font-serif text-amber-950 flex items-center justify-between">
          <p className="italic line-clamp-1">"{quote.quote.split('\n')[0]}..."</p>
          <span className="font-semibold shrink-0 ml-2">— {quote.speaker}</span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 font-serif">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-amber-800 text-amber-100'
                    : 'bg-amber-900 text-amber-300'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-4 shadow-sm text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-800 text-amber-50 rounded-tr-none'
                    : 'bg-amber-100/90 text-amber-950 border border-amber-300/80 rounded-tl-none font-sans'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <span className="block text-[10px] opacity-60 mt-1.5 text-right font-sans">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3 text-amber-800 text-xs font-serif">
              <div className="p-2 bg-amber-900 text-amber-300 rounded-xl">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <p className="italic">Consulting Folio archives & literary commentary...</p>
            </div>
          )}
        </div>

        {/* Preset Sample Questions */}
        <div className="px-5 py-2 bg-amber-100/50 border-t border-amber-200/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-serif font-bold text-amber-900 shrink-0">Prompts:</span>
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuestion(q)}
              disabled={isLoading}
              className="px-2.5 py-1 rounded-full bg-amber-200/70 hover:bg-amber-300 text-amber-950 text-[11px] font-serif whitespace-nowrap transition-colors border border-amber-300/60"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-amber-100 border-t border-amber-200 flex items-center gap-2">
          <input
            type="text"
            value={inputQuestion}
            onChange={(e) => setInputQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendQuestion()}
            placeholder="Ask a question about this quote or play..."
            className="flex-1 px-4 py-2.5 bg-amber-50 border border-amber-300 rounded-xl text-xs sm:text-sm text-amber-950 placeholder-amber-700/60 focus:outline-none focus:ring-2 focus:ring-amber-600 font-sans"
          />
          <button
            onClick={() => handleSendQuestion()}
            disabled={!inputQuestion.trim() || isLoading}
            className="p-2.5 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-100 disabled:opacity-50 transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
