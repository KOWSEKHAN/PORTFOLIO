import React, { useState, useEffect } from 'react';
import {
  Save,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Upload,
  FolderOpen
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import MediaPickerModal from './MediaPickerModal';

export default function PageContentManagement({ section }) {
  const {
    fetchAdminList,
    saveHomePage,
    saveAboutPage,
    saveResumeSettings,
    saveContactSettings,
    saveSiteSettings,
    uploadAsset
  } = usePortfolio();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pickerConfig, setPickerConfig] = useState({ open: false, onSelect: null, accept: 'image/*' });
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const endpointMap = {
    home: '/api/admin/home',
    about: '/api/admin/about',
    resume: '/api/admin/resume',
    contact: '/api/admin/contact',
    settings: '/api/admin/site-settings'
  };

  useEffect(() => {
    setLoading(true);
    setFeedback({ type: '', message: '' });
    fetchAdminList(endpointMap[section])
      .then((res) => setData(res || {}))
      .catch((err) => setFeedback({ type: 'error', message: err.message }))
      .finally(() => setLoading(false));
  }, [section, fetchAdminList]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      let saved;
      if (section === 'home') saved = await saveHomePage(data);
      else if (section === 'about') saved = await saveAboutPage(data);
      else if (section === 'resume') saved = await saveResumeSettings(data);
      else if (section === 'contact') saved = await saveContactSettings(data);
      else if (section === 'settings') saved = await saveSiteSettings(data);
      setData(saved);
      setFeedback({ type: 'success', message: 'Changes saved and published to the public website!' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to save changes.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDirectUpload = async (e, onUrl) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadAsset(file);
      onUrl(res.url);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (loading || !data) {
    return <div className="py-12 text-center text-xs font-mono text-slate-500">Loading configuration...</div>;
  }

  const inputCls =
    'w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white';
  const labelCls = 'block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1';

  return (
    <form onSubmit={handleSave} className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
            {section === 'settings' ? 'Global Website Settings' : `${section} Page Management`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Edit public copy, section visibility, and media references without modifying source code.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 disabled:opacity-50 self-start sm:self-auto"
        >
          {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Save & Publish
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

      {/* ==================== HOME PAGE ==================== */}
      {section === 'home' && (
        <div className="space-y-8">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Hero Section</h3>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={data.showHero !== false}
                  onChange={(e) => setData({ ...data, showHero: e.target.checked })}
                />
                Visible
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Positioning Badge</label>
                <input
                  type="text"
                  value={data.badgeText || ''}
                  onChange={(e) => setData({ ...data, badgeText: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Anchor Tags (comma-separated)</label>
                <input
                  type="text"
                  value={(data.anchorTags || []).join(', ')}
                  onChange={(e) =>
                    setData({
                      ...data,
                      anchorTags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Headline Prefix</label>
                <input
                  type="text"
                  value={data.headlinePrefix || ''}
                  onChange={(e) => setData({ ...data, headlinePrefix: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Headline Highlight 1</label>
                <input
                  type="text"
                  value={data.headlineAccent1 || ''}
                  onChange={(e) => setData({ ...data, headlineAccent1: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Headline Middle</label>
                <input
                  type="text"
                  value={data.headlineMiddle || ''}
                  onChange={(e) => setData({ ...data, headlineMiddle: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Headline Highlight 2</label>
                <input
                  type="text"
                  value={data.headlineAccent2 || ''}
                  onChange={(e) => setData({ ...data, headlineAccent2: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Hero Bio / Description</label>
              <textarea
                rows={3}
                value={data.bio || ''}
                onChange={(e) => setData({ ...data, bio: e.target.value })}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Primary CTA Text</label>
                <input
                  type="text"
                  value={data.primaryCtaText || ''}
                  onChange={(e) => setData({ ...data, primaryCtaText: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Primary CTA Route</label>
                <input
                  type="text"
                  value={data.primaryCtaLink || ''}
                  onChange={(e) => setData({ ...data, primaryCtaLink: e.target.value })}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className={labelCls}>Secondary CTA Text</label>
                <input
                  type="text"
                  value={data.secondaryCtaText || ''}
                  onChange={(e) => setData({ ...data, secondaryCtaText: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Secondary CTA Route</label>
                <input
                  type="text"
                  value={data.secondaryCtaLink || ''}
                  onChange={(e) => setData({ ...data, secondaryCtaLink: e.target.value })}
                  className={`${inputCls} font-mono`}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {data.portrait && (
                <img src={data.portrait} alt="Hero portrait" className="h-20 w-auto object-contain rounded-lg bg-slate-950 p-1" />
              )}
              <div className="flex-1 min-w-[200px]">
                <label className={labelCls}>Hero Portrait Path</label>
                <input
                  type="text"
                  value={data.portrait || ''}
                  onChange={(e) => setData({ ...data, portrait: e.target.value })}
                  className={`${inputCls} font-mono text-xs`}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  setPickerConfig({
                    open: true,
                    accept: 'image/*',
                    onSelect: (url) => setData((prev) => ({ ...prev, portrait: url }))
                  })
                }
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                <FolderOpen className="w-3.5 h-3.5 inline mr-1" />
                Pick Image
              </button>
            </div>
          </div>

          {/* Section Headings & Visibility */}
          {[
            { key: 'strengthsSection', label: 'Prioritized Technical Strengths' },
            { key: 'certificationsSection', label: 'Verified Certifications Section' },
            { key: 'feedSection', label: 'Home Feed Section' }
          ].map(({ key, label }) => (
            <div key={key} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{label}</h3>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={data[key]?.visible !== false}
                    onChange={(e) =>
                      setData({ ...data, [key]: { ...(data[key] || {}), visible: e.target.checked } })
                    }
                  />
                  Visible on Home
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Badge</label>
                  <input
                    type="text"
                    value={data[key]?.badge || ''}
                    onChange={(e) =>
                      setData({ ...data, [key]: { ...(data[key] || {}), badge: e.target.value } })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Section Title</label>
                  <input
                    type="text"
                    value={data[key]?.title || ''}
                    onChange={(e) =>
                      setData({ ...data, [key]: { ...(data[key] || {}), title: e.target.value } })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Subtitle</label>
                <textarea
                  rows={2}
                  value={data[key]?.subtitle || ''}
                  onChange={(e) =>
                    setData({ ...data, [key]: { ...(data[key] || {}), subtitle: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
            </div>
          ))}

          {/* Contact Teaser */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Bottom Contact Teaser</h3>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={data.contactTeaser?.visible !== false}
                  onChange={(e) =>
                    setData({ ...data, contactTeaser: { ...(data.contactTeaser || {}), visible: e.target.checked } })
                  }
                />
                Visible
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Eyebrow</label>
                <input
                  type="text"
                  value={data.contactTeaser?.eyebrow || ''}
                  onChange={(e) =>
                    setData({ ...data, contactTeaser: { ...(data.contactTeaser || {}), eyebrow: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Headline</label>
                <input
                  type="text"
                  value={data.contactTeaser?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, contactTeaser: { ...(data.contactTeaser || {}), title: e.target.value } })
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={2}
                value={data.contactTeaser?.description || ''}
                onChange={(e) =>
                  setData({ ...data, contactTeaser: { ...(data.contactTeaser || {}), description: e.target.value } })
                }
                className={inputCls}
              />
            </div>
          </div>

          {/* Safe Section Ordering */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Section Display Order</h3>
            <div className="space-y-2">
              {(data.sectionOrder || ['hero', 'strengths', 'certifications', 'feed', 'contactTeaser']).map((sec, idx, arr) => (
                <div
                  key={sec}
                  className="flex items-center justify-between px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{sec}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => {
                        const next = [...arr];
                        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                        setData({ ...data, sectionOrder: next });
                      }}
                      className="p-1 text-slate-400 hover:text-brand-500 disabled:opacity-20"
                    >
                      <MoveUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === arr.length - 1}
                      onClick={() => {
                        const next = [...arr];
                        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                        setData({ ...data, sectionOrder: next });
                      }}
                      className="p-1 text-slate-400 hover:text-brand-500 disabled:opacity-20"
                    >
                      <MoveDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== ABOUT PAGE ==================== */}
      {section === 'about' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Page Badge</label>
              <input type="text" value={data.badge || ''} onChange={(e) => setData({ ...data, badge: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Role Label</label>
              <input type="text" value={data.roleLabel || ''} onChange={(e) => setData({ ...data, roleLabel: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Page Title</label>
              <input type="text" value={data.title || ''} onChange={(e) => setData({ ...data, title: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Page Description</label>
              <textarea rows={2} value={data.description || ''} onChange={(e) => setData({ ...data, description: e.target.value })} className={inputCls} />
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">About Portrait Image</span>
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={data.showPortrait !== false} onChange={(e) => setData({ ...data, showPortrait: e.target.checked })} />
                Show Portrait
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {data.portrait && <img src={data.portrait} alt="About profile" className="h-20 w-auto object-contain bg-slate-950 rounded-lg p-1" />}
              <input type="text" value={data.portrait || ''} onChange={(e) => setData({ ...data, portrait: e.target.value })} className={`${inputCls} flex-1 font-mono text-xs`} />
              <button
                type="button"
                onClick={() =>
                  setPickerConfig({
                    open: true,
                    accept: 'image/*',
                    onSelect: (url) => setData((prev) => ({ ...prev, portrait: url }))
                  })
                }
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                Pick Image
              </button>
            </div>
            <input type="text" value={data.portraitAlt || ''} onChange={(e) => setData({ ...data, portraitAlt: e.target.value })} placeholder="Portrait alt text" className={inputCls} />
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Analytical Philosophy Quote</span>
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={data.showPhilosophy !== false} onChange={(e) => setData({ ...data, showPhilosophy: e.target.checked })} />
                Visible
              </label>
            </div>
            <textarea rows={3} value={data.philosophyQuote || ''} onChange={(e) => setData({ ...data, philosophyQuote: e.target.value })} className={inputCls} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Biography & Focus Sections</h3>
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    sections: [
                      ...(data.sections || []),
                      { id: `sec-${Date.now()}`, title: 'New Section', icon: 'BarChart3', visible: true, paragraphs: [''], cards: [] }
                    ]
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400"
              >
                <Plus className="w-3.5 h-3.5" /> Add Section
              </button>
            </div>

            {(data.sections || []).map((sec, idx) => (
              <div key={sec.id || idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) => {
                      const next = [...data.sections];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setData({ ...data, sections: next });
                    }}
                    className={`${inputCls} font-bold`}
                  />
                  <label className="flex items-center gap-1.5 text-xs whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={sec.visible !== false}
                      onChange={(e) => {
                        const next = [...data.sections];
                        next[idx] = { ...next[idx], visible: e.target.checked };
                        setData({ ...data, sections: next });
                      }}
                    />
                    Visible
                  </label>
                  <button
                    type="button"
                    onClick={() => setData({ ...data, sections: data.sections.filter((_, i) => i !== idx) })}
                    className="p-1.5 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={(sec.paragraphs || []).join('\n\n')}
                  onChange={(e) => {
                    const next = [...data.sections];
                    next[idx] = {
                      ...next[idx],
                      paragraphs: e.target.value.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
                    };
                    setData({ ...data, sections: next });
                  }}
                  placeholder="Separate paragraphs with a blank line..."
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== RESUME & EDUCATION ==================== */}
      {section === 'resume' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Page Title</label>
              <input type="text" value={data.title || ''} onChange={(e) => setData({ ...data, title: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Profile Header Title</label>
              <input type="text" value={data.profileHeaderTitle || ''} onChange={(e) => setData({ ...data, profileHeaderTitle: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Page Description</label>
              <textarea rows={2} value={data.description || ''} onChange={(e) => setData({ ...data, description: e.target.value })} className={inputCls} />
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Resume PDF File</span>
            <div className="flex flex-wrap items-center gap-3">
              <input type="text" value={data.resumeUrl || ''} onChange={(e) => setData({ ...data, resumeUrl: e.target.value })} className={`${inputCls} flex-1 font-mono text-xs`} />
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-brand-600 text-white cursor-pointer">
                {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                <span>Upload PDF</span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => handleDirectUpload(e, (url) => setData((prev) => ({ ...prev, resumeUrl: url })))}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-6 pt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={data.showEducation !== false} onChange={(e) => setData({ ...data, showEducation: e.target.checked })} />
                Show Education
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={data.showCertifications !== false} onChange={(e) => setData({ ...data, showCertifications: e.target.checked })} />
                Show Certifications
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={data.showCompetencies !== false} onChange={(e) => setData({ ...data, showCompetencies: e.target.checked })} />
                Show Competencies Matrix
              </label>
            </div>
          </div>

          {/* Education Records */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Education Records</h3>
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    educationRecords: [
                      ...(data.educationRecords || []),
                      { id: `edu-${Date.now()}`, degree: '', institution: '', batch: '', location: '', verifiedGpa: '', cgpaNote: '', visible: true }
                    ]
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400"
              >
                <Plus className="w-3.5 h-3.5" /> Add Education
              </button>
            </div>

            {(data.educationRecords || []).map((edu, idx) => (
              <div key={edu.id || idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={edu.degree || ''}
                    onChange={(e) => {
                      const next = [...data.educationRecords];
                      next[idx] = { ...next[idx], degree: e.target.value };
                      setData({ ...data, educationRecords: next });
                    }}
                    placeholder="Degree"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={edu.institution || ''}
                    onChange={(e) => {
                      const next = [...data.educationRecords];
                      next[idx] = { ...next[idx], institution: e.target.value };
                      setData({ ...data, educationRecords: next });
                    }}
                    placeholder="Institution"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={edu.batch || ''}
                    onChange={(e) => {
                      const next = [...data.educationRecords];
                      next[idx] = { ...next[idx], batch: e.target.value };
                      setData({ ...data, educationRecords: next });
                    }}
                    placeholder="Study Period (e.g. 2022–2026)"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={edu.verifiedGpa || ''}
                    onChange={(e) => {
                      const next = [...data.educationRecords];
                      next[idx] = { ...next[idx], verifiedGpa: e.target.value };
                      setData({ ...data, educationRecords: next });
                    }}
                    placeholder="GPA / Standing"
                    className={inputCls}
                  />
                </div>
                <textarea
                  rows={2}
                  value={edu.cgpaNote || ''}
                  onChange={(e) => {
                    const next = [...data.educationRecords];
                    next[idx] = { ...next[idx], cgpaNote: e.target.value };
                    setData({ ...data, educationRecords: next });
                  }}
                  placeholder="Academic notes"
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== CONTACT PAGE ==================== */}
      {section === 'contact' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Page Title</label>
              <input type="text" value={data.title || ''} onChange={(e) => setData({ ...data, title: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Direct Email Address</label>
              <input type="email" value={data.email || ''} onChange={(e) => setData({ ...data, email: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input type="text" value={data.location || ''} onChange={(e) => setData({ ...data, location: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Timezone</label>
              <input type="text" value={data.timezone || ''} onChange={(e) => setData({ ...data, timezone: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input type="url" value={data.github || ''} onChange={(e) => setData({ ...data, github: e.target.value })} className={`${inputCls} font-mono text-xs`} />
            </div>
            <div>
              <label className={labelCls}>LinkedIn URL</label>
              <input type="url" value={data.linkedin || ''} onChange={(e) => setData({ ...data, linkedin: e.target.value })} className={`${inputCls} font-mono text-xs`} />
            </div>
            <div>
              <label className={labelCls}>YouTube URL (optional)</label>
              <input type="url" value={data.youtube || ''} onChange={(e) => setData({ ...data, youtube: e.target.value })} className={`${inputCls} font-mono text-xs`} />
            </div>
            <div>
              <label className={labelCls}>Composer CTA Button Text</label>
              <input type="text" value={data.ctaButtonText || ''} onChange={(e) => setData({ ...data, ctaButtonText: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Contact Page Description</label>
              <textarea rows={2} value={data.description || ''} onChange={(e) => setData({ ...data, description: e.target.value })} className={inputCls} />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={data.showSocials !== false} onChange={(e) => setData({ ...data, showSocials: e.target.checked })} />
              Show Social Profiles
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={data.showLocation !== false} onChange={(e) => setData({ ...data, showLocation: e.target.checked })} />
              Show Location & Timezone
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={data.showComposer !== false} onChange={(e) => setData({ ...data, showComposer: e.target.checked })} />
              Show Email Composer
            </label>
          </div>
        </div>
      )}

      {/* ==================== GLOBAL SETTINGS ==================== */}
      {section === 'settings' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Portfolio Owner Display Name</label>
              <input type="text" value={data.ownerName || ''} onChange={(e) => setData({ ...data, ownerName: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Primary Role Label</label>
              <input type="text" value={data.role || ''} onChange={(e) => setData({ ...data, role: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Brand Initials (Header & Footer Badge)</label>
              <input type="text" maxLength={4} value={data.brandInitials || ''} onChange={(e) => setData({ ...data, brandInitials: e.target.value })} className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className={labelCls}>Footer Subtext</label>
              <input type="text" value={data.footerSubtext || ''} onChange={(e) => setData({ ...data, footerSubtext: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Global Tagline</label>
              <input type="text" value={data.tagline || ''} onChange={(e) => setData({ ...data, tagline: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Footer Copyright / Integrity Note</label>
              <input type="text" value={data.footerNote || ''} onChange={(e) => setData({ ...data, footerNote: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Default SEO Title</label>
              <input type="text" value={data.defaultSeoTitle || ''} onChange={(e) => setData({ ...data, defaultSeoTitle: e.target.value })} className={inputCls} />
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Default SEO Meta Description</label>
              <textarea rows={2} value={data.defaultSeoDescription || ''} onChange={(e) => setData({ ...data, defaultSeoDescription: e.target.value })} className={inputCls} />
            </div>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={pickerConfig.open}
        accept={pickerConfig.accept}
        onClose={() => setPickerConfig({ ...pickerConfig, open: false })}
        onSelect={(url) => {
          if (pickerConfig.onSelect) pickerConfig.onSelect(url);
        }}
      />
    </form>
  );
}
