import React, { useState, useEffect, useCallback } from 'react';
import {
  Upload,
  Trash2,
  Copy,
  Check,
  AlertTriangle,
  CheckCircle2,
  Image as ImageIcon,
  FileText,
  Loader2,
  Search,
  ShieldCheck
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function MediaLibrary() {
  const { fetchAdminList, uploadAsset, deleteMediaItem } = usePortfolio();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [copiedUrl, setCopiedUrl] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminList('/api/admin/media');
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to load media' });
    } finally {
      setLoading(false);
    }
  }, [fetchAdminList]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFeedback({ type: '', message: '' });
    try {
      const res = await uploadAsset(file);
      setFeedback({ type: 'success', message: `Uploaded "${res.originalName}" successfully.` });
      await loadMedia();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Upload failed' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleCopy = (url) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(''), 2000);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMediaItem(deleteTarget.url);
      setFeedback({ type: 'success', message: `Deleted "${deleteTarget.originalName}".` });
      setDeleteTarget(null);
      await loadMedia();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Delete failed' });
      setDeleteTarget(null);
    }
  };

  const filtered = items.filter((item) => {
    const q = search.toLowerCase().trim();
    return (
      !q ||
      item.filename.toLowerCase().includes(q) ||
      item.originalName.toLowerCase().includes(q) ||
      item.url.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Shared Media Library
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload, preview, reuse, and safely manage images and PDFs across Feed, Certifications, Projects, and Pages.
          </p>
        </div>

        <label className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 cursor-pointer transition-all self-start sm:self-auto">
          {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
          <span>{uploading ? 'Uploading...' : 'Upload Media'}</span>
          <input
            type="file"
            accept="image/*,application/pdf"
            className="hidden"
            disabled={uploading}
            onChange={handleUpload}
          />
        </label>
      </div>

      {feedback.message && (
        <div
          className={`p-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 ${
            feedback.type === 'error'
              ? 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 dark:text-rose-300'
              : 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Search */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by filename or path..."
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
          />
        </div>
        <span className="text-xs font-mono text-slate-400">{filtered.length} files</span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="py-12 text-center text-xs font-mono text-slate-500">Loading media...</div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800">
          <ImageIcon className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No media files found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video bg-slate-950 flex items-center justify-center p-3 border-b border-slate-200 dark:border-slate-800 relative">
                  {item.mimeType === 'application/pdf' ? (
                    <div className="text-center text-slate-300">
                      <FileText className="w-10 h-10 mx-auto mb-1 text-brand-400" />
                      <span className="text-xs font-mono">PDF Document</span>
                    </div>
                  ) : (
                    <img
                      src={item.url}
                      alt={item.originalName}
                      loading="lazy"
                      className="max-h-40 w-auto max-w-full object-contain"
                    />
                  )}
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-black/75 text-white border border-white/15">
                    {item.source === 'upload' ? 'Uploaded' : 'System'}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate" title={item.originalName}>
                    {item.originalName}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {item.mimeType} • {(item.size / 1024).toFixed(1)} KB
                  </div>
                  <div className="text-[11px] font-mono text-brand-600 dark:text-brand-400 truncate">
                    {item.url}
                  </div>

                  {/* Reference Tracking */}
                  <div className="pt-1">
                    {item.inUse ? (
                      <div className="flex flex-wrap gap-1">
                        {item.usedBy.map((ref, rIdx) => (
                          <span
                            key={rIdx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                          >
                            <ShieldCheck className="w-3 h-3" />
                            <span>{ref}</span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-400">
                        Not currently referenced
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-white dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => handleCopy(item.url)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400"
                >
                  {copiedUrl === item.url ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied Path</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>

                {item.source === 'upload' && (
                  <button
                    type="button"
                    disabled={item.inUse}
                    onClick={() => setDeleteTarget(item)}
                    title={
                      item.inUse
                        ? `Cannot delete while referenced by: ${item.usedBy.join(', ')}`
                        : 'Delete unused upload'
                    }
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Confirm Media Deletion
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Permanently delete <strong>{deleteTarget.originalName}</strong>? This file has no active references.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500"
              >
                Delete File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
