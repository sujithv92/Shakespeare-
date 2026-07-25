import React from 'react';
import { SubjectType } from '../types';
import { Tag } from 'lucide-react';

interface SubjectBarProps {
  activeSubject: SubjectType;
  onSelectSubject: (subj: SubjectType) => void;
  subjectsCountMap: Record<string, number>;
}

export const SUBJECT_OPTIONS: SubjectType[] = [
  'All',
  'Love & Passion',
  'Ambition & Power',
  'Fate & Free Will',
  'Mortality & Death',
  'Jealousy & Betrayal',
  'Foolery & Wit',
  'Time & Change',
  'Honor & Duty',
  'Grief & Sorrow',
  'Human Nature & Madness',
  'Friendship & Loyalty',
  'Nature & Cosmos',
];

export const SubjectBar: React.FC<SubjectBarProps> = ({
  activeSubject,
  onSelectSubject,
  subjectsCountMap,
}) => {
  return (
    <div className="bg-amber-100/60 border-b border-amber-200/80 py-2.5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
        <div className="flex items-center gap-1.5 text-xs font-serif font-semibold text-amber-900 pr-2 border-r border-amber-300/80 shrink-0">
          <Tag className="w-3.5 h-3.5 text-amber-700" />
          <span>Themes:</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {SUBJECT_OPTIONS.map((subj) => {
            const count = subj === 'All' ? undefined : subjectsCountMap[subj] || 0;
            const isSelected = activeSubject === subj;

            return (
              <button
                key={subj}
                onClick={() => onSelectSubject(subj)}
                className={`px-3 py-1 rounded-full text-xs font-serif font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-amber-900 text-amber-50 shadow-sm font-semibold ring-1 ring-amber-700'
                    : 'bg-amber-200/50 hover:bg-amber-200 text-amber-900/90 border border-amber-300/60'
                }`}
              >
                <span>{subj}</span>
                {count !== undefined && count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-sans ${
                      isSelected
                        ? 'bg-amber-700 text-amber-100'
                        : 'bg-amber-300/80 text-amber-950 font-bold'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
