import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Play,
  Image as ImageIcon,
  X,
  Rss,
  Tag,
  ArrowUpRight
} from 'lucide-react';
import { getYouTubeThumbnailUrl, getYouTubeEmbedUrl } from '../utils/youtube';

export default function HomeFeedSection({ feed = [], sectionConfig = {} }) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const scrollContainerRef = useRef(null);

  const badge = sectionConfig.badge || 'Activity & Updates';
  const title = sectionConfig.title || 'Feed';
  const subtitle =
    sectionConfig.subtitle ||
    'Updates on data analytics learning, research insights, technical experiments, ongoing projects, and milestones.';

  // Lock background scroll and handle Escape key when modal is open
  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  const openModal = (item) => {
    setActiveImageIdx(0);
    setSelectedItem(item);
  };

  const scrollByAmount = (direction) => {
    if (!scrollContainerRef.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollContainerRef.current.scrollBy({
      left: direction * 360,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="home-feed-heading">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 mb-2 font-mono">
            <Rss className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>
          <h2
            id="home-feed-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* Horizontal Scroll Navigation Controls (Desktop/Tablet) */}
        {feed.length > 0 && (
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-500/40 transition-colors shadow-sm"
              aria-label="Scroll feed left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-500/40 transition-colors shadow-sm"
              aria-label="Scroll feed right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {feed.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-10 text-center">
          <Rss className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            No Feed Updates Published Yet
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            Updates on analytical experiments, ongoing projects, and technical research will appear here as they are published.
          </p>
        </div>
      ) : (
        /* Horizontal Scrollable Feed Track */
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto"
          role="region"
          aria-label="Activity and technical updates feed"
        >
          {feed.map((item) => {
            const firstImage = Array.isArray(item.images) && item.images.length > 0 ? item.images[0] : null;
            const ytThumb = item.youtubeId ? getYouTubeThumbnailUrl(item.youtubeId) : null;
            const previewImage = firstImage?.url || ytThumb;
            const previewAlt = firstImage?.alt || item.title || 'Feed update preview';
            const previewText = item.shortDescription || item.content || '';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openModal(item)}
                className="group text-left flex flex-col justify-between min-w-[290px] sm:min-w-[340px] max-w-[340px] snap-start flex-shrink-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-brand-500/50 dark:hover:border-brand-500/50 hover:shadow-lg transition-all duration-200 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <div className="w-full">
                  {/* Optional Media Thumbnail */}
                  {previewImage && (
                    <div className="relative aspect-video w-full bg-slate-950 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                      <img
                        src={previewImage}
                        alt={previewAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transform-none"
                      />
                      {/* Video Indicator */}
                      {item.youtubeId && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                          <span className="w-11 h-11 rounded-full bg-black/75 text-white flex items-center justify-center border border-white/25 shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                      )}
                      {/* Multi-image Badge */}
                      {Array.isArray(item.images) && item.images.length > 1 && (
                        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-black/75 text-white border border-white/15 inline-flex items-center gap-1">
                          <ImageIcon className="w-3 h-3" />
                          <span>{item.images.length}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      {item.category && (
                        <span className="px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200/80 dark:border-brand-800/60 font-semibold truncate">
                          {item.category}
                        </span>
                      )}
                      {item.publishedAt && (
                        <span className="text-slate-400 flex items-center gap-1 flex-shrink-0">
                          <Calendar className="w-3 h-3" />
                          {item.publishedAt}
                        </span>
                      )}
                    </div>

                    {item.title && (
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                    )}

                    {previewText && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {previewText}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="w-full px-5 pb-4 pt-2 flex items-center justify-between text-xs font-semibold text-brand-600 dark:text-brand-400">
                  <span>Open Update</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* FEED ITEM DETAIL OVERLAY / MODAL */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="feed-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl text-left"
          >
            {/* Modal Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {selectedItem.category && (
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 font-semibold">
                    {selectedItem.category}
                  </span>
                )}
                {selectedItem.publishedAt && (
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedItem.publishedAt}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close feed overlay"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {selectedItem.title && (
                <h3
                  id="feed-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                >
                  {selectedItem.title}
                </h3>
              )}

              {/* Embedded YouTube Video (if present) */}
              {selectedItem.youtubeId && (
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-inner">
                  <iframe
                    src={getYouTubeEmbedUrl(selectedItem.youtubeId)}
                    title={selectedItem.title || 'YouTube Video'}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              )}

              {/* Image Gallery (if present) */}
              {Array.isArray(selectedItem.images) && selectedItem.images.length > 0 && (
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center">
                    <img
                      src={selectedItem.images[activeImageIdx]?.url}
                      alt={
                        selectedItem.images[activeImageIdx]?.alt ||
                        selectedItem.title ||
                        'Feed media'
                      }
                      className="max-h-[460px] w-auto max-w-full object-contain"
                    />
                    {selectedItem.images[activeImageIdx]?.caption && (
                      <p className="w-full px-4 py-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
                        {selectedItem.images[activeImageIdx].caption}
                      </p>
                    )}
                  </div>

                  {/* Thumbnail Strip for Multi-Image Gallery */}
                  {selectedItem.images.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {selectedItem.images.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          className={`w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 bg-slate-950 transition-all ${
                            activeImageIdx === idx
                              ? 'border-brand-500 ring-2 ring-brand-500/30'
                              : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
                          }`}
                          aria-label={`View image ${idx + 1}`}
                        >
                          <img
                            src={img.url}
                            alt={img.alt || `Thumbnail ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Long-form Text Content */}
              {(selectedItem.content || selectedItem.shortDescription) && (
                <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {selectedItem.content || selectedItem.shortDescription}
                </div>
              )}

              {/* Tags */}
              {Array.isArray(selectedItem.tags) && selectedItem.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
