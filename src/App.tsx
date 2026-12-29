import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Globe,
  Grid,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { Lang, SLIDES_META, UI_STRINGS } from './data/presentationData';
import { TranscriptModal } from './components/TranscriptModal';
import {
  Slide1Cover,
  Slide2Motivation,
  Slide3Anatomy,
  Slide4StudyDesign,
  Slide5RQ1,
} from './components/slides/SlidesPart1';
import {
  Slide6RQ2,
  Slide7RQ3,
  Slide8Paradox,
  Slide9Implications,
  Slide10Conclusions,
} from './components/slides/SlidesPart2';

const SECTION_START_SLIDE: Record<'overview' | 'method' | 'results' | 'insights', number> = {
  overview: 0,
  method: 2,
  results: 4,
  insights: 7,
};

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [lang, setLang] = useState<Lang>('en');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const totalSlides = SLIDES_META.length;
  const currentMeta = SLIDES_META[slideIndex];
  const isFa = lang === 'fa';

  // Sync HTML lang, dir, and dark class
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Listen to fullscreen state changes
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (clamped === slideIndex) return;
      setDirection(clamped > slideIndex ? 1 : -1);
      setSlideIndex(clamped);
    },
    [slideIndex, totalSlides]
  );

  const nextSlide = useCallback(() => goToSlide(slideIndex + 1), [goToSlide, slideIndex]);
  const prevSlide = useCallback(() => goToSlide(slideIndex - 1), [goToSlide, slideIndex]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'fa' : 'en'));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleDownloadZip = useCallback(async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      const response = await fetch('/api/download-zip');
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/zip')) {
        throw new Error('Archive endpoint unavailable');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'dependency-network-slides.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setDownloadError(UI_STRINGS.controls.downloadError[lang]);
      setTimeout(() => setDownloadError(null), 4000);
    } finally {
      setIsDownloading(false);
    }
  }, [isDownloading, lang]);

  // Keyboard shortcuts for classroom presenting
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
        setShowTranscript(false);
        return;
      }
      if (showOverview || showTranscript) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isFa) prevSlide();
        else nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isFa) nextSlide();
        else prevSlide();
      } else if (e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key.toLowerCase() === 'l') {
        toggleLanguage();
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'o') {
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 't') {
        setShowTranscript((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFa, nextSlide, prevSlide, showOverview, showTranscript, toggleLanguage]);

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return <Slide1Cover lang={lang} onStart={nextSlide} />;
      case 1:
        return <Slide2Motivation lang={lang} />;
      case 2:
        return <Slide3Anatomy lang={lang} />;
      case 3:
        return <Slide4StudyDesign lang={lang} />;
      case 4:
        return <Slide5RQ1 lang={lang} />;
      case 5:
        return <Slide6RQ2 lang={lang} />;
      case 6:
        return <Slide7RQ3 lang={lang} />;
      case 7:
        return <Slide8Paradox lang={lang} />;
      case 8:
        return <Slide9Implications lang={lang} />;
      case 9:
        return <Slide10Conclusions lang={lang} />;
      default:
        return null;
    }
  };

  const slideOffset = isFa ? -direction * 28 : direction * 28;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-sky-700 dark:hover:text-sky-400 transition-colors"
          >
            {UI_STRINGS.brand[lang]}
          </button>

          {/* Zone 2: 4 Clean Single-Line Section Jump Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Presentation sections">
            {(['overview', 'method', 'results', 'insights'] as const).map((sec) => {
              const active = currentMeta.section === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => goToSlide(SECTION_START_SLIDE[sec])}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-sky-600 dark:border-sky-400 text-slate-900 dark:text-white'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {UI_STRINGS.sections[sec][lang]}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action — Download Code + Docker ZIP */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={UI_STRINGS.controls.downloadZip[lang]}
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>
                {isDownloading ? UI_STRINGS.controls.downloading[lang] : UI_STRINGS.controls.downloadZip[lang]}
              </span>
            </button>
          </div>
        </div>
        {downloadError && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-2 text-xs text-red-600 dark:text-red-400 text-end">
            {downloadError}
          </div>
        )}
      </header>

      {/* Main Slide Canvas */}
      <main className="flex-1 flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 overflow-x-hidden">
        {/* Slide Header (Slides 2..10) */}
        {slideIndex > 0 && (
          <div className="mb-4 sm:mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="font-mono-data font-semibold text-sky-700 dark:text-sky-400 tabular-nums">
                  {String(currentMeta.id).padStart(2, '0')} / {totalSlides}
                </span>
                <span aria-hidden="true">·</span>
                <span>{UI_STRINGS.sections[currentMeta.section][lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{currentMeta.shortTitle[lang]}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                {currentMeta.title[lang]}
              </h2>
            </div>
          </div>
        )}

        {/* Animated Slide Body */}
        <div className="flex-1 flex flex-col min-h-[480px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${slideIndex}-${lang}`}
              initial={{ opacity: 0, x: slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -slideOffset }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Collapsible Presenter Notes Drawer */}
        <AnimatePresence>
          {showNotes && (
            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  {UI_STRINGS.controls.notes[lang]} · {currentMeta.shortTitle[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotes(false)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                  aria-label={UI_STRINGS.controls.close[lang]}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentMeta.speakerNotes[lang]}
              </p>
            </motion.aside>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Presentation Control Bar */}
      <footer className="sticky bottom-0 z-20 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Slide Progress Strip */}
          <div className="flex items-center gap-3">
            <span className="font-mono-data text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
              {String(slideIndex + 1).padStart(2, '0')} / {totalSlides}
            </span>
            <div className="hidden sm:flex items-center gap-1" role="tablist" aria-label="Slide selector">
              {SLIDES_META.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  title={`${s.id}. ${s.shortTitle[lang]}`}
                  aria-label={`Slide ${s.id}: ${s.shortTitle[lang]}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? 'w-6 bg-sky-600 dark:bg-sky-400'
                      : idx < slideIndex
                      ? 'w-2.5 bg-slate-400 dark:bg-slate-600 hover:bg-slate-500'
                      : 'w-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Primary Navigation Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              disabled={slideIndex === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isFa ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{UI_STRINGS.controls.prev[lang]}</span>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              disabled={slideIndex === totalSlides - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 text-xs font-semibold hover:bg-sky-700 dark:hover:bg-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{UI_STRINGS.controls.next[lang]}</span>
              {isFa ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Presenter Utility Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Toggle language between English and Persian"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'فارسی' : 'English'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowTranscript(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={UI_STRINGS.controls.transcriptPdf[lang]}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{UI_STRINGS.controls.transcriptPdf[lang]}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                showNotes
                  ? 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
              title={UI_STRINGS.controls.notes[lang]}
              aria-label={UI_STRINGS.controls.notes[lang]}
            >
              <FileText className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={UI_STRINGS.controls.overview[lang]}
              aria-label={UI_STRINGS.controls.overview[lang]}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={isDark ? UI_STRINGS.controls.lightMode[lang] : UI_STRINGS.controls.darkMode[lang]}
              aria-label="Toggle color theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={isFullscreen ? UI_STRINGS.controls.exitFullscreen[lang] : UI_STRINGS.controls.fullscreen[lang]}
              aria-label="Toggle fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </footer>

      {/* Slide Overview Grid Modal */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setShowOverview(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {UI_STRINGS.controls.overview[lang]}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {UI_STRINGS.controls.shortcuts[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label={UI_STRINGS.controls.close[lang]}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {SLIDES_META.map((slide, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        goToSlide(idx);
                        setShowOverview(false);
                      }}
                      className={`p-3.5 rounded-lg border text-start flex flex-col justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 ring-1 ring-sky-500'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono-data text-slate-500 dark:text-slate-400">
                        <span className="font-bold text-sky-700 dark:text-sky-400">
                          {String(slide.id).padStart(2, '0')}
                        </span>
                        <span>{UI_STRINGS.sections[slide.section][lang]}</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                        {slide.shortTitle[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-by-Slide Transcript & PDF Export Modal */}
      <AnimatePresence>
        {showTranscript && (
          <TranscriptModal
            lang={lang}
            onClose={() => setShowTranscript(false)}
            onJumpToSlide={(idx) => goToSlide(idx)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
