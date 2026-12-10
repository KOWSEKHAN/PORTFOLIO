import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Youtube,
  Send,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  MapPin,
  Clock,
  Globe
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import PageHeader from '../components/PageHeader';

export default function Contact() {
  const { personalInfo, contactSettings } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');

  const badge = contactSettings?.badge || 'Direct Inquiry';
  const title = contactSettings?.title || 'Get in Touch';
  const description =
    contactSettings?.description ||
    'Whether you have an opportunity in Data Analytics, a technical question about one of my predictive projects, or an analytical collaboration in mind, I look forward to connecting.';
  const email = contactSettings?.email || personalInfo.email;
  const location = contactSettings?.location || 'Coimbatore, Tamil Nadu, India';
  const timezone = contactSettings?.timezone || 'Indian Standard Time (IST / UTC+5:30)';
  const github = contactSettings?.github ?? personalInfo.socials.github;
  const linkedin = contactSettings?.linkedin ?? personalInfo.socials.linkedin;
  const youtube = contactSettings?.youtube ?? personalInfo.socials.youtube;
  const extraLinks = Array.isArray(contactSettings?.extraLinks) ? contactSettings.extraLinks : [];
  const composerHeading = contactSettings?.composerHeading || 'Send a Structured Message';
  const composerDescription =
    contactSettings?.composerDescription ||
    'This form prepares your message and opens your default mail client directly with all fields formatted. No mock forms that silently drop submissions.';
  const ctaButtonText = contactSettings?.ctaButtonText || 'Open in Email Client to Send';
  const showComposer = contactSettings?.showComposer !== false;
  const showSocials = contactSettings?.showSocials !== false;
  const showLocation = contactSettings?.showLocation !== false;

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleComposeMail = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject || 'Inquiry regarding Data Analyst Role'
    )}&body=${encodeURIComponent(
      `Hello ${personalInfo.name.split(' ')[0]},\n\n${message}\n\nBest regards,\n${senderName || 'A Collaborator'}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <PageHeader badge={badge} title={title} description={description} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Contact Details & Profiles */}
        <div className={`${showComposer ? 'lg:col-span-5' : 'lg:col-span-12 max-w-xl mx-auto w-full'} space-y-6`}>
          {/* Primary Email Card */}
          <div className="p-6 rounded-2xl border border-brand-500/30 bg-gradient-to-b from-brand-50/40 to-white dark:from-brand-950/20 dark:to-slate-900 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
                Primary Contact
              </span>
              <span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Active Response
              </span>
            </div>

            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Direct Email Address</div>
              <a
                href={`mailto:${email}`}
                className="text-lg font-bold text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors break-all"
              >
                {email}
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={`mailto:${email}`}
                className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold text-center bg-brand-600 text-white hover:bg-brand-500 transition-colors shadow-sm"
              >
                Send Email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Profiles Grid */}
          {showSocials && (
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                Verified Profiles
              </h2>

              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 transition-all flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:text-brand-500 transition-colors">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        GitHub Profile
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate max-w-[200px]">
                        {github.replace(/^https?:\/\/(www\.)?/, '')}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors" />
                </a>
              )}

              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 transition-all flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:text-brand-500 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        LinkedIn Network
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate max-w-[200px]">
                        {linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors" />
                </a>
              )}

              {youtube ? (
                <a
                  href={youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 transition-all flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-500">
                      <Youtube className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        YouTube Channel
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate max-w-[200px]">
                        {youtube.replace(/^https?:\/\/(www\.)?/, '')}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors" />
                </a>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                      <Youtube className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                        YouTube Channel
                      </div>
                      <div className="text-xs text-slate-400 font-mono">
                        Channel & project walkthroughs in development
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-500">
                    Upcoming
                  </span>
                </div>
              )}

              {extraLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 transition-all flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:text-brand-500">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {link.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate max-w-[200px]">
                        {link.url.replace(/^https?:\/\/(www\.)?/, '')}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors" />
                </a>
              ))}
            </div>
          )}

          {/* Location & Timezone */}
          {showLocation && (
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-500" />
                <span>{timezone}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Transparent Email Composer */}
        {showComposer && (
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400 mb-1">
                  <MessageSquare className="w-4 h-4" />
                  <span>Direct Mail Composer</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {composerHeading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {composerDescription}
                </p>
              </div>

              <form onSubmit={handleComposeMail} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex Smith, Recruiter / Engineering Lead"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Opportunity: Data Analyst at [Company Name]"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Message Details
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, project collaboration, or data questions..."
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-all shadow-md shadow-brand-500/20"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    <span>{ctaButtonText}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
