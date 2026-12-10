import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  MoveUp,
  MoveDown,
  Upload,
  FolderOpen,
  Eye,
  EyeOff,
  Save,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Award,
  X
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import MediaPickerModal from './MediaPickerModal';

const EMPTY_CERT = {
  id: '',
  title: '',
  issuer: '',
  category: '',
  description: '',
  status: 'Verified Credential',
  publishStatus: 'published',
  completionDate: '',
  credentialId: '',
  verificationUrl: '',
  certificateImage: '',
  certificateImageAlt: '',
  organizationLogo: ''
};

export default function CertificationManagement() {
  const {
    fetchAdminList,
    saveCertification,
    reorderCertifications,
    removeCertification,
    uploadAsset
  } = usePortfolio();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(EMPTY_CERT);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState('');
  const [pickerTarget, setPickerTarget] = useState(null); // 'certificateImage' | 'organizationLogo' | null
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadCerts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminList('/api/admin/certifications');
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to load certifications' });
    } finally {
      setLoading(false);
    }
  }, [fetchAdminList]);

  useEffect(() => {
    loadCerts();
  }, [loadCerts]);

  const openCreate = () => {
    setFormData({ ...EMPTY_CERT });
    setEditing(null);
    setIsCreating(true);
    setFeedback({ type: '', message: '' });
  };

  const openEdit = (cert) => {
    setFormData({
      id: cert.id,
      title: cert.title || '',
      issuer: cert.issuer || '',
      category: cert.category || '',
      description: cert.description || '',
      status: cert.status || 'Verified Credential',
      publishStatus: cert.publishStatus || 'published',
      completionDate: cert.completionDate || '',
      credentialId: cert.credentialId || '',
      verificationUrl: cert.verificationUrl || '',
      certificateImage: cert.certificateImage || '',
      certificateImageAlt: cert.certificateImageAlt || '',
      organizationLogo: cert.organizationLogo || ''
    });
    setEditing(cert);
    setIsCreating(false);
    setFeedback({ type: '', message: '' });
  };

  const handleUpload = async (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    try {
      const res = await uploadAsset(file);
      setFormData((prev) => ({
        ...prev,
        [field]: res.url,
        ...(field === 'certificateImage' && !prev.certificateImageAlt
          ? { certificateImageAlt: `${prev.title || 'Certificate'} document` }
          : {})
      }));
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Upload failed' });
    } finally {
      setUploadingField('');
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.issuer.trim()) {
      setFeedback({ type: 'error', message: 'Certification title and issuing organization are required.' });
      return;
    }

    setIsSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      await saveCertification(formData, !!editing);
      setIsCreating(false);
      setEditing(null);
      await loadCerts();
      setFeedback({ type: 'success', message: 'Certification saved! Both Home and Resume pages are synced.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to save certification.' });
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
      await reorderCertifications(next.map((c) => c.id));
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await removeCertification(deleteTarget.id);
      setDeleteTarget(null);
      await loadCerts();
      setFeedback({ type: 'success', message: 'Certification deleted.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      setDeleteTarget(null);
    }
  };

  if (isCreating || editing) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
          <div>
            <span className="text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
              Canonical Credential Editor
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {editing ? `Edit: ${formData.title}` : 'Add Verified Certification'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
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
              Save Certification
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
                Certification Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Data Mining"
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Issuing Organization *
              </label>
              <input
                type="text"
                required
                value={formData.issuer}
                onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                placeholder="e.g. NPTEL, Infosys Springboard"
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g. Data Science & Analytics"
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Completion Date
                </label>
                <input
                  type="text"
                  value={formData.completionDate}
                  onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
                  placeholder="e.g. Oct 2025"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Publication Status
                </label>
                <select
                  value={formData.publishStatus}
                  onChange={(e) => setFormData({ ...formData, publishStatus: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Credential ID (Optional)
              </label>
              <input
                type="text"
                value={formData.credentialId}
                onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                placeholder="Leave blank if unavailable"
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Verification URL (Optional)
              </label>
              <input
                type="url"
                value={formData.verificationUrl}
                onChange={(e) => setFormData({ ...formData, verificationUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Short Description
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Skills covered or verification context..."
              className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* Certificate Image Upload / Reuse */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Certificate Image (Preserves original aspect ratio; inspect for privacy before publishing)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPickerTarget('certificateImage')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Media Library</span>
                </button>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 text-white hover:bg-brand-500 cursor-pointer">
                  {uploadingField === 'certificateImage' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>Upload Certificate</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUpload(e, 'certificateImage')}
                  />
                </label>
              </div>
            </div>

            {formData.certificateImage && (
              <div className="flex flex-col sm:flex-row gap-4 items-start bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                <img
                  src={formData.certificateImage}
                  alt={formData.certificateImageAlt || 'Certificate preview'}
                  className="max-h-40 w-auto object-contain rounded-lg bg-slate-950"
                />
                <div className="flex-1 space-y-2 w-full">
                  <input
                    type="text"
                    value={formData.certificateImageAlt}
                    onChange={(e) => setFormData({ ...formData, certificateImageAlt: e.target.value })}
                    placeholder="Certificate alt text"
                    className="w-full px-3 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, certificateImage: '', certificateImageAlt: '' })}
                    className="text-xs font-semibold text-rose-500 hover:underline"
                  >
                    Remove Certificate Image
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>

        <MediaPickerModal
          isOpen={!!pickerTarget}
          onClose={() => setPickerTarget(null)}
          onSelect={(url) => {
            if (pickerTarget) {
              setFormData((prev) => ({ ...prev, [pickerTarget]: url }));
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Verified Certifications Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Canonical records displayed on both the Home page and Resume & Credentials page.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          <span>Add Certification</span>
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
        <div className="py-12 text-center text-xs font-mono text-slate-500">Loading certifications...</div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 space-y-3">
          <Award className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No Certifications Yet</h3>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((cert, idx) => (
            <div
              key={cert.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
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

                {cert.certificateImage && (
                  <img
                    src={cert.certificateImage}
                    alt={cert.title}
                    className="w-20 h-14 object-contain rounded-lg bg-slate-950 border border-slate-200 dark:border-slate-800 flex-shrink-0"
                  />
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1 ${
                        cert.publishStatus !== 'draft'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {cert.publishStatus !== 'draft' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {cert.publishStatus !== 'draft' ? 'Published' : 'Draft'}
                    </span>
                    {cert.category && <span className="text-brand-600 dark:text-brand-400">{cert.category}</span>}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {cert.issuer}
                    {cert.completionDate ? ` • ${cert.completionDate}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center">
                <button
                  type="button"
                  onClick={() => openEdit(cert)}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-brand-600 hover:text-white transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(cert)}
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
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Delete Certification?</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Remove <strong>{deleteTarget.title}</strong> from both Home and Resume & Credentials?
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
