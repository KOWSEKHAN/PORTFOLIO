import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  Upload,
  Image as ImageIcon,
  Youtube,
  X,
  Save,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Rss,
  FolderOpen
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { extractYouTubeId, getYouTubeThumbnailUrl, getYouTubeEmbedUrl } from '../../utils/youtube';
import MediaPickerModal from './MediaPickerModal';

const EMPTY_FEED = {
  id: '',
  title: '',
  shortDescription: '',
  content: '',
  images: [],
  youtubeUrl: '',
  category: 'Research & Learning',
  tags: [],
  publishedAt: new Date().toISOString().slice(0, 10),
  status: 'draft'
};

export default function FeedManagement() {
  const { fetchAdminList, saveFeedItem, reorderFeed, removeFeedItem, uploadAsset } = usePortfolio();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | feed object
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FEED);
  const [tagInput, setTagInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadFeed = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminList('/api/admin/feed');
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to load feed' });
    } finally {
      setLoading(false);
    }
  }, [fetchAdminList]);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const openCreate = () => {
    setFormData({ ...EMPTY_FEED, publishedAt: new Date().toISOString().slice(0, 10) });
    setEditing(null);
    setIsCreating(true);
    setFeedback({ type: '', message: '' });
  };

  const openEdit = (item) => {
    setFormData({
      id: item.id,
      title: item.title || '',
      shortDescription: item.shortDescription || '',
      content: item.content || '',
      images: Array.isArray(item.images) ? item.images.map((img) => ({ ...img })) : [],
      youtubeUrl: item.youtubeUrl || '',
      category: item.category || 'Update',
      tags: Array.isArray(item.tags) ? [...item.tags] : [],
      publishedAt: item.publishedAt || new Date().toISOString().slice(0, 10),
      status: item.status || 'draft'
    });
    setEditing(item);
    setIsCreating(false);
    setFeedback({ type: '', message: '' });
  };

  const handleUploadImage = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingImg(true);
    try {
      const uploaded = [];
      for (const file of files) {
        const res = await uploadAsset(file);
        uploaded.push({ url: res.url, caption: '', alt: formData.title || res.originalName });
      }
      setFormData((prev) => ({ ...prev, images: [...prev.images, ...uploaded] }));
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Image upload failed' });
    } finally {
      setUploadingImg(false);
      e.target.value = '';
    }
  };

  const updateImageField = (idx, field, val) => {
    setFormData((prev) => {
      const next = [...prev.images];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, images: next };
    });
  };

  const removeImage = (idx) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !formData.tags.includes(trimmed)) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, trimmed] }));
      setTagInput('');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (formData.youtubeUrl.trim() && !extractYouTubeId(formData.youtubeUrl)) {
      setFeedback({ type: 'error', message: 'Please enter a valid YouTube URL (youtube.com or youtu.be).' });
      return;
    }

    setIsSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      await saveFeedItem(formData, !!editing);
      setIsCreating(false);
      setEditing(null);
      await loadFeed();
      setFeedback({ type: 'success', message: 'Feed entry saved successfully.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to save feed entry.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleMove = async (idx, dir) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    setItems(next);
    try {
      await reorderFeed(next.map((i) => i.id));
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await removeFeedItem(deleteTarget.id);
      setDeleteTarget(null);
      await loadFeed();
      setFeedback({ type: 'success', message: 'Feed entry deleted.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      setDeleteTarget(null);
    }
  };

  const ytPreviewId = formData.youtubeUrl ? extractYouTubeId(formData.youtubeUrl) : null;

  if (isCreating || editing) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
          <div>
            <span className="text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
              {editing ? 'Edit Feed Entry' : 'New Feed Entry'}
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {editing ? formData.title || 'Untitled Entry' : 'Create Home Feed Update'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewItem({ ...formData, youtubeId: ytPreviewId })}
              className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              <Eye className="w-3.5 h-3.5 mr-1.5" />
              Preview
            </button>
            <button
              type="button"
              onClick={() => {
                setIsCreating(false);
                setEditing(null);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold text-white bg-brand-600 hover:bg-brand-500 disabled:opacity-50"
            >
              {isSaving ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Save className="w-3.5 h-3.5 mr-1.5" />}
              Save Entry
            </button>
          </div>
        </div>

        {feedback.message && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-xs text-rose-700 dark:text-rose-300">
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Title (Optional)
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Exploring Window Functions in PostgreSQL"
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Research"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.publishedAt}
                  onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Short Preview Description (Shown on Horizontal Card)
            </label>
            <textarea
              rows={2}
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Concise summary for the preview card..."
              className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Full Content (Shown inside Modal Overlay)
            </label>
            <textarea
              rows={5}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Full notes, findings, progress details..."
              className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* YouTube URL */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 space-y-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Youtube className="w-4 h-4 text-red-500" />
              <span>YouTube Video URL (Optional — watch, youtu.be, shorts, or embed)</span>
            </label>
            <input
              type="url"
              value={formData.youtubeUrl}
              onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3.5 py-2 rounded-xl text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
            {formData.youtubeUrl && !ytPreviewId && (
              <p className="text-[11px] text-rose-500 font-mono">Unrecognized YouTube URL format.</p>
            )}
            {ytPreviewId && (
              <div className="flex items-center gap-3 pt-1">
                <img
                  src={getYouTubeThumbnailUrl(ytPreviewId)}
                  alt="YouTube preview"
                  className="w-28 h-16 object-cover rounded-lg border border-slate-300 dark:border-slate-700"
                />
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  Valid Video ID: {ytPreviewId}
                </span>
              </div>
            )}
          </div>

          {/* Multiple Images */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-brand-500" />
                <span>Images ({formData.images.length})</span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Choose from Media Library</span>
                </button>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 text-white hover:bg-brand-500 cursor-pointer">
                  {uploadingImg ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                  <span>Upload Images</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleUploadImage}
                  />
                </label>
              </div>
            </div>

            {formData.images.length > 0 && (
              <div className="space-y-3">
                {formData.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3 items-start"
                  >
                    <img
                      src={img.url}
                      alt={img.alt || 'Feed upload'}
                      className="w-24 h-20 object-contain rounded-lg bg-slate-950 border border-slate-200 dark:border-slate-800 flex-shrink-0"
                    />
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                      <input
                        type="text"
                        value={img.caption || ''}
                        onChange={(e) => updateImageField(idx, 'caption', e.target.value)}
                        placeholder="Image caption (optional)"
                        className="px-3 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        value={img.alt || ''}
                        onChange={(e) => updateImageField(idx, 'alt', e.target.value)}
                        placeholder="Alternative text (accessibility)"
                        className="px-3 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="p-1.5 text-slate-400 hover:text-rose-500"
                      title="Remove image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Tags
            </label>
            <div className="flex flex-wrap gap-1.5">
              {formData.tags.map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {t}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        tags: prev.tags.filter((_, idx) => idx !== i)
                      }))
                    }
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-xs">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Add tag..."
                className="flex-1 px-3 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white"
              >
                Add
              </button>
            </div>
          </div>
        </form>

        <MediaPickerModal
          isOpen={pickerOpen}
          onClose={() => setPickerOpen(false)}
          onSelect={(url) =>
            setFormData((prev) => ({
              ...prev,
              images: [...prev.images, { url, caption: '', alt: prev.title || 'Feed image' }]
            }))
          }
        />

        {/* Preview Modal */}
        {previewItem && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setPreviewItem(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <span className="text-xs font-mono uppercase text-brand-500 font-bold">
                  Feed Entry Preview ({previewItem.status})
                </span>
                <button type="button" onClick={() => setPreviewItem(null)} className="text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {previewItem.title && <h3 className="text-xl font-bold text-slate-900 dark:text-white">{previewItem.title}</h3>}
              {previewItem.youtubeId && (
                <div className="aspect-video rounded-xl overflow-hidden bg-slate-950">
                  <iframe
                    src={getYouTubeEmbedUrl(previewItem.youtubeId)}
                    title={previewItem.title || 'Preview'}
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              )}
              {previewItem.images?.map((img, i) => (
                <img key={i} src={img.url} alt={img.alt} className="max-h-72 mx-auto object-contain rounded-xl" />
              ))}
              <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                {previewItem.content || previewItem.shortDescription}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Home Feed Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Publish updates with text, image galleries, and validated YouTube videos to the homepage horizontal Feed.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          <span>Create Feed Entry</span>
        </button>
      </div>

      {feedback.message && (
        <div
          className={`p-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 ${
            feedback.type === 'error'
              ? 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 dark:text-rose-300'
              : 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          {feedback.type === 'error' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>{feedback.message}</span>
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-xs font-mono text-slate-500">Loading Feed entries...</div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 space-y-3">
          <Rss className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No Feed Entries Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Click &quot;Create Feed Entry&quot; to publish your first learning note, experiment, or project progress update.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    className="p-1 text-slate-400 hover:text-brand-500 disabled:opacity-20"
                  >
                    <MoveUp className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono text-slate-400">{idx + 1}</span>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    className="p-1 text-slate-400 hover:text-brand-500 disabled:opacity-20"
                  >
                    <MoveDown className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1 ${
                        item.status === 'published'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {item.status === 'published' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {item.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                    {item.category && <span className="text-brand-600 dark:text-brand-400">{item.category}</span>}
                    {item.publishedAt && <span className="text-slate-400">{item.publishedAt}</span>}
                    {item.images?.length > 0 && (
                      <span className="text-slate-500">{item.images.length} image(s)</span>
                    )}
                    {item.youtubeId && <span className="text-red-500">YouTube</span>}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.title || '(Untitled Update)'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 max-w-2xl">
                    {item.shortDescription || item.content}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-brand-600 hover:text-white transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Delete Feed Entry?</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to delete <strong>{deleteTarget.title || 'this feed entry'}</strong>? Shared media files will remain safely in the Media Library.
            </p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setDeleteTarget(null)} className="px-4 py-2 text-xs font-semibold text-slate-500">
                Cancel
              </button>
              <button type="button" onClick={confirmDelete} className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
