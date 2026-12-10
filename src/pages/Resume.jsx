import React, { useState } from 'react';
import {
  FileText,
  Download,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Info
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import PageHeader from '../components/PageHeader';
import VerifiedCertificationsSection from '../components/VerifiedCertificationsSection';

export default function Resume() {
  const { personalInfo, certifications, skills, resumeSettings } = usePortfolio();
  const [downloadNotice, setDownloadNotice] = useState(false);

  const badge = resumeSettings?.badge || 'Verified Credentials';
  const title = resumeSettings?.title || 'Resume & Certifications';
  const description =
    resumeSettings?.description ||
    'Comprehensive summary of formal education, accredited machine learning and data mining certifications, and core competencies.';
  const profileHeaderTitle = resumeSettings?.profileHeaderTitle || 'Official Profile & Curriculum Vitae';
  const profileHeaderSubtitle =
    resumeSettings?.profileHeaderSubtitle || 'Data Analyst Profile • Updated for 2026 Graduating Cohort';
  const resumeUrl = resumeSettings?.resumeUrl || '/assets/resume.pdf';
  const downloadFilename = resumeSettings?.downloadFilename || 'Kowsekhan_KR_Resume.pdf';

  const showEducation = resumeSettings?.showEducation !== false;
  const showCertifications = resumeSettings?.showCertifications !== false;
  const showCompetencies = resumeSettings?.showCompetencies !== false;

  const educationRecords =
    Array.isArray(resumeSettings?.educationRecords) && resumeSettings.educationRecords.length > 0
      ? resumeSettings.educationRecords.filter((e) => e.visible !== false)
      : [personalInfo.education];

  const handleDownload = () => {
    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 6000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <PageHeader badge={badge} title={title} description={description} />

      {/* Action Bar: Download & Document Status */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm gap-4 mb-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {profileHeaderTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {profileHeaderSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => window.print()}
            type="button"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <FileText className="w-4 h-4 mr-2 text-slate-500" />
            <span>Print / Save PDF</span>
          </button>

          {resumeUrl && (
            <a
              href={resumeUrl}
              download={downloadFilename}
              onClick={handleDownload}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4 mr-2" />
              <span>Download CV</span>
            </a>
          )}
        </div>
      </div>

      {downloadNotice && (
        <div className="mb-8 p-4 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 text-xs text-cyan-800 dark:text-cyan-300 flex items-start gap-2.5 animate-fadeIn">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <div>
            <strong>Resume File Note:</strong> Download points to{' '}
            <code className="font-mono bg-cyan-100 dark:bg-cyan-900 px-1 py-0.5 rounded">{resumeUrl}</code>.
            You can upload a PDF via the Admin CMS (Resume & Education or Media Library), or use &quot;Print / Save PDF&quot;.
          </div>
        </div>
      )}

      {/* Main Resume Content Layout */}
      <div className="space-y-10">
        {/* SECTION 1: EDUCATION */}
        {showEducation && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
              <GraduationCap className="w-5 h-5 text-brand-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Education</h2>
            </div>

            <div className="space-y-4">
              {educationRecords.map((edu, idx) => (
                <div
                  key={edu.id || idx}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                      <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 sm:text-right">
                      <div>{edu.batch}</div>
                      <div>{edu.location}</div>
                    </div>
                  </div>

                  {(edu.verifiedGpa || edu.cgpaNote) && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs space-y-1">
                      {edu.verifiedGpa && (
                        <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span>Verified Provisional Standing: {edu.verifiedGpa}</span>
                        </div>
                      )}
                      {edu.cgpaNote && (
                        <p className="text-slate-600 dark:text-slate-400">{edu.cgpaNote}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 2: VERIFIED CERTIFICATIONS (SHARED CANONICAL RECORDS) */}
        {showCertifications && (
          <section className="space-y-4">
            <VerifiedCertificationsSection
              certifications={certifications}
              compactHeader={true}
            />
          </section>
        )}

        {/* SECTION 3: CORE ANALYTICAL COMPETENCIES SUMMARY */}
        {showCompetencies && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Competencies Matrix
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.slice(0, 2).map((category) => (
                <div
                  key={category.category}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {category.category}
                    </h3>
                    <span className="text-[11px] font-mono text-brand-600 dark:text-brand-400 font-semibold">
                      {category.headline}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(category.skills || [])
                      .filter((s) => s.visibility !== false)
                      .map((s) => (
                        <span
                          key={s.name}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 font-mono"
                        >
                          {s.name}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
