import React, { useState, useRef } from 'react';
import { Upload, Link as LinkIcon, Image as ImageIcon, Sparkles, AlertCircle, X, RefreshCw } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../lib/translations';
import { SAMPLE_IMAGES, SampleImage } from '../data/samples';

interface ImageUploaderProps {
  lang: Language;
  onSearch: (imageData: string, isUrl: boolean) => void;
  isLoading: boolean;
}

// Client-side image optimization helper (downscales huge images for fast processing)
const processImageFile = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) {
        reject(new Error('Failed to read image file'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1600;
        let width = img.width;
        let height = img.height;

        // If dimensions and file size are already small, use original dataUrl
        if (width <= MAX_DIM && height <= MAX_DIM && file.size < 2 * 1024 * 1024) {
          resolve(dataUrl);
          return;
        }

        // Scale proportionally
        if (width > height) {
          if (width > MAX_DIM) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          }
        } else {
          if (height > MAX_DIM) {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
        resolve(compressedDataUrl);
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({ lang, onSearch, isLoading }) => {
  const t = translations[lang];
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isUrl, setIsUrl] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg(
        lang === 'ar'
          ? 'الرجاء اختيار ملف صورة صالحة (PNG, JPG, WebP)'
          : 'Please select a valid image file (PNG, JPG, WebP)'
      );
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg(
        lang === 'ar'
          ? 'حجم الصورة يتجاوز الحد الأقصى (25 ميجابايت)'
          : 'Image size exceeds maximum limit of 25MB'
      );
      return;
    }

    setErrorMsg(null);
    setIsProcessing(true);

    try {
      const processedDataUrl = await processImageFile(file);
      setSelectedImage(processedDataUrl);
      setIsUrl(false);
      setIsProcessing(false);

      // AUTOMATICALLY TRIGGER UPLOAD AND SEARCH
      onSearch(processedDataUrl, false);
    } catch (err) {
      console.error('Image processing error:', err);
      setIsProcessing(false);
      setErrorMsg(
        lang === 'ar'
          ? 'حدث خطأ أثناء معالجة الصورة. حاول مرة أخرى.'
          : 'Error processing image. Please try again.'
      );
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setErrorMsg(null);
    setSelectedImage(trimmed);
    setIsUrl(true);

    // AUTOMATICALLY TRIGGER UPLOAD AND SEARCH
    onSearch(trimmed, true);
  };

  const handleSampleClick = (sample: SampleImage) => {
    setErrorMsg(null);
    setSelectedImage(sample.url);
    setIsUrl(true);

    // AUTOMATICALLY TRIGGER UPLOAD AND SEARCH
    onSearch(sample.url, true);
  };

  const handleManualSearchTrigger = () => {
    if (!selectedImage) return;
    onSearch(selectedImage, isUrl);
  };

  const handleClearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImage(null);
    setIsUrl(false);
    setUrlInput('');
    setErrorMsg(null);
  };

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
      {/* Header Title */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-slate-100 mb-1 flex items-center justify-center gap-2">
          <Upload className="w-5 h-5 text-indigo-400" />
          {t.uploadTitle}
        </h2>
        <p className="text-sm text-slate-400">{t.uploadSubtitle}</p>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 bg-red-900/40 border border-red-700/60 rounded-xl text-red-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Upload Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Dropzone & Preview */}
        <div className="lg:col-span-7">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative min-h-[260px] rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
              dragActive
                ? 'border-indigo-400 bg-indigo-950/40 scale-[0.99]'
                : selectedImage
                ? 'border-indigo-500/50 bg-slate-800/60'
                : 'border-slate-700 bg-slate-850/50 hover:border-slate-600 hover:bg-slate-800/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onClick={(e) => {
                (e.target as HTMLInputElement).value = '';
              }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileSelect(file);
              }}
            />

            {isProcessing ? (
              <div className="flex flex-col items-center justify-center space-y-3 py-8">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                <p className="text-xs font-medium text-slate-300">
                  {lang === 'ar' ? 'جاري تجهيز وقراءة الصورة...' : 'Preparing image...'}
                </p>
              </div>
            ) : selectedImage ? (
              <div className="relative w-full h-full min-h-[220px] flex flex-col items-center justify-center group">
                {/* Clear Button overlay */}
                <button
                  type="button"
                  onClick={handleClearImage}
                  title={lang === 'ar' ? 'إزالة الصورة' : 'Remove image'}
                  className="absolute top-0 right-0 z-10 p-1.5 bg-slate-950/80 hover:bg-red-900/80 text-slate-300 hover:text-white rounded-full border border-slate-700 transition"
                >
                  <X className="w-4 h-4" />
                </button>

                <img
                  src={selectedImage}
                  alt="Uploaded target"
                  className="max-h-52 max-w-full object-contain rounded-xl shadow-md border border-slate-700"
                  onError={() => {
                    setErrorMsg(
                      lang === 'ar'
                        ? 'تعذّر تحميل الصورة من الرابط، جرب رفع الصورة كملف.'
                        : 'Failed to load image from URL, try uploading file directly.'
                    );
                  }}
                />
                <div className="mt-3 text-xs text-indigo-300 font-medium flex items-center gap-1.5 bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-800/60">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'ar' ? 'انقر لتغيير الصورة المحددة' : 'Click to change selected image'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-indigo-900/40 border border-indigo-700/50 flex items-center justify-center text-indigo-400 mx-auto shadow-inner">
                  <Upload className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">{t.dropHere}</p>
                  <p className="text-xs text-slate-400 mt-1">{t.browseFiles}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* URL Input & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          {/* URL Form */}
          <form onSubmit={handleUrlSubmit} className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <LinkIcon className="w-3.5 h-3.5 text-indigo-400" />
              {lang === 'ar' ? 'أو ألصق رابط صورة مباشر' : 'Or paste a direct Image URL'}
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder={t.pasteUrlPlaceholder}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={!urlInput.trim() || isLoading}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition shrink-0 disabled:opacity-50"
              >
                {lang === 'ar' ? 'اعتماد وبحث' : 'Apply & Search'}
              </button>
            </div>
          </form>

          {/* Action Search Button */}
          <button
            onClick={handleManualSearchTrigger}
            disabled={!selectedImage || isLoading || isProcessing}
            className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all transform active:scale-[0.98] ${
              selectedImage && !isLoading && !isProcessing
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            {isLoading || isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>
                  {lang === 'ar'
                    ? 'جاري الفحص والبحث الشامل...'
                    : 'Searching Social Networks...'}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{t.searchBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preset Samples */}
      <div className="mt-6 pt-5 border-t border-slate-800/80">
        <p className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
          {t.trySamples}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => handleSampleClick(sample)}
              className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-indigo-500/60 hover:bg-slate-800/60 transition text-left rtl:text-right group"
            >
              <img
                src={sample.url}
                alt={lang === 'ar' ? sample.nameAr : sample.nameEn}
                className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-700 group-hover:scale-105 transition"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">
                  {lang === 'ar' ? sample.nameAr : sample.nameEn}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {lang === 'ar' ? sample.categoryAr : sample.categoryEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
