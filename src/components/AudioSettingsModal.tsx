import React from 'react';
import { X, Volume2, Sparkles, Sliders, Mic } from 'lucide-react';
import { AudioSettings } from '../types';

interface AudioSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AudioSettings;
  onUpdateSettings: (newSettings: AudioSettings) => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-amber-50 border border-amber-300 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col font-serif">
        {/* Modal Header */}
        <div className="bg-amber-950 text-amber-100 p-4 border-b border-amber-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Volume2 className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif font-bold text-lg text-amber-100">
              Read Aloud & Speech Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-300 hover:text-amber-100 hover:bg-amber-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 text-xs sm:text-sm">
          {/* Speech Engine Mode */}
          <div>
            <label className="block font-bold text-amber-950 mb-2">
              Voice Generation Engine:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdateSettings({ ...settings, mode: 'gemini' })}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  settings.mode === 'gemini'
                    ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md font-semibold'
                    : 'bg-amber-100/60 text-amber-950 border-amber-300 hover:bg-amber-200'
                }`}
              >
                <span className="flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Gemini AI Voice
                </span>
                <span className="text-[10px] opacity-80 font-sans">
                  Theatrical Elizabethan tone presets (Kore, Puck, Charon)
                </span>
              </button>

              <button
                onClick={() => onUpdateSettings({ ...settings, mode: 'system' })}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  settings.mode === 'system'
                    ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-md font-semibold'
                    : 'bg-amber-100/60 text-amber-950 border-amber-300 hover:bg-amber-200'
                }`}
              >
                <span className="flex items-center gap-1.5 font-bold">
                  <Mic className="w-3.5 h-3.5 text-amber-300" />
                  Browser Speech
                </span>
                <span className="text-[10px] opacity-80 font-sans">
                  Instant client-side web speech synthesis
                </span>
              </button>
            </div>
          </div>

          {/* Gemini Voice Preset Selection */}
          {settings.mode === 'gemini' && (
            <div>
              <label className="block font-bold text-amber-950 mb-1.5">
                Default AI Voice Character:
              </label>
              <select
                value={settings.voicePreset}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, voicePreset: e.target.value as any })
                }
                className="w-full px-3 py-2 bg-amber-100 border border-amber-300 rounded-xl text-amber-950 font-serif focus:outline-none focus:ring-2 focus:ring-amber-600"
              >
                <option value="Kore">Kore — Dramatic & Expressive Soliloquy</option>
                <option value="Puck">Puck — Playful, Witty & Agile</option>
                <option value="Charon">Charon — Booming & Royal Sovereign</option>
                <option value="Fenrir">Fenrir — Fiery, Passionate & Heroic</option>
                <option value="Zephyr">Zephyr — Gentle, Poetic Bard</option>
              </select>
            </div>
          )}

          {/* Rate Slider */}
          <div>
            <div className="flex justify-between items-center mb-1 font-bold text-amber-950">
              <span className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-amber-700" />
                Speech Speed / Tempo:
              </span>
              <span className="text-amber-800 font-mono">{settings.rate}x</span>
            </div>
            <input
              type="range"
              min="0.6"
              max="1.4"
              step="0.05"
              value={settings.rate}
              onChange={(e) =>
                onUpdateSettings({ ...settings, rate: parseFloat(e.target.value) })
              }
              className="w-full accent-amber-800"
            />
            <div className="flex justify-between text-[10px] text-amber-700/80 font-sans mt-0.5">
              <span>Slower (0.6x)</span>
              <span>Normal (1.0x)</span>
              <span>Brisk (1.4x)</span>
            </div>
          </div>

          {/* Pitch Slider (For System Speech) */}
          {settings.mode === 'system' && (
            <div>
              <div className="flex justify-between items-center mb-1 font-bold text-amber-950">
                <span>Voice Pitch / Cadence:</span>
                <span className="text-amber-800 font-mono">{settings.pitch}</span>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.3"
                step="0.05"
                value={settings.pitch}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, pitch: parseFloat(e.target.value) })
                }
                className="w-full accent-amber-800"
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-amber-100 border-t border-amber-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-900 text-amber-50 font-serif font-semibold text-xs sm:text-sm"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
