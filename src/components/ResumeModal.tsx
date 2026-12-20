import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_URL,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ open, onClose, onDownload }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0812]/82 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-[#191426] border border-[#A78BFA]/28 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#A78BFA]/15 bg-[#151022]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#8B5CF6]/18 border border-[#A78BFA]/25 text-[#D8B4FE] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="font-display text-base sm:text-lg font-semibold text-[#F5F3FF] truncate"
              >
                {PROFILE.fullName} — Resume
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center p-1 rounded-lg bg-[#211B30] border border-[#A78BFA]/15">
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'summary'
                    ? 'bg-[#A78BFA] text-[#100D19] font-semibold'
                    : 'text-[#B7AEC9] hover:text-[#F5F3FF]'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-[#A78BFA] text-[#100D19] font-semibold'
                    : 'text-[#B7AEC9] hover:text-[#F5F3FF]'
                }`}
              >
                PDF File
              </button>
            </div>

            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A78BFA] text-[#100D19] text-xs font-semibold hover:bg-[#D8B4FE] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="w-9 h-9 rounded-lg bg-[#211B30] border border-[#A78BFA]/20 text-[#F5F3FF] hover:text-[#D8B4FE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {viewMode === 'pdf' ? (
          <div className="flex-1 min-h-[60vh] bg-[#100D19] flex flex-col">
            <iframe
              src={RESUME_PDF_URL}
              title="Pranali Fande Resume PDF"
              className="w-full flex-1 min-h-[62vh] border-0"
            />
            <div className="px-6 py-3 border-t border-[#A78BFA]/12 bg-[#151022] flex items-center justify-between text-xs text-[#B7AEC9]">
              <span>If the embedded viewer does not render in your browser, download or open directly.</span>
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D8B4FE] hover:text-[#F5F3FF] whitespace-nowrap ml-4"
              >
                <span>Open PDF</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 text-sm">
            {/* Resume header — NO residential address displayed */}
            <div className="pb-6 border-b border-[#A78BFA]/16">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#F5F3FF]">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1.5 text-sm text-[#D8B4FE]">{PROFILE.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#B7AEC9]">
                <span>{PROFILE.phone}</span>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F5F3FF]">
                  {PROFILE.email}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F3FF]"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F3FF]"
                >
                  {PROFILE.githubLabel}
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-2">
                Objective
              </h4>
              <p className="text-[#D8D0E6] leading-relaxed">{PROFILE.objective}</p>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-3">
                Education
              </h4>
              <div className="space-y-4">
                {EDUCATION_HISTORY.map((edu) => (
                  <div key={edu.institution} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <p className="font-semibold text-[#F5F3FF]">{edu.institution}</p>
                      <p className="text-[#B7AEC9]">{edu.qualification}</p>
                    </div>
                    <div className="sm:text-right text-xs text-[#D8B4FE] font-mono tabular-nums shrink-0">
                      <p>{edu.period}</p>
                      <p className="text-[#B7AEC9] mt-0.5">{edu.score}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-3">
                Technical Skills
              </h4>
              <div className="space-y-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <p key={cat.id} className="text-[#D8D0E6]">
                    <span className="font-semibold text-[#F5F3FF]">{cat.title}: </span>
                    <span className="text-[#B7AEC9]">{cat.skills.join(', ')}</span>
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-3">
                Academic Projects
              </h4>
              <div className="space-y-4">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <p className="font-semibold text-[#F5F3FF]">
                      {proj.title}{' '}
                      <span className="text-xs font-normal text-[#A78BFA]">
                        · {proj.category}
                      </span>
                    </p>
                    <p className="text-[#B7AEC9] mt-1 leading-relaxed">{proj.description}</p>
                    <p className="text-xs text-[#D8B4FE]/85 mt-1">
                      Tech: {proj.technologies.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-3">
                Internships &amp; Industrial Training
              </h4>
              <div className="space-y-3">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <p className="font-semibold text-[#F5F3FF]">
                      {exp.role}{' '}
                      <span className="text-xs font-normal text-[#B7AEC9]">· {exp.mode}</span>
                    </p>
                    <p className="text-[#B7AEC9] mt-0.5">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-2">
                Certifications &amp; Workshops
              </h4>
              <p className="text-[#B7AEC9] leading-relaxed">
                {CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
