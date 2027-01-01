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
import { Lang, SLIDES_META, UI_STRINGS } from './data/deck';
import { TranscriptModal } from './components/TranscriptModal';
import { Cover, Workflow, Questions, Related } from './components/slides/Study';
import { CodeMetrics, NetworkMetrics, Combined } from './components/slides/Networks';
import { Tasks, Contexts, Evaluation, Experiment, DataRows, Algorithms } from './components/slides/Methods';
import { Analysis } from './components/slides/Analysis';
import { Answers } from './components/slides/Findings';

const slides = [
  Cover, Workflow, Questions, Related, CodeMetrics, NetworkMetrics, Combined,
  Tasks, Contexts, Evaluation, Experiment, DataRows, Algorithms, Analysis, Answers,
];

function SlideBody({ index, lang, onStart }: { index: number; lang: Lang; onStart: () => void }) {
  const Slide = slides[index];
  const meta = SLIDES_META[index];
  return <>
    {index > 0 && <>
      <div className="folio"><span>{meta.shortTitle[lang]}</span><bdi dir="ltr">{meta.source}</bdi></div>
      <h2 className="font-display">{meta.title[lang]}</h2>
    </>}
    <Slide lang={lang} onStart={onStart} />
  </>;
}

const printLang = new URLSearchParams(location.search).get('print');

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [lang, setLang] = useState<Lang>(printLang === 'en' ? 'en' : 'fa');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const totalSlides = slides.length;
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
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        setShowOverview(false);
        setShowNotes(false);
        setShowTranscript(false);
        return;
      }
      if (showOverview || showTranscript || e.altKey || e.ctrlKey || e.metaKey) return;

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


  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slideIndex]);

  if (printLang === 'en' || printLang === 'fa') {
    return <main className="print-deck">
      {SLIDES_META.map((meta, index) => <article key={meta.id} className="slide">
        <SlideBody index={index} lang={lang} onStart={nextSlide} />
        <small dir="ltr">Gong et al. · IEEE TSE · 10.1109/TSE.2021.3131950 &nbsp; / &nbsp; {meta.id} of {totalSlides}</small>
      </article>)}
    </main>;
  }

  const slideOffset = isFa ? -direction * 28 : direction * 28;

  return (
    <div className="viewer min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-950/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-2">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
          >
            <svg className="inline-block me-2" width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4 5L12 12 4 19M12 12L20 5V19Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
              {[[4,5],[4,19],[12,12],[20,5],[20,19]].map(([x,y]) => <circle key={x+'-'+y} cx={x} cy={y} r={x===12?3.5:2.5} />)}
            </svg>{UI_STRINGS.brand[lang]}
          </button>

          {/* Zone 2: 4 Clean Single-Line Section Jump Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium" aria-label="Presentation sections">
            {(['overview', 'method', 'results', 'insights'] as const).map((sec) => {
              const active = currentMeta.section === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => goToSlide(SLIDES_META.findIndex(slide => slide.section === sec))}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-slate-900 dark:border-slate-100 text-slate-900 dark:text-white'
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
              <span className="hidden sm:inline">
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
      <main className="flex-1 flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 py-2.5 sm:py-4">
        {/* Animated Slide Body */}
        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={slideIndex}
              initial={{ opacity: 0, x: slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -slideOffset }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="slide"
            >
              {/* Slide Header (Slides 2..10) — now follows deck length */}
              <SlideBody index={slideIndex} lang={lang} onStart={nextSlide} />
            </motion.article>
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
                <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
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
      <footer className="sticky bottom-0 z-20 bg-white dark:bg-slate-950/95 backdrop-blur border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-1 sm:gap-4">
          {/* Slide Progress Strip */}
          <div className="flex items-center gap-3">
            <span dir="ltr" className="font-mono-data text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
              {String(slideIndex + 1).padStart(2, '0')} / {totalSlides}
            </span>
            <div className="hidden lg:flex items-center gap-1" role="tablist" aria-label="Slide selector">
              {SLIDES_META.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  title={`${s.id}. ${s.shortTitle[lang]}`}
                  aria-label={`Slide ${s.id}: ${s.shortTitle[lang]}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? 'w-6 bg-slate-900 dark:bg-white'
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
              <span className="sr-only md:not-sr-only">{UI_STRINGS.controls.prev[lang]}</span>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              disabled={slideIndex === totalSlides - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold hover:bg-slate-700 dark:hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="sr-only md:not-sr-only">{UI_STRINGS.controls.next[lang]}</span>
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
              <span className="hidden sm:inline">{lang === 'en' ? 'فارسی' : 'English'}</span>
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
                  ? 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300'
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
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 ring-1 ring-teal-500'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono-data text-slate-500 dark:text-slate-400">
                        <span className="font-bold text-teal-700 dark:text-teal-400">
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
