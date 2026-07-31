import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, ArrowLeftRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SocialMatch, Language } from '../types';
import { translations } from '../lib/translations';

interface ComparisonModalProps {
  originalImage: string;
  matchedItem: SocialMatch | null;
  lang: Language;
  onClose: () => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({
  originalImage,
  matchedItem,
  lang,
  onClose,
}) => {
  const t = translations[lang];
  const [isDeepComparing, setIsDeepComparing] = useState(false);
  const [deepResult, setDeepResult] = useState<any | null>(null);

  if (!matchedItem) return null;

  const handleRunDeepComparison = async () => {
    setIsDeepComparing(true);
    try {
      const res = await fetch('/api/compare-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalImage,
          targetImage: matchedItem.imageUrl,
        }),
      });
      const data = await res.json();
      setDeepResult(data);
    } catch (e) {
      console.error('Comparison error:', e);
    } finally {
      setIsDeepComparing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-950 border border-indigo-700/60 flex items-center justify-center text-indigo-400">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">{t.sideBySideTitle}</h3>
              <p className="text-xs text-slate-400">
                {matchedItem.platform} • {matchedItem.authorHandle} ({matchedItem.similarityScore}% Match)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Side by Side Image Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Original Uploaded Image */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col items-center">
              <span className="text-xs font-bold text-slate-300 bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
                {t.originalUpload}
              </span>
              <div className="w-full h-64 flex items-center justify-center overflow-hidden rounded-lg bg-slate-900/50">
                <img
                  src={originalImage}
                  alt="Original"
                  className="max-h-full max-w-full object-contain rounded"
                />
              </div>
            </div>

            {/* Matched Image */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col items-center">
              <span className="text-xs font-bold text-indigo-300 bg-indigo-950 px-3 py-1 rounded-full border border-indigo-800">
                {t.matchedResult} ({matchedItem.similarityScore}%)
              </span>
              <div className="w-full h-64 flex items-center justify-center overflow-hidden rounded-lg bg-slate-900/50">
                <img
                  src={matchedItem.imageUrl}
                  alt="Matched Result"
                  className="max-h-full max-w-full object-contain rounded"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80';
                  }}
                />
              </div>
            </div>

          </div>

          {/* AI Forensic Differences Breakdown */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                {t.cropDiff} & {t.colorDiff}
              </h4>
              <button
                onClick={handleRunDeepComparison}
                disabled={isDeepComparing}
                className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow transition flex items-center gap-1.5"
              >
                {isDeepComparing ? (
                  <>
                    <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{lang === 'ar' ? 'جاري الفحص المجهري...' : 'Analyzing Pixels...'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'تشغيل فحص الفروقات المجهري' : 'Run Pixel-Level AI Scan'}</span>
                  </>
                )}
              </button>
            </div>

            {deepResult ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  <span className="font-bold text-indigo-300 block mb-1">{t.cropDiff}:</span>
                  <p className="text-slate-300">{deepResult.cropDifference}</p>
                </div>
                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  <span className="font-bold text-pink-300 block mb-1">{t.colorDiff}:</span>
                  <p className="text-slate-300">{deepResult.colorLightingDifferences}</p>
                </div>
                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  <span className="font-bold text-amber-300 block mb-1">{t.textWatermarkDiff}:</span>
                  <p className="text-slate-300">{deepResult.addedTextOrWatermarks}</p>
                </div>
                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  <span className="font-bold text-emerald-300 block mb-1">{t.verdict}:</span>
                  <p className="text-slate-300">{deepResult.verdict}</p>
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-slate-800/60 leading-relaxed">
                <p className="font-medium text-slate-200 mb-1">
                  {lang === 'ar' ? 'تحليل المظاهر المسجلة: ' : 'Recorded Visual Inspection Notes: '}
                </p>
                <p className="text-slate-400">{matchedItem.notes}</p>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <a
            href={matchedItem.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow transition"
          >
            {t.viewPost}
          </a>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition"
          >
            {t.close}
          </button>
        </div>

      </div>
    </div>
  );
};
