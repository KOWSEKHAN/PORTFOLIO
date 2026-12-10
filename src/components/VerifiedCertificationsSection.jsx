import React, { useState, useEffect } from 'react';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Calendar,
  Hash,
  Maximize2,
  X
} from 'lucide-react';

export default function VerifiedCertificationsSection({
  certifications = [],
  sectionConfig = {},
  compactHeader = false
}) {
  const [previewCert, setPreviewCert] = useState(null);

  const badge = sectionConfig.badge || 'Verified Credentials';
  const title = sectionConfig.title || 'Verified Certifications';
  const subtitle =
    sectionConfig.subtitle ||
    'Accredited credentials and coursework supporting analytical rigor, data mining, and machine learning workflows.';

  useEffect(() => {
    if (!previewCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewCert]);

  return (
    <>
      {compactHeader ? (
        <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
          <Award className="w-5 h-5 text-emerald-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
        </div>
      ) : (
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 mb-3 font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {certifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-10 text-center">
          <Award className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            No Certifications Published Yet
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Verified credentials and certificates will appear here once published.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <article
              key={cert.id || cert.title || idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between overflow-hidden shadow-sm hover:border-brand-500/40 transition-colors"
            >
              <div>
                {/* Certificate Image Preview (Preserves natural aspect ratio, never crops) */}
                {cert.certificateImage && (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="relative w-full bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 p-3 flex items-center justify-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    aria-label={`Preview certificate image for ${cert.title}`}
                  >
                    <img
                      src={cert.certificateImage}
                      alt={cert.certificateImageAlt || `${cert.title} certificate`}
                      loading="lazy"
                      className="max-h-48 w-auto max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/75 text-white backdrop-blur-sm border border-white/15">
                      <Maximize2 className="w-3 h-3 text-brand-400" />
                      <span>Preview</span>
                    </span>
                  </button>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-semibold uppercase text-brand-600 dark:text-brand-400 truncate">
                      {cert.category || 'Credential'}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {cert.organizationLogo && (
                        <img
                          src={cert.organizationLogo}
                          alt={`${cert.issuer} logo`}
                          className="w-5 h-5 object-contain rounded"
                        />
                      )}
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">
                    Issued by: {cert.issuer}
                  </p>

                  {(cert.completionDate || cert.credentialId) && (
                    <div className="mt-3 space-y-1 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      {cert.completionDate && (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-brand-500" />
                          <span>Completed: {cert.completionDate}</span>
                        </div>
                      )}
                      {cert.credentialId && (
                        <div className="flex items-center gap-1.5 truncate">
                          <Hash className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                          <span className="truncate">ID: {cert.credentialId}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {cert.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer: Status Badge & Separate Verification Link */}
              <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="inline-flex items-center text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{cert.status || 'Verified Credential'}</span>
                </span>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Certificate Image Lightbox Preview */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview for ${previewCert.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setPreviewCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {previewCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
              <img
                src={previewCert.certificateImage}
                alt={previewCert.certificateImageAlt || `${previewCert.title} certificate`}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow"
              />
            </div>

            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-mono">
                {previewCert.credentialId ? `Credential ID: ${previewCert.credentialId}` : previewCert.status}
              </span>
              {previewCert.verificationUrl && (
                <a
                  href={previewCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-colors"
                >
                  <span>Verify Official Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
