import React, { useState } from 'react';
import { Download, Copy, Check, ExternalLink, Globe, Sparkles } from 'lucide-react';
import { SocialMatch, ImageAnalysis, Language } from '../types';
import { translations } from '../lib/translations';

interface ReportSummaryProps {
  analysis: ImageAnalysis | null;
  matches: SocialMatch[];
  groundingSources?: Array<{ title: string; url: string }>;
  lang: Language;
}

export const ReportSummary: React.FC<ReportSummaryProps> = ({
  analysis,
  matches,
  groundingSources,
  lang,
}) => {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);

  const handleCopyLinks = () => {
    const urls = matches.map((m) => `${m.platform}: ${m.postUrl}`).join('\n');
    navigator.clipboard.writeText(urls);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      analysis,
      totalMatchesCount: matches.length,
      matches,
      groundingSources,
    };
    const jsonStr = JSON.stringify(reportData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `social-media-image-search-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
      
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {t.exportReport}
        </h3>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLinks}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{copied ? t.copied : t.copyAllLinks}</span>
          </button>

          <button
            onClick={handleDownloadReport}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow transition flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.exportReport}</span>
          </button>
        </div>
      </div>

      {/* Grounded Web Sources if present */}
      {groundingSources && groundingSources.length > 0 && (
        <div className="space-y-2 pt-1">
          <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            {t.groundingSourcesTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {groundingSources.map((source, idx) => (
              <a
                key={idx}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-950/80 border border-slate-800 hover:border-indigo-500/60 rounded-xl text-xs text-slate-300 flex items-center justify-between group transition"
              >
                <span className="truncate pr-2 font-medium">{source.title}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
