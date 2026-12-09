import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  MoveUp,
  MoveDown,
  Upload,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  X,
  Calendar,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function JourneyManagement() {
  const { journey, saveJourneyMilestone, saveAllJourney, removeJourneyMilestone, uploadAsset } = usePortfolio();
  const [milestones, setMilestones] = useState(() => JSON.parse(JSON.stringify(journey)));
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Editor modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    isEdit: false,
    data: {
      id: '',
      title: '',
      period: '',
      year: '',
      institution: '',
      location: '',
      board: '',
      grade: '',
      highlights: [],
      summary: '',
      frontAsset: '',
      revealAsset: '',
      revealLabel: '',
      statusPhrase: '',
      visibility: true
    }
  });

  const [highlightInput, setHighlightInput] = useState('');
  const [uploadingFront, setUploadingFront] = useState(false);
  const [uploadingReveal, setUploadingReveal] = useState(false);

  // Reorder milestones
  const moveMilestone = async (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= milestones.length) return;

    const updated = [...milestones];
    const [moved] = updated.splice(index, 1);
    updated.splice(newIdx, 0, moved);

    setMilestones(updated);
    try {
      await saveAllJourney(updated);
      setFeedback({ type: 'success', message: 'Milestone order updated!' });
      setTimeout(() => setFeedback({ type: '', message: '' }), 3000);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to update order' });
    }
  };

  // Open Edit
  const openEdit = (m) => {
    setModalState({
      isOpen: true,
      isEdit: true,
      data: {
        id: m.id || '',
        title: m.title || '',
        period: m.period || '',
        year: m.year || '',
        institution: m.institution || '',
        location: m.location || '',
        board: m.board || '',
        grade: m.grade || '',
        highlights: Array.isArray(m.highlights) ? [...m.highlights] : [],
        summary: m.summary || '',
        frontAsset: m.frontAsset || '',
        revealAsset: m.revealAsset || '',
        revealLabel: m.revealLabel || '',
        statusPhrase: m.statusPhrase || '',
        visibility: m.visibility !== false
      }
    });
  };

  // Open Add
  const openAdd = () => {
    setModalState({
      isOpen: true,
      isEdit: false,
      data: {
        id: `milestone-${Date.now()}`,
        title: '',
        period: '',
        year: '',
        institution: '',
        location: '',
        board: '',
        grade: '',
        highlights: [],
        summary: '',
        frontAsset: '/assets/journey/college-id.jpg',
        revealAsset: '/assets/journey/college-result.jpg',
        revealLabel: 'Official Credential Record',
        statusPhrase: '',
        visibility: true
      }
    });
  };

  // File Upload Handlers
  const handleFileUpload = async (e, field) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (field === 'frontAsset') setUploadingFront(true);
    else setUploadingReveal(true);

    try {
      const res = await uploadAsset(file);
      setModalState((prev) => ({
        ...prev,
        data: {
          ...prev.data,
          [field]: res.url
        }
      }));
    } catch (err) {
      alert(`Upload failed: ${err.message}`);
    } finally {
      if (field === 'frontAsset') setUploadingFront(false);
      else setUploadingReveal(false);
    }
  };

  // Add / Remove Highlights
  const addHighlight = () => {
    if (highlightInput.trim()) {
      setModalState((prev) => ({
        ...prev,
        data: {
          ...prev.data,
          highlights: [...prev.data.highlights, highlightInput.trim()]
        }
      }));
      setHighlightInput('');
    }
  };

  const removeHighlight = (idx) => {
    setModalState((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        highlights: prev.data.highlights.filter((_, i) => i !== idx)
      }
    }));
  };

  // Submit Milestone
  const handleSaveMilestone = async (e) => {
    e.preventDefault();
    if (!modalState.data.title.trim()) return;

    setIsSaving(true);
    try {
      await saveJourneyMilestone(modalState.data, modalState.isEdit);
      setModalState((prev) => ({ ...prev, isOpen: false }));
      // refresh local list
      const updated = modalState.isEdit
        ? milestones.map((m) => (m.id === modalState.data.id ? modalState.data : m))
        : [...milestones, modalState.data];
      setMilestones(updated);

      setFeedback({
        type: 'success',
        message: `Milestone "${modalState.data.title}" saved successfully!`
      });
      setTimeout(() => setFeedback({ type: '', message: '' }), 4000);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to save milestone.' });
    } finally {
      setIsSaving(false);
    }
  };

  // Confirm Delete
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await removeJourneyMilestone(deleteTarget.id);
      setMilestones(milestones.filter((m) => m.id !== deleteTarget.id));
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'Milestone deleted successfully.' });
      setTimeout(() => setFeedback({ type: '', message: '' }), 4000);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to delete milestone.' });
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Journey & Milestones Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage academic degrees, school marksheets, and internship trajectory displayed on the interactive timeline.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          <span>Add Milestone</span>
        </button>
      </div>

      {/* Notifications */}
      {feedback.message && (
        <div
          className={`p-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 animate-fadeIn ${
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

      {/* Milestones Cards List */}
      <div className="space-y-4">
        {milestones.map((m, idx) => (
          <div
            key={m.id || idx}
            className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            {/* Visual Documents Preview */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-1 items-center">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveMilestone(idx, -1)}
                  className="p-1 rounded text-slate-400 hover:text-brand-500 disabled:opacity-20"
                  title="Move earlier"
                >
                  <MoveUp className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono text-slate-400 font-bold">
                  0{idx + 1}
                </span>
                <button
                  type="button"
                  disabled={idx === milestones.length - 1}
                  onClick={() => moveMilestone(idx, 1)}
                  className="p-1 rounded text-slate-400 hover:text-brand-500 disabled:opacity-20"
                  title="Move later"
                >
                  <MoveDown className="w-4 h-4" />
                </button>
              </div>

              {/* Front and Reveal thumbnails */}
              <div className="flex items-center gap-2">
                <div className="w-16 h-16 rounded-xl bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden relative group">
                  <img
                    src={m.frontAsset}
                    alt="Front ID"
                    className="w-full h-full object-contain p-1"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white text-center font-mono py-0.5">
                    Front ID
                  </span>
                </div>

                <div className="w-16 h-16 rounded-xl bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden relative group">
                  <img
                    src={m.revealAsset}
                    alt="Reveal record"
                    className="w-full h-full object-contain p-1"
                  />
                  <span className="absolute bottom-0 inset-x-0 bg-brand-950/80 text-[9px] text-brand-300 text-center font-mono py-0.5">
                    Reveal
                  </span>
                </div>
              </div>

              {/* Information */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60">
                    {m.period}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                    {m.grade}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                  {m.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {m.institution} • {m.location}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                type="button"
                onClick={() => openEdit(m)}
                className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-600 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5 mr-1.5" />
                <span>Edit</span>
              </button>

              <button
                type="button"
                onClick={() => setDeleteTarget(m)}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                title="Delete milestone"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MILESTONE ADD / EDIT MODAL */}
      {modalState.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setModalState({ ...modalState, isOpen: false })}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 text-left space-y-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {modalState.isEdit ? 'Edit Milestone' : 'Add New Milestone'}
              </h3>
              <button
                type="button"
                onClick={() => setModalState({ ...modalState, isOpen: false })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMilestone} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Milestone Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={modalState.data.title}
                    onChange={(e) => setModalState({
                      ...modalState,
                      data: { ...modalState.data, title: e.target.value }
                    })}
                    placeholder="e.g. B.Tech in Artificial Intelligence..."
                    className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Academic Period / Year *
                  </label>
                  <input
                    type="text"
                    required
                    value={modalState.data.period}
                    onChange={(e) => setModalState({
                      ...modalState,
                      data: { ...modalState.data, period: e.target.value }
                    })}
                    placeholder="e.g. 2022 – 2026"
                    className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Institution / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={modalState.data.institution}
                    onChange={(e) => setModalState({
                      ...modalState,
                      data: { ...modalState.data, institution: e.target.value }
                    })}
                    placeholder="e.g. Kalaignar Karunanidhi Institute of Technology (KIT)"
                    className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={modalState.data.location}
                    onChange={(e) => setModalState({
                      ...modalState,
                      data: { ...modalState.data, location: e.target.value }
                    })}
                    placeholder="e.g. Coimbatore, Tamil Nadu"
                    className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Grade / Result / Status Phrase *
                  </label>
                  <input
                    type="text"
                    required
                    value={modalState.data.grade}
                    onChange={(e) => setModalState({
                      ...modalState,
                      data: { ...modalState.data, grade: e.target.value }
                    })}
                    placeholder="e.g. Semester 8 GPA: 8.36 or Yet to accomplish"
                    className="w-full px-3.5 py-2 rounded-xl text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Reveal Label
                  </label>
                  <input
                    type="text"
                    value={modalState.data.revealLabel}
                    onChange={(e) => setModalState({
                      ...modalState,
                      data: { ...modalState.data, revealLabel: e.target.value }
                    })}
                    placeholder="e.g. Official Semester Marksheet"
                    className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* IMAGES & UPLOADS */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-850 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono block">
                  Document Assets & Image Uploads
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Front Image */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Front ID Asset Path / URL
                    </label>
                    <input
                      type="text"
                      value={modalState.data.frontAsset}
                      onChange={(e) => setModalState({
                        ...modalState,
                        data: { ...modalState.data, frontAsset: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 rounded-lg text-xs font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mb-2"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-brand-500 hover:text-white transition-colors">
                      {uploadingFront ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                      <span>Upload Front Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, 'frontAsset')}
                      />
                    </label>
                  </div>

                  {/* Reveal Image */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Reveal Result Asset Path / URL
                    </label>
                    <input
                      type="text"
                      value={modalState.data.revealAsset}
                      onChange={(e) => setModalState({
                        ...modalState,
                        data: { ...modalState.data, revealAsset: e.target.value }
                      })}
                      className="w-full px-3 py-1.5 rounded-lg text-xs font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mb-2"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-brand-500 hover:text-white transition-colors">
                      {uploadingReveal ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                      <span>Upload Reveal Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, 'revealAsset')}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* HIGHLIGHTS */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Academic Highlights / Key Subjects
                </label>
                <ul className="space-y-2">
                  {modalState.data.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs">
                      <span>{h}</span>
                      <button
                        type="button"
                        onClick={() => removeHighlight(hIdx)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={highlightInput}
                    onChange={(e) => setHighlightInput(e.target.value)}
                    placeholder="e.g. Computer Science: 82.14 / 100"
                    className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={addHighlight}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                  >
                    Add Highlight
                  </button>
                </div>
              </div>

              {/* SUMMARY */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Milestone Summary Note
                </label>
                <textarea
                  rows={2}
                  value={modalState.data.summary}
                  onChange={(e) => setModalState({
                    ...modalState,
                    data: { ...modalState.data, summary: e.target.value }
                  })}
                  placeholder="Contextual summary of growth and learning..."
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalState({ ...modalState, isOpen: false })}
                  className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Milestone'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-left space-y-4"
          >
            <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Confirm Milestone Deletion
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Are you sure you want to delete <strong className="text-slate-900 dark:text-white">"{deleteTarget.title}"</strong>?
              This milestone will be removed from your public timeline.
            </p>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-rose-600 hover:bg-rose-500"
              >
                Delete Milestone
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

