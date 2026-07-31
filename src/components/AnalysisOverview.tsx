import React from 'react';
import { ShieldCheck, Cpu, Tag, Palette, Calendar, FileText, Sparkles, AlertTriangle } from 'lucide-react';
import { ImageAnalysis, Language } from '../types';
import { translations } from '../lib/translations';

interface AnalysisOverviewProps {
  analysis: ImageAnalysis;
  lang: Language;
}

export const AnalysisOverview: React.FC<AnalysisOverviewProps> = ({ analysis, lang }) => {
  const t = translations[lang];

  const getStatusBadgeClass = (status: ImageAnalysis['authenticityStatus']) => {
    switch (status) {
      case 'Original Likely':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60';
      case 'Edited/Filtered':
        return 'bg-amber-950/80 text-amber-300 border-amber-700/60';
      case 'Contains Watermark':
        return 'bg-purple-950/80 text-purple-300 border-purple-700/60';
      case 'AI Generated Candidate':
        return 'bg-sky-950/80 text-sky-300 border-sky-700/60';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-950 border border-indigo-700/60 flex items-center justify-center text-indigo-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100">{t.visualFingerprintTitle}</h3>
            <p className="text-[11px] text-slate-400 font-mono">
              HASH: <span className="text-indigo-300">{analysis.perceptualHash}</span> • {analysis.aspectRatio}
            </p>
          </div>
        </div>

        {/* Authenticity Status Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${getStatusBadgeClass(analysis.authenticityStatus)}`}>
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{analysis.authenticityStatus}</span>
        </div>
      </div>

      {/* Summary statement */}
      <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800 leading-relaxed">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 inline-block mr-1 ml-1" />
        {analysis.summaryText}
      </p>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
        
        {/* Primary Subject */}
        <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
            <Tag className="w-3 h-3 text-indigo-400" />
            {t.primarySubject}
          </span>
          <p className="text-xs font-semibold text-slate-200 line-clamp-2">
            {analysis.primarySubject}
          </p>
        </div>

        {/* Dominant Palette */}
        <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
            <Palette className="w-3 h-3 text-pink-400" />
            {t.dominantColors}
          </span>
          <div className="flex items-center gap-1.5 pt-1">
            {analysis.dominantColors?.map((color, idx) => (
              <div
                key={idx}
                className="w-5 h-5 rounded-full border border-slate-700 shadow-sm transition transform hover:scale-110"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        {/* Origin Date Estimate */}
        <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-emerald-400" />
            {t.estimatedOrigin}
          </span>
          <p className="text-xs font-semibold text-slate-200">
            {analysis.estimatedOriginDate || (lang === 'ar' ? 'غير محدد' : 'Unknown')}
          </p>
        </div>

        {/* OCR Text if present */}
        <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
            <FileText className="w-3 h-3 text-amber-400" />
            {t.ocrText}
          </span>
          <p className="text-xs text-slate-300 font-mono truncate">
            {analysis.ocrText ? `"${analysis.ocrText}"` : (lang === 'ar' ? 'لا يوجد نص مكتشف' : 'No text detected')}
          </p>
        </div>

      </div>

      {/* Tags Badges */}
      {analysis.detectedObjects && analysis.detectedObjects.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-medium text-slate-400 mr-1">{t.detectedObjects}:</span>
          {analysis.detectedObjects.map((obj, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/70 text-[11px]"
            >
              #{obj}
            </span>
          ))}
        </div>
      )}

    </div>
  );
};
