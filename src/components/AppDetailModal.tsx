import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
  Play,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppLogo, ScreenshotImageCard } from '@/src/components/AppArtwork';
import {
  recordAppDownload,
  submitAppReview,
  subscribeToAppReviews,
} from '@/src/lib/firebaseService';
import {
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '@/src/lib/youtube';
import { AppItem, AppReview } from '@/src/types/portfolio';

interface AppDetailModalProps {
  app: AppItem;
  onClose: () => void;
}

function formatDate(timestamp: number): string {
  try {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Recent';
  }
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({ app, onClose }) => {
  const [reviews, setReviews] = useState<AppReview[]>([]);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  // Review form state (zero login required)
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [authorName, setAuthorName] = useState('');
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState<string | null>(null);
  const [reviewError, setReviewError] = useState<string | null>(null);

  // Screenshot lightbox & inline YouTube player state
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [playDemo, setPlayDemo] = useState(false);

  const demoVideoId = app.youtubeUrl ? extractYouTubeId(app.youtubeUrl) : null;

  useEffect(() => {
    const unsub = subscribeToAppReviews(app.id, app.sourceBackend, (list) => {
      setReviews(list);
    });
    return () => unsub();
  }, [app.id, app.sourceBackend]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxUrl) {
          setLightboxUrl(null);
        } else {
          onClose();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxUrl, onClose]);

  const handleDirectDownload = async () => {
    if (downloading) return;
    const cleanApkUrl = app.apkUrl.trim();
    if (!cleanApkUrl) {
      setDownloadError('No GitHub Release APK URL is attached to this listing yet.');
      return;
    }

    setDownloading(true);
    setDownloadError(null);
    setDownloadStatus(null);

    // Direct GitHub Release APK download without intermediate landing page
    const link = document.createElement('a');
    link.href = cleanApkUrl;
    link.setAttribute('download', `${app.title.replace(/\s+/g, '-').toLowerCase()}.apk`);
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();

    try {
      await recordAppDownload(app.id, app.sourceBackend);
      setDownloadStatus('Direct APK download started.');
    } catch {
      setDownloadStatus('Direct APK download started.');
    } finally {
      setDownloading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      setReviewError('Please write a short comment before submitting.');
      return;
    }

    setSubmittingReview(true);
    setReviewFeedback(null);
    setReviewError(null);

    try {
      await submitAppReview({
        appId: app.id,
        sourceBackend: app.sourceBackend,
        authorName,
        rating,
        comment,
      });

      setAuthorName('');
      setComment('');
      setRating(5);
      setReviewFeedback('Thank you! Your rating and comment have been posted live.');
    } catch {
      setReviewError(
        'Could not save review to Firebase. Please ensure public review rules are published in Firebase Console.'
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  const displayedRating = hoverRating ?? rating;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-detail-title"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-[#F7F8FA] overflow-y-auto"
    >
      {/* Sticky Detail Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] inline-flex items-center gap-2 px-3 -ml-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </button>

          <button
            type="button"
            onClick={handleDirectDownload}
            disabled={downloading || !app.apkUrl.trim()}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#01875F] hover:bg-[#01704F] disabled:opacity-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download APK</span>
          </button>
        </div>
      </div>

      {/* Main Play Store Detail Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Top App Summary Card */}
        <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            <AppLogo
              title={app.title}
              category={app.category}
              logoUrl={app.logoUrl}
              accentColor={app.accentColor}
              size="lg"
            />

            <div className="flex-1 min-w-0">
              <h1
                id="app-detail-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
              >
                {app.title}
              </h1>

              <p className="mt-1 text-sm font-medium text-[#01875F]">
                Rudra Kushwaha · Dhanbad, India
              </p>

              <p className="mt-2 text-sm sm:text-base text-slate-600">
                {app.shortTagline}
              </p>

              {/* Play Store Metric Strip */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">Rating</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-slate-900 flex items-center gap-1 tabular-nums">
                    <span>{app.ratingCount > 0 ? app.ratingAvg.toFixed(1) : '0.0'}</span>
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {app.ratingCount.toLocaleString()}{' '}
                    {app.ratingCount === 1 ? 'review' : 'reviews'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Downloads</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-slate-900 tabular-nums">
                    {app.downloads.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">GitHub Release APK</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">File Size</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                    {app.fileSize}
                  </p>
                  <p className="text-xs text-slate-500">{app.category}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Version</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                    {app.version}
                  </p>
                  <p className="text-xs text-slate-500">Android APK</p>
                </div>
              </div>

              {/* Primary Download Button */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={handleDirectDownload}
                  disabled={downloading || !app.apkUrl.trim()}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-semibold text-white bg-[#01875F] hover:bg-[#01704F] active:scale-[0.985] disabled:opacity-50 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {app.apkUrl.trim()
                      ? `Download APK (${app.fileSize})`
                      : 'APK URL Not Attached'}
                  </span>
                </button>

                {app.apkUrl.trim() && (
                  <a
                    href={app.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Direct Asset Link</span>
                  </a>
                )}
              </div>

              {downloadStatus && (
                <p
                  role="status"
                  className="mt-3 text-xs sm:text-sm font-medium text-[#01875F] flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{downloadStatus}</span>
                </p>
              )}

              {downloadError && (
                <p role="alert" className="mt-3 text-xs sm:text-sm font-medium text-red-600">
                  {downloadError}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Screenshots Gallery (ImgBB / External URLs) */}
        <section>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-4">
            Screenshots
          </h2>
          {app.screenshots.length > 0 ? (
            <div className="flex gap-4 overflow-x-auto gallery-scroll pb-2">
              {app.screenshots.map((shotUrl, idx) => (
                <ScreenshotImageCard
                  key={`${shotUrl}-${idx}`}
                  url={shotUrl}
                  alt={`${app.title} screenshot ${idx + 1}`}
                  onClick={() => setLightboxUrl(shotUrl)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 text-sm text-slate-500">
              No screenshots have been uploaded for this release yet.
            </div>
          )}
        </section>

        {/* About this App & Optional Demo Video */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                About this {app.category === 'Games' ? 'game' : 'app'}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
                {app.description}
              </p>
            </div>

            {app.whatsNew && (
              <div className="pt-5 border-t border-slate-100">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  What&apos;s new in v{app.version}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {app.whatsNew}
                </p>
              </div>
            )}
          </section>

          {/* Optional Linked YouTube Video / Demo */}
          <section className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Developer Info &amp; Demo
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Built by Rudra Kushwaha in Dhanbad, Jharkhand. Direct GitHub Release APK with zero account or sign-in required.
              </p>
            </div>

            {demoVideoId && app.youtubeUrl ? (
              <div className="mt-5">
                {playDemo ? (
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                    <iframe
                      src={getYouTubeEmbedUrl(demoVideoId, true)}
                      title={`${app.title} YouTube video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayDemo(true)}
                    className="group relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 cursor-pointer block"
                  >
                    <img
                      src={getYouTubeThumbnailUrl(demoVideoId)}
                      alt={`${app.title} video demo thumbnail`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end justify-between p-4">
                      <span className="text-xs font-medium text-white">
                        Play Video Demo
                      </span>
                      <span className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow">
                        <Play className="w-4 h-4 fill-slate-900 ml-0.5" />
                      </span>
                    </div>
                  </button>
                )}
                <a
                  href={app.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#01875F] hover:underline"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
                <p>Package format: Signed Android APK</p>
                <p>
                  Version: {app.version} · Size: {app.fileSize}
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Ratings & User Comments (Zero Login Required, Live Firebase) */}
        <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Ratings &amp; Reviews
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Rate this release and leave a comment — no sign-in required.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                {app.ratingCount > 0 ? app.ratingAvg.toFixed(1) : '0.0'}
              </span>
              <div className="text-xs text-slate-500">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`w-3.5 h-3.5 ${
                        app.ratingCount > 0 && n <= Math.round(app.ratingAvg)
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-0.5 tabular-nums">
                  {app.ratingCount.toLocaleString()}{' '}
                  {app.ratingCount === 1 ? 'rating' : 'ratings'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Review Submission Form */}
            <form onSubmit={handleSubmitReview} className="lg:col-span-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">
                  Your Star Rating
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(null)}
                      aria-label={`Rate ${starValue} out of 5 stars`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          starValue <= displayedRating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-medium text-slate-600 tabular-nums">
                    {displayedRating} / 5
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="visitor-name"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Your Name (optional)
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  maxLength={60}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Ankit Sharma"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#01875F] focus:ring-2 focus:ring-[#01875F]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="visitor-comment"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Comment
                </label>
                <textarea
                  id="visitor-comment"
                  rows={3}
                  maxLength={600}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share how this app runs on your phone..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#01875F] focus:ring-2 focus:ring-[#01875F]/15"
                />
              </div>

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#01875F] hover:bg-[#01704F] active:scale-[0.985] disabled:opacity-60 rounded-xl transition-all cursor-pointer"
              >
                {submittingReview ? 'Posting Review...' : 'Post Review'}
              </button>

              {reviewFeedback && (
                <p role="status" className="text-xs font-medium text-[#01875F]">
                  {reviewFeedback}
                </p>
              )}

              {reviewError && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {reviewError}
                </p>
              )}
            </form>

            {/* Live Visitor Comments List */}
            <div className="lg:col-span-7 space-y-4">
              {reviews.length === 0 ? (
                <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80 text-center text-sm text-slate-600">
                  No reviews yet. Be the first to rate {app.title}.
                </div>
              ) : (
                reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {rev.authorName}
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    <div
                      className="mt-1 flex items-center gap-0.5"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${
                            n <= rev.rating
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      {rev.comment}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Screenshot Lightbox Viewer */}
      <AnimatePresence>
        {lightboxUrl && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot full preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxUrl(null)}
            className="fixed inset-0 z-60 bg-black/85 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              aria-label="Close screenshot preview"
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              src={lightboxUrl}
              alt="Full screen screenshot"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-full rounded-xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
