import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisOverview } from './components/AnalysisOverview';
import { FilterAndSortBar } from './components/FilterAndSortBar';
import { ResultCard } from './components/ResultCard';
import { ComparisonModal } from './components/ComparisonModal';
import { ReportSummary } from './components/ReportSummary';
import { Language, Platform, MatchType, SortByOption, ImageAnalysis, SocialMatch } from './types';
import { translations } from './lib/translations';
import { Sparkles, Image as ImageIcon, AlertCircle } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [matches, setMatches] = useState<SocialMatch[]>([]);
  const [groundingSources, setGroundingSources] = useState<Array<{ title: string; url: string }>>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Filters and Sorting
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'ALL'>('ALL');
  const [selectedType, setSelectedType] = useState<MatchType | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<SortByOption>('score_desc');

  // Comparison Modal state
  const [activeCompareMatch, setActiveCompareMatch] = useState<SocialMatch | null>(null);

  const t = translations[lang];

  // Handle Search Trigger
  const handleSearch = async (imageData: string, isUrl: boolean) => {
    setUploadedImage(imageData);
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageData,
          isUrl,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const data = await res.json();
      setAnalysis(data.analysis || null);
      setMatches(data.matches || []);
      setGroundingSources(data.groundingSources || []);
    } catch (err: any) {
      console.error('Search error:', err);
      setErrorMessage(
        lang === 'ar'
          ? 'حدث خطأ أثناء البحث في مواقع التواصل. الرجاء المحاولة مرة أخرى.'
          : 'Failed to search social platforms. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUploadedImage(null);
    setAnalysis(null);
    setMatches([]);
    setGroundingSources([]);
    setErrorMessage(null);
  };

  // Filter and Sort Logic
  const filteredAndSortedMatches = useMemo(() => {
    let result = [...matches];

    // Filter by platform
    if (selectedPlatform !== 'ALL') {
      result = result.filter((m) => m.platform === selectedPlatform);
    }

    // Filter by match type
    if (selectedType !== 'ALL') {
      result = result.filter((m) => m.matchType === selectedType);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'score_desc') {
        return b.similarityScore - a.similarityScore;
      }
      if (sortBy === 'score_asc') {
        return a.similarityScore - b.similarityScore;
      }
      if (sortBy === 'engagement_desc') {
        const engA = (a.engagement?.likes || 0) + (a.engagement?.retweets || 0) + (a.engagement?.shares || 0);
        const engB = (b.engagement?.likes || 0) + (b.engagement?.retweets || 0) + (b.engagement?.shares || 0);
        return engB - engA;
      }
      if (sortBy === 'date_oldest') {
        if (a.isOriginalSourceCandidate) return -1;
        if (b.isOriginalSourceCandidate) return 1;
        return new Date(a.dateFound).getTime() - new Date(b.dateFound).getTime();
      }
      if (sortBy === 'date_newest') {
        return new Date(b.dateFound).getTime() - new Date(a.dateFound).getTime();
      }
      return 0;
    });

    return result;
  }, [matches, selectedPlatform, selectedType, sortBy]);

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-16"
    >
      {/* Header */}
      <Header
        lang={lang}
        setLang={setLang}
        onReset={handleReset}
        hasActiveImage={!!uploadedImage}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-8">
        
        {/* Upload Section */}
        <section>
          <ImageUploader
            lang={lang}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </section>

        {/* Loading Spinner / State */}
        {isLoading && (
          <div className="bg-slate-900/90 border border-indigo-900/60 rounded-2xl p-8 text-center space-y-4 shadow-2xl backdrop-blur-md animate-pulse">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500 flex items-center justify-center text-indigo-400 mx-auto shadow-inner">
              <Sparkles className="w-6 h-6 animate-spin text-amber-300" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">{t.analyzingTitle}</h3>
              <p className="text-xs text-slate-400 max-w-lg mx-auto mt-1">{t.analyzingDesc}</p>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-4 bg-rose-950/80 border border-rose-800 rounded-2xl text-rose-200 text-xs flex items-center gap-3 shadow-lg">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span className="font-semibold">{errorMessage}</span>
          </div>
        )}

        {/* Results View */}
        {!isLoading && analysis && matches.length > 0 && (
          <div className="space-y-6">
            
            {/* Visual Forensic Analysis */}
            <AnalysisOverview analysis={analysis} lang={lang} />

            {/* Filter and Sort Controls */}
            <FilterAndSortBar
              lang={lang}
              selectedPlatform={selectedPlatform}
              setSelectedPlatform={setSelectedPlatform}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
              sortBy={sortBy}
              setSortBy={setSortBy}
              totalCount={filteredAndSortedMatches.length}
            />

            {/* Ranked Social Matches Grid */}
            {filteredAndSortedMatches.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedMatches.map((matchItem, index) => (
                  <ResultCard
                    key={matchItem.id || index}
                    match={matchItem}
                    lang={lang}
                    onCompare={(m) => setActiveCompareMatch(m)}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-400 text-sm">
                {t.noResults}
              </div>
            )}

            {/* Export & Grounding Summary */}
            <ReportSummary
              analysis={analysis}
              matches={matches}
              groundingSources={groundingSources}
              lang={lang}
            />

          </div>
        )}

      </main>

      {/* Comparison Modal */}
      {activeCompareMatch && uploadedImage && (
        <ComparisonModal
          originalImage={uploadedImage}
          matchedItem={activeCompareMatch}
          lang={lang}
          onClose={() => setActiveCompareMatch(null)}
        />
      )}

    </div>
  );
}
