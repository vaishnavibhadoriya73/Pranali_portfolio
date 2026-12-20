import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-[#100D19] border-t border-[#A78BFA]/12 py-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-[0.1em] text-[#F5F3FF] mb-1.5">
            {PROFILE.fullName}
          </p>
          <p className="text-sm text-[#D8B4FE]">
            Designed with curiosity. Built with intelligence.
          </p>
        </div>

        <div className="flex flex-col items-center sm:items-end gap-3">
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Pranali Fande"
              className="w-9 h-9 rounded-lg bg-[#191426] border border-[#A78BFA]/16 text-[#B7AEC9] hover:text-[#F5F3FF] hover:border-[#D8B4FE]/40 flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pranali Fande LinkedIn profile"
              className="w-9 h-9 rounded-lg bg-[#191426] border border-[#A78BFA]/16 text-[#B7AEC9] hover:text-[#F5F3FF] hover:border-[#D8B4FE]/40 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pranali Fande GitHub profile"
              className="w-9 h-9 rounded-lg bg-[#191426] border border-[#A78BFA]/16 text-[#B7AEC9] hover:text-[#F5F3FF] hover:border-[#D8B4FE]/40 flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-[#B7AEC9]">
            © 2026 Pranali Fande. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
