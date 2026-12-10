import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  X,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import MediaPickerModal from './MediaPickerModal';

export default function ProjectEditor({ project, onSave, onCancel }) {
  const { uploadAsset } = usePortfolio();
  const isEdit = !!(project && (project.id || project.slug));

  const [formData, setFormData] = useState(() => {
    if (project) {
      const resolvedStatus = project.status || (project.visibility === false ? 'draft' : 'published');
      return {
        id: project.id || '',
        slug: project.slug || '',
        title: project.title || '',
        shortDescription: project.shortDescription || '',
        category: project.category || 'Data Analytics',
        featured: project.featured !== false,
        accentColor: project.accentColor || 'from-blue-500 to-cyan-500',
        thumbnail: project.thumbnail || '',
        screenshots: Array.isArray(project.screenshots) ? project.screenshots.map(s => ({ ...s })) : [],
        order: typeof project.order === 'number' ? project.order : 0,
        status: resolvedStatus,
        tags: Array.isArray(project.tags) ? [...project.tags] : [],
        links: {
          github: (project.links && project.links.github) || '',
          live: (project.links && project.links.live) || '',
          youtube: (project.links && project.links.youtube) || ''
        },
        metrics: Array.isArray(project.metrics) ? project.metrics.map(m => ({ ...m })) : [],
        overview: project.overview || '',
        objectives: project.objectives || '',
        problemStatement: project.problemStatement || '',
        datasetInfo: project.datasetInfo || '',
        methodology: project.methodology || '',
        solution: project.solution || '',
        keyVisuals: Array.isArray(project.keyVisuals) ? [...project.keyVisuals] : [],
        systemArchitecture: Array.isArray(project.systemArchitecture) ? [...project.systemArchitecture] : [],
        implementedFeatures: Array.isArray(project.implementedFeatures) ? [...project.implementedFeatures] : [],
        techDetails: Array.isArray(project.techDetails) ? project.techDetails.map(t => ({ ...t })) : [],
        technicalQualification: project.technicalQualification || '',
        currentStatusNote: project.currentStatusNote || '',
        limitations: project.limitations || '',
        learnings: project.learnings || '',
        futureImprovements: project.futureImprovements || '',
        visibility: resolvedStatus === 'published'
      };
    }
    return {
      id: '',
      slug: '',
      title: '',
      shortDescription: '',
      category: 'Data Analytics',
      featured: true,
      accentColor: 'from-blue-500 to-cyan-500',
      thumbnail: '',
      screenshots: [],
      order: 0,
      status: 'published',
      tags: ['SQL', 'Power BI'],
      links: { github: '', live: '', youtube: '' },
      metrics: [
        { label: 'Core Analytics', value: 'Dimensional Galaxy Schema' },
        { label: 'Role', value: 'Data Analyst' }
      ],
      overview: '',
      objectives: '',
      problemStatement: '',
      datasetInfo: '',
      methodology: '',
      solution: '',
      keyVisuals: [],
      systemArchitecture: [],
      implementedFeatures: [],
      techDetails: [],
      technicalQualification: '',
      currentStatusNote: '',
      limitations: '',
      learnings: '',
      futureImprovements: '',
      visibility: true
    };
  });

  const [tagInput, setTagInput] = useState('');
  const [visualInput, setVisualInput] = useState('');
  const [archInput, setArchInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pickerTarget, setPickerTarget] = useState(null); // 'thumbnail' | 'screenshot' | null
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Auto-generate slug from title if new
  const handleTitleChange = (val) => {
    const updated = { ...formData, title: val };
    if (!isEdit && (!formData.slug || formData.slug === generateSlug(formData.title))) {
      updated.slug = generateSlug(val);
      updated.id = updated.slug;
    }
    setFormData(updated);
  };

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  // Tag Management
  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !formData.tags.includes(trimmed)) {
      setFormData({ ...formData, tags: [...formData.tags, trimmed] });
      setTagInput('');
    }
  };

  const removeTag = (index) => {
    setFormData({ ...formData, tags: formData.tags.filter((_, i) => i !== index) });
  };

  // Metrics Management
  const addMetric = () => {
    setFormData({
      ...formData,
      metrics: [...formData.metrics, { label: 'New Metric', value: 'Value' }]
    });
  };

  const updateMetric = (index, field, val) => {
    const updated = [...formData.metrics];
    updated[index][field] = val;
    setFormData({ ...formData, metrics: updated });
  };

  const removeMetric = (index) => {
    setFormData({
      ...formData,
      metrics: formData.metrics.filter((_, i) => i !== index)
    });
  };

  // Key Visuals Management
  const addKeyVisual = () => {
    if (visualInput.trim()) {
      setFormData({ ...formData, keyVisuals: [...formData.keyVisuals, visualInput.trim()] });
      setVisualInput('');
    }
  };

  const removeKeyVisual = (index) => {
    setFormData({ ...formData, keyVisuals: formData.keyVisuals.filter((_, i) => i !== index) });
  };

  // System Architecture Management
  const addArchItem = () => {
    if (archInput.trim()) {
      setFormData({ ...formData, systemArchitecture: [...formData.systemArchitecture, archInput.trim()] });
      setArchInput('');
    }
  };

  const removeArchItem = (index) => {
    setFormData({ ...formData, systemArchitecture: formData.systemArchitecture.filter((_, i) => i !== index) });
  };

  // Implemented Features Management
  const addFeatureItem = () => {
    if (featureInput.trim()) {
      setFormData({ ...formData, implementedFeatures: [...formData.implementedFeatures, featureInput.trim()] });
      setFeatureInput('');
    }
  };

  const removeFeatureItem = (index) => {
    setFormData({ ...formData, implementedFeatures: formData.implementedFeatures.filter((_, i) => i !== index) });
  };

  // Tech Details Management
  const addTechDetail = () => {
    setFormData({
      ...formData,
      techDetails: [...formData.techDetails, { name: 'Technology / Tool', detail: 'Description of implementation' }]
    });
  };

  const updateTechDetail = (index, field, val) => {
    const updated = [...formData.techDetails];
    updated[index][field] = val;
    setFormData({ ...formData, techDetails: updated });
  };

  const removeTechDetail = (index) => {
    setFormData({
      ...formData,
      techDetails: formData.techDetails.filter((_, i) => i !== index)
    });
  };

  // Thumbnail & Screenshot uploads
  const handleThumbnailUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await uploadAsset(file);
      setFormData((prev) => ({ ...prev, thumbnail: res.url }));
    } catch (err) {
      setError(err.message || 'Thumbnail upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleScreenshotUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await uploadAsset(file);
      setFormData((prev) => ({
        ...prev,
        screenshots: [...prev.screenshots, { url: res.url, caption: '', alt: '' }]
      }));
    } catch (err) {
      setError(err.message || 'Screenshot upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const updateScreenshot = (index, field, val) => {
    const updated = [...formData.screenshots];
    updated[index] = { ...updated[index], [field]: val };
    setFormData({ ...formData, screenshots: updated });
  };

  const removeScreenshot = (index) => {
    setFormData({
      ...formData,
      screenshots: formData.screenshots.filter((_, i) => i !== index)
    });
  };

  // Validate and Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Project title is required.');
      return;
    }
    if (!formData.slug.trim()) {
      setError('Project slug is required.');
      return;
    }

    setError('');
    setIsSaving(true);
    try {
      await onSave(formData, isEdit);
      setSuccessMsg('Project saved successfully! Changes are live on the public portfolio.');
      setTimeout(() => {
        setSuccessMsg('');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Failed to save project.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Return to Projects list"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
              {isEdit ? 'Project CMS Editor' : 'Create New Project'}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {isEdit ? `Editing: ${formData.title || 'Untitled'}` : 'Add New Project'}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSaving}
            className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 disabled:opacity-50 transition-all"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Saving to Database...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                <span>Save & Publish</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main form */}
      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* SECTION 1: BASIC INFORMATION */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            1. Core Identity & Classification
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Project Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Stock Market Investment Intelligence Dashboard"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Project Slug (URL Identifier) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="e.g. stock-market-analysis"
                className="w-full px-4 py-2.5 rounded-xl text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Public URL: <code className="font-mono text-brand-600 dark:text-brand-400">/projects/{formData.slug || 'slug'}</code>
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              >
                <option value="Data Analytics">Data Analytics (Primary)</option>
                <option value="Data Science & ML">Data Science & ML</option>
                <option value="Software Development">Software Development</option>
                <option value="Software & Algorithmic Tooling">Software & Algorithmic Tooling</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Accent Gradient Preset
              </label>
              <select
                value={formData.accentColor}
                onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value="from-blue-500 to-cyan-500">Cyan / Blue (Analytics)</option>
                <option value="from-emerald-500 to-teal-500">Emerald / Teal (Data Science)</option>
                <option value="from-indigo-500 to-purple-500">Indigo / Purple (Software)</option>
                <option value="from-amber-500 to-orange-500">Amber / Orange (Tooling)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Short Description (Card Summary) <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              required
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Concise, 2-3 sentence summary shown on project cards..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Publishing Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => {
                  const status = e.target.value;
                  setFormData({
                    ...formData,
                    status,
                    visibility: status === 'published'
                  });
                }}
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value="published">Published (Visible on Site)</option>
                <option value="draft">Draft (Hidden from Public)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                />
                <span>Featured Badge</span>
              </label>
            </div>
          </div>

          {/* Thumbnail Picker / Upload */}
          <div className="pt-2 space-y-3">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Project Thumbnail Image (Optional)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : 'Upload Thumbnail'}</span>
                <input type="file" accept="image/*" onChange={handleThumbnailUpload} className="hidden" />
              </label>
              <button
                type="button"
                onClick={() => setPickerTarget('thumbnail')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Choose from Media Library</span>
              </button>
              {formData.thumbnail && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, thumbnail: '' })}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
            {formData.thumbnail && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <img
                  src={formData.thumbnail}
                  alt="Project thumbnail preview"
                  className="w-24 h-16 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                />
                <span className="text-xs font-mono text-slate-500 break-all">{formData.thumbnail}</span>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: EXTERNAL LINKS & REPOSITORIES */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            2. Verified External Links
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={formData.links.github}
                onChange={(e) => setFormData({
                  ...formData,
                  links: { ...formData.links, github: e.target.value }
                })}
                placeholder="https://github.com/KOWSEKHAN/..."
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Live Demo / Deployment URL
              </label>
              <input
                type="url"
                value={formData.links.live}
                onChange={(e) => setFormData({
                  ...formData,
                  links: { ...formData.links, live: e.target.value }
                })}
                placeholder="https://your-demo.vercel.app/"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                YouTube Walkthrough URL
              </label>
              <input
                type="url"
                value={formData.links.youtube}
                onChange={(e) => setFormData({
                  ...formData,
                  links: { ...formData.links, youtube: e.target.value }
                })}
                placeholder="https://youtube.com/watch?v=... (Leave blank if pending)"
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: TECHNOLOGY STACK TAGS */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            3. Technology Tags
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            {formData.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-mono"
              >
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => removeTag(idx)}
                  className="text-slate-400 hover:text-rose-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 max-w-sm">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
              placeholder="e.g. Scikit-Learn, Power BI..."
              className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={addTag}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-brand-500 hover:text-white transition-colors"
            >
              Add Tag
            </button>
          </div>
        </div>

        {/* SECTION 4: METRICS & KPI BADGES */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              4. Key Metrics & Architecture Summary
            </h3>
            <button
              type="button"
              onClick={addMetric}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              <Plus className="w-4 h-4" />
              <span>Add Metric</span>
            </button>
          </div>

          <div className="space-y-3">
            {formData.metrics.map((m, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <input
                  type="text"
                  value={m.label}
                  onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                  placeholder="Metric Label (e.g. Accuracy)"
                  className="w-1/3 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
                <input
                  type="text"
                  value={m.value}
                  onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                  placeholder="Metric Value (e.g. 98.3%)"
                  className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
                <button
                  type="button"
                  onClick={() => removeMetric(idx)}
                  className="p-2 text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: DETAILED PROJECT PAGE CONTENT */}
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            5. Deep-Dive Detail Content
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Full Overview
            </label>
            <textarea
              rows={3}
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
              placeholder="In-depth project narrative and objectives..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Objectives (Optional)
            </label>
            <textarea
              rows={2}
              value={formData.objectives}
              onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
              placeholder="Specific analytical or engineering objectives..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Problem Statement
            </label>
            <textarea
              rows={3}
              value={formData.problemStatement}
              onChange={(e) => setFormData({ ...formData, problemStatement: e.target.value })}
              placeholder="The business or operational bottleneck addressed..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Dataset & Preprocessing (Optional)
              </label>
              <textarea
                rows={3}
                value={formData.datasetInfo}
                onChange={(e) => setFormData({ ...formData, datasetInfo: e.target.value })}
                placeholder="Dataset source, cleaning, transformations..."
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Methodology (Optional)
              </label>
              <textarea
                rows={3}
                value={formData.methodology}
                onChange={(e) => setFormData({ ...formData, methodology: e.target.value })}
                placeholder="Statistical, ML, or engineering methodology..."
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Analytical & Technical Solution
            </label>
            <textarea
              rows={3}
              value={formData.solution}
              onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
              placeholder="How data models, machine learning, or software were applied to solve it..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* Key Visuals List */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Dashboard Visuals / Key Drill-Downs
            </label>
            <ul className="space-y-2">
              {formData.keyVisuals.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs">
                  <span>{item}</span>
                  <button type="button" onClick={() => removeKeyVisual(idx)} className="text-slate-400 hover:text-rose-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={visualInput}
                onChange={(e) => setVisualInput(e.target.value)}
                placeholder="e.g. Cumulative Buy vs Realized Sell Distribution"
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={addKeyVisual}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
              >
                Add Visual
              </button>
            </div>
          </div>

          {/* System Architecture List */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              System Architecture Modules
            </label>
            <ul className="space-y-2">
              {formData.systemArchitecture.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs">
                  <span>{item}</span>
                  <button type="button" onClick={() => removeArchItem(idx)} className="text-slate-400 hover:text-rose-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={archInput}
                onChange={(e) => setArchInput(e.target.value)}
                placeholder="e.g. Telemetry Simulation Engine: generates multi-vehicle synthetic stream"
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={addArchItem}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
              >
                Add Module
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Limitations & Boundary Conditions
              </label>
              <textarea
                rows={3}
                value={formData.limitations}
                onChange={(e) => setFormData({ ...formData, limitations: e.target.value })}
                placeholder="Real-world constraints, dataset boundaries..."
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Key Technical Learnings
              </label>
              <textarea
                rows={3}
                value={formData.learnings}
                onChange={(e) => setFormData({ ...formData, learnings: e.target.value })}
                placeholder="Key takeaways, modeling insights..."
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Future Improvements (Optional)
            </label>
            <textarea
              rows={2}
              value={formData.futureImprovements}
              onChange={(e) => setFormData({ ...formData, futureImprovements: e.target.value })}
              placeholder="Planned enhancements or next iterations..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          {/* Screenshots Gallery */}
          <div className="pt-2 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Project Screenshots Gallery (Optional)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'Uploading...' : 'Upload Screenshot'}</span>
                  <input type="file" accept="image/*" onChange={handleScreenshotUpload} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => setPickerTarget('screenshot')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Pick from Library</span>
                </button>
              </div>
            </div>

            {formData.screenshots.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.screenshots.map((shot, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <div className="relative rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-950 h-36">
                      <img src={shot.url} alt={shot.alt || `Screenshot ${idx + 1}`} className="w-full h-full object-contain" />
                      <button
                        type="button"
                        onClick={() => removeScreenshot(idx)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-500"
                        title="Remove screenshot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={shot.caption || ''}
                      onChange={(e) => updateScreenshot(idx, 'caption', e.target.value)}
                      placeholder="Caption (optional)"
                      className="w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                    <input
                      type="text"
                      value={shot.alt || ''}
                      onChange={(e) => updateScreenshot(idx, 'alt', e.target.value)}
                      placeholder="Alt text (optional)"
                      className="w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Save Bar */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 disabled:opacity-50 transition-all"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Saving to Database...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                <span>Save & Publish Project</span>
              </>
            )}
          </button>
        </div>

      </form>

      <MediaPickerModal
        isOpen={!!pickerTarget}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (pickerTarget === 'thumbnail') {
            setFormData((prev) => ({ ...prev, thumbnail: url }));
          } else if (pickerTarget === 'screenshot') {
            setFormData((prev) => ({
              ...prev,
              screenshots: [...prev.screenshots, { url, caption: '', alt: '' }]
            }));
          }
          setPickerTarget(null);
        }}
      />
    </div>
  );
}

