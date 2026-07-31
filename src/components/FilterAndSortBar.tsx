import React from 'react';
import { Filter, ArrowUpDown, Layers, Share2 } from 'lucide-react';
import { Platform, MatchType, SortByOption, Language } from '../types';
import { translations } from '../lib/translations';

interface FilterAndSortBarProps {
  lang: Language;
  selectedPlatform: Platform | 'ALL';
  setSelectedPlatform: (p: Platform | 'ALL') => void;
  selectedType: MatchType | 'ALL';
  setSelectedType: (t: MatchType | 'ALL') => void;
  sortBy: SortByOption;
  setSortBy: (s: SortByOption) => void;
  totalCount: number;
}

export const FilterAndSortBar: React.FC<FilterAndSortBarProps> = ({
  lang,
  selectedPlatform,
  setSelectedPlatform,
  selectedType,
  setSelectedType,
  sortBy,
  setSortBy,
  totalCount,
}) => {
  const t = translations[lang];

  const platforms: Array<Platform | 'ALL'> = [
    'ALL',
    'Instagram',
    'Twitter',
    'TikTok',
    'Reddit',
    'Facebook',
    'Pinterest',
    'LinkedIn',
    'Web',
  ];

  const matchTypes: Array<MatchType | 'ALL'> = [
    'ALL',
    'Exact Match',
    'Cropped/Edited',
    'Watermarked Copy',
    'Re-upload',
    'Similar Subject/Angle',
    'Meme Variant',
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-4">
      
      {/* Top row: Results Count & Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <p className="text-sm font-bold text-slate-100">
            {totalCount} {t.resultsCount}
          </p>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">{t.sortBy}</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortByOption)}
            className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-medium w-full sm:w-auto"
          >
            <option value="score_desc">{t.sortScoreDesc}</option>
            <option value="date_oldest">{t.sortDateOldest}</option>
            <option value="date_newest">{t.sortDateNewest}</option>
            <option value="engagement_desc">{t.sortEngagement}</option>
          </select>
        </div>
      </div>

      {/* Platform Tabs Scroll */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <Share2 className="w-3.5 h-3.5 text-indigo-400" />
          <span>{t.platformFilter}</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {platforms.map((p) => {
            const isActive = selectedPlatform === p;
            const label = p === 'ALL' ? t.allPlatforms : p;
            return (
              <button
                key={p}
                onClick={() => setSelectedPlatform(p)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Match Types Scroll */}
      <div className="space-y-1.5 pt-1 border-t border-slate-800/60">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span>{t.matchTypeFilter}</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {matchTypes.map((type) => {
            const isActive = selectedType === type;
            let label = type === 'ALL' ? t.allTypes : type;
            if (lang === 'ar') {
              if (type === 'Exact Match') label = t.exactMatch;
              if (type === 'Cropped/Edited') label = t.croppedEdited;
              if (type === 'Watermarked Copy') label = t.watermarked;
              if (type === 'Re-upload') label = t.reupload;
              if (type === 'Similar Subject/Angle') label = t.similarSubject;
              if (type === 'Meme Variant') label = t.memeVariant;
            }
            return (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition border ${
                  isActive
                    ? 'bg-purple-950 text-purple-200 border-purple-600 font-semibold'
                    : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
