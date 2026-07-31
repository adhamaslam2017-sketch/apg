import React from 'react';
import { ExternalLink, Eye, Heart, MessageCircle, Repeat, Share2, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react';
import { SocialMatch, Platform, Language } from '../types';
import { translations } from '../lib/translations';

interface ResultCardProps {
  match: SocialMatch;
  lang: Language;
  onCompare: (match: SocialMatch) => void;
  index: number;
}

export const ResultCard: React.FC<ResultCardProps> = ({ match, lang, onCompare, index }) => {
  const t = translations[lang];

  // Platform style mapping
  const getPlatformStyle = (p: Platform) => {
    switch (p) {
      case 'Instagram':
        return { bg: 'bg-gradient-to-r from-pink-600 to-purple-600', text: 'text-pink-300', border: 'border-pink-500/40' };
      case 'Twitter':
        return { bg: 'bg-sky-600', text: 'text-sky-300', border: 'border-sky-500/40' };
      case 'TikTok':
        return { bg: 'bg-slate-900 border-cyan-500', text: 'text-cyan-300', border: 'border-cyan-500/40' };
      case 'Facebook':
        return { bg: 'bg-blue-700', text: 'text-blue-300', border: 'border-blue-600/40' };
      case 'Pinterest':
        return { bg: 'bg-red-700', text: 'text-red-300', border: 'border-red-600/40' };
      case 'Reddit':
        return { bg: 'bg-orange-600', text: 'text-orange-300', border: 'border-orange-500/40' };
      case 'LinkedIn':
        return { bg: 'bg-blue-800', text: 'text-blue-200', border: 'border-blue-700/40' };
      default:
        return { bg: 'bg-indigo-700', text: 'text-indigo-300', border: 'border-indigo-600/40' };
    }
  };

  // Similarity score color
  const getScoreBadgeClass = (score: number) => {
    if (score >= 95) return 'bg-emerald-950 text-emerald-300 border-emerald-600 shadow-emerald-950/50';
    if (score >= 85) return 'bg-blue-950 text-blue-300 border-blue-600 shadow-blue-950/50';
    if (score >= 75) return 'bg-amber-950 text-amber-300 border-amber-600 shadow-amber-950/50';
    return 'bg-slate-800 text-slate-300 border-slate-700';
  };

  const pStyle = getPlatformStyle(match.platform);

  return (
    <div className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Banner & Platform Header */}
      <div>
        <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden group">
          <img
            src={match.imageUrl}
            alt={match.title}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80';
            }}
          />

          {/* Top Rank Badge */}
          <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 flex items-center gap-2 z-10">
            <span className="w-6 h-6 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center shadow">
              #{index + 1}
            </span>

            {/* Original candidate badge */}
            {match.isOriginalSourceCandidate && (
              <span className="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] shadow-lg flex items-center gap-1 uppercase tracking-wider animate-pulse">
                <ShieldCheck className="w-3 h-3" />
                {t.originalSourceCandidate}
              </span>
            )}
          </div>

          {/* Similarity Score Badge floating top right */}
          <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-10">
            <div className={`px-3 py-1.5 rounded-xl border font-black text-xs flex items-center gap-1 shadow-lg backdrop-blur-md ${getScoreBadgeClass(match.similarityScore)}`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{match.similarityScore}% {lang === 'ar' ? 'تطابق' : 'Match'}</span>
            </div>
          </div>

          {/* Platform Overlay Badge */}
          <div className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 z-10">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold text-white shadow-md border ${pStyle.bg} ${pStyle.border}`}>
              {match.platform}
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-4 space-y-3">
          
          {/* Author info & date */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={match.authorAvatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${match.authorHandle}`}
                alt={match.authorName}
                className="w-6 h-6 rounded-full object-cover border border-slate-700 shrink-0"
              />
              <div className="truncate">
                <span className="font-semibold text-slate-200 block truncate">{match.authorName}</span>
                <span className="text-[10px] text-slate-500 block truncate">{match.authorHandle}</span>
              </div>
            </div>
            <span className="text-[10px] text-slate-500 font-mono shrink-0">{match.dateFound}</span>
          </div>

          {/* Post Title */}
          <h4 className="text-sm font-bold text-slate-100 line-clamp-2 group-hover:text-indigo-300 transition-colors">
            {match.title}
          </h4>

          {/* Visual Notes / Diff description */}
          <p className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 leading-relaxed">
            <span className="text-indigo-400 font-semibold">{lang === 'ar' ? 'المظاهر الفنية: ' : 'Visual Notes: '}</span>
            {match.notes}
          </p>

          {/* Engagement stats */}
          {match.engagement && (
            <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
              {match.engagement.likes !== undefined && (
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-rose-400" />
                  {match.engagement.likes.toLocaleString()}
                </span>
              )}
              {match.engagement.retweets !== undefined && (
                <span className="flex items-center gap-1">
                  <Repeat className="w-3 h-3 text-emerald-400" />
                  {match.engagement.retweets.toLocaleString()}
                </span>
              )}
              {match.engagement.comments !== undefined && (
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-3 h-3 text-sky-400" />
                  {match.engagement.comments.toLocaleString()}
                </span>
              )}
              {match.engagement.shares !== undefined && (
                <span className="flex items-center gap-1">
                  <Share2 className="w-3 h-3 text-purple-400" />
                  {match.engagement.shares.toLocaleString()}
                </span>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Action Footer Buttons */}
      <div className="p-4 pt-0 grid grid-cols-2 gap-2 mt-2">
        <button
          onClick={() => onCompare(match)}
          className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center justify-center gap-1.5 transition"
        >
          <Eye className="w-3.5 h-3.5 text-indigo-400" />
          <span>{t.compareBtn}</span>
        </button>

        <a
          href={match.postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 bg-indigo-950 hover:bg-indigo-900 text-indigo-200 text-xs font-semibold rounded-xl border border-indigo-800/80 flex items-center justify-center gap-1.5 transition"
        >
          <span>{t.viewPost}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

    </div>
  );
};
