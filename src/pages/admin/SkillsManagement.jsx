import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  Save,
  X
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function SkillsManagement() {
  const { skills, saveSkills } = usePortfolio();
  const [categories, setCategories] = useState(() => JSON.parse(JSON.stringify(skills)));
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Modal / Form state for Add/Edit Skill
  const [skillModal, setSkillModal] = useState({
    isOpen: false,
    isEdit: false,
    categoryIndex: 0,
    skillIndex: -1,
    data: { name: '', level: 'Core', notes: '', visibility: true }
  });

  // Modal / Form state for Add/Edit Category
  const [catModal, setCatModal] = useState({
    isOpen: false,
    isEdit: false,
    categoryIndex: -1,
    data: { category: '', headline: '', description: '', prominent: false }
  });

  const levelOptions = ['Core', 'Advanced', 'Proficient', 'Working Knowledge'];

  // Save changes to backend
  const persistChanges = async (newCategories) => {
    setIsSaving(true);
    try {
      await saveSkills(newCategories);
      setCategories(newCategories);
      setFeedback({ type: 'success', message: 'Skills & Toolbox updated successfully!' });
      setTimeout(() => setFeedback({ type: '', message: '' }), 3500);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to save changes.' });
    } finally {
      setIsSaving(false);
    }
  };

  // Add / Edit Skill Save
  const handleSaveSkill = () => {
    if (!skillModal.data.name.trim()) return;

    const updated = JSON.parse(JSON.stringify(categories));
    const cat = updated[skillModal.categoryIndex];

    if (skillModal.isEdit) {
      cat.skills[skillModal.skillIndex] = { ...skillModal.data };
    } else {
      cat.skills.push({ ...skillModal.data });
    }

    setSkillModal({ ...skillModal, isOpen: false });
    persistChanges(updated);
  };

  // Remove Skill
  const handleRemoveSkill = (catIdx, skillIdx) => {
    const updated = JSON.parse(JSON.stringify(categories));
    updated[catIdx].skills.splice(skillIdx, 1);
    persistChanges(updated);
  };

  // Toggle Skill Visibility
  const handleToggleSkillVisibility = (catIdx, skillIdx) => {
    const updated = JSON.parse(JSON.stringify(categories));
    const skill = updated[catIdx].skills[skillIdx];
    skill.visibility = skill.visibility === false ? true : false;
    persistChanges(updated);
  };

  // Add / Edit Category Save
  const handleSaveCategory = () => {
    if (!catModal.data.category.trim()) return;

    const updated = JSON.parse(JSON.stringify(categories));

    if (catModal.isEdit) {
      updated[catModal.categoryIndex] = {
        ...updated[catModal.categoryIndex],
        ...catModal.data
      };
    } else {
      updated.push({
        ...catModal.data,
        skills: []
      });
    }

    setCatModal({ ...catModal, isOpen: false });
    persistChanges(updated);
  };

  // Remove Category
  const handleRemoveCategory = (catIdx) => {
    if (!window.confirm(`Are you sure you want to remove category "${categories[catIdx].category}"?`)) {
      return;
    }
    const updated = JSON.parse(JSON.stringify(categories));
    updated.splice(catIdx, 1);
    persistChanges(updated);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Skills & Toolbox Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Organize analytical capabilities, machine learning workflows, and supporting tools by category hierarchy.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCatModal({
              isOpen: true,
              isEdit: false,
              categoryIndex: -1,
              data: { category: '', headline: 'Specialization Focus', description: '', prominent: false }
            })}
            className="inline-flex items-center px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            <span>Add Category</span>
          </button>
        </div>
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

      {/* Categories Accordion/Cards */}
      <div className="space-y-8">
        {categories.map((cat, catIdx) => (
          <div
            key={catIdx}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden"
          >
            {/* Category Header */}
            <div className="p-6 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
                    {cat.headline || 'Domain Category'}
                  </span>
                  {cat.prominent && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-brand-500 text-white">
                      Priority Category
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {cat.category}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
                  {cat.description}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => setSkillModal({
                    isOpen: true,
                    isEdit: false,
                    categoryIndex: catIdx,
                    skillIndex: -1,
                    data: { name: '', level: 'Core', notes: '', visibility: true }
                  })}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-colors shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  <span>Add Skill</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCatModal({
                    isOpen: true,
                    isEdit: true,
                    categoryIndex: catIdx,
                    data: { ...cat }
                  })}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  title="Edit category info"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleRemoveCategory(catIdx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  title="Remove category"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Skills Table / List */}
            <div className="p-6">
              {cat.skills && cat.skills.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cat.skills.map((skill, skillIdx) => (
                    <div
                      key={skillIdx}
                      className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all ${
                        skill.visibility === false
                          ? 'opacity-60 bg-slate-100/50 dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-800'
                          : 'bg-slate-50/60 dark:bg-slate-850 border-slate-200/80 dark:border-slate-800'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white">
                            {skill.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                          {skill.notes}
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-1.5 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => handleToggleSkillVisibility(catIdx, skillIdx)}
                          className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                          title={skill.visibility === false ? 'Hidden from public' : 'Publicly visible'}
                        >
                          {skill.visibility === false ? (
                            <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                          ) : (
                            <Eye className="w-3.5 h-3.5 text-emerald-500" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSkillModal({
                            isOpen: true,
                            isEdit: true,
                            categoryIndex: catIdx,
                            skillIndex: skillIdx,
                            data: { ...skill }
                          })}
                          className="p-1 rounded text-slate-400 hover:text-brand-600"
                          title="Edit skill"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(catIdx, skillIdx)}
                          className="p-1 rounded text-slate-400 hover:text-rose-500"
                          title="Delete skill"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-slate-400">
                  No skills in this category yet. Click "Add Skill" above.
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* SKILL ADD / EDIT MODAL */}
      {skillModal.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSkillModal({ ...skillModal, isOpen: false })}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-left space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {skillModal.isEdit ? 'Edit Skill' : 'Add New Skill'}
              </h3>
              <button
                type="button"
                onClick={() => setSkillModal({ ...skillModal, isOpen: false })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={skillModal.data.name}
                  onChange={(e) => setSkillModal({
                    ...skillModal,
                    data: { ...skillModal.data, name: e.target.value }
                  })}
                  placeholder="e.g. SQL, Power BI, Python..."
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Proficiency Level
                </label>
                <select
                  value={skillModal.data.level}
                  onChange={(e) => setSkillModal({
                    ...skillModal,
                    data: { ...skillModal.data, level: e.target.value }
                  })}
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  {levelOptions.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Notes / Technical Description
                </label>
                <textarea
                  rows={3}
                  value={skillModal.data.notes}
                  onChange={(e) => setSkillModal({
                    ...skillModal,
                    data: { ...skillModal.data, notes: e.target.value }
                  })}
                  placeholder="Specific libraries, query types, modeling techniques..."
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={skillModal.data.visibility !== false}
                  onChange={(e) => setSkillModal({
                    ...skillModal,
                    data: { ...skillModal.data, visibility: e.target.checked }
                  })}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                />
                <span>Publicly Visible</span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSkillModal({ ...skillModal, isOpen: false })}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSkill}
                className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-brand-600 hover:bg-brand-500"
              >
                Save Skill
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY ADD / EDIT MODAL */}
      {catModal.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setCatModal({ ...catModal, isOpen: false })}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-left space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {catModal.isEdit ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button
                type="button"
                onClick={() => setCatModal({ ...catModal, isOpen: false })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={catModal.data.category}
                  onChange={(e) => setCatModal({
                    ...catModal,
                    data: { ...catModal.data, category: e.target.value }
                  })}
                  placeholder="e.g. Data Analytics"
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Headline Tag
                </label>
                <input
                  type="text"
                  value={catModal.data.headline}
                  onChange={(e) => setCatModal({
                    ...catModal,
                    data: { ...catModal.data, headline: e.target.value }
                  })}
                  placeholder="e.g. Primary Core Strength"
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={catModal.data.description}
                  onChange={(e) => setCatModal({
                    ...catModal,
                    data: { ...catModal.data, description: e.target.value }
                  })}
                  placeholder="Brief description of this domain..."
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={catModal.data.prominent}
                  onChange={(e) => setCatModal({
                    ...catModal,
                    data: { ...catModal.data, prominent: e.target.checked }
                  })}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
                />
                <span>Prominent Visual Emphasis</span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCatModal({ ...catModal, isOpen: false })}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCategory}
                className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-brand-600 hover:bg-brand-500"
              >
                Save Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

