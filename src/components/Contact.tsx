import { type FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(field === 'email' ? 'Email copied to clipboard' : 'Phone number copied');
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      onNotify('Unable to copy automatically — please select and copy.');
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete all fields before sending your message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    onNotify('Message prepared — ready to send via email.');
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 bg-[#191426]/65 border-t border-[#A78BFA]/10 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full bg-[#8B5CF6]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
              07. Connect
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F3FF] mb-4">
              Let&apos;s Build Something Intelligent.
            </h2>
            <p className="text-base sm:text-[17px] leading-[1.68] text-[#B7AEC9]">
              Have an interesting idea, opportunity or collaboration in mind? Let&apos;s connect.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: Direct contact channels */}
          <Reveal delay={60} className="lg:col-span-5">
            <div className="space-y-4">
              <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/16 border border-[#A78BFA]/22 text-[#D8B4FE] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono tracking-[0.12em] text-[#A78BFA] mb-0.5">
                      Email
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F5F3FF] group-hover:text-[#D8B4FE] transition-colors truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="w-9 h-9 rounded-lg bg-[#191426] border border-[#A78BFA]/18 text-[#B7AEC9] hover:text-[#F5F3FF] hover:border-[#D8B4FE]/40 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#D8B4FE]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4">
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/16 border border-[#A78BFA]/22 text-[#D8B4FE] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono tracking-[0.12em] text-[#A78BFA] mb-0.5">
                      Phone
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F5F3FF] group-hover:text-[#D8B4FE] transition-colors tabular-nums">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="w-9 h-9 rounded-lg bg-[#191426] border border-[#A78BFA]/18 text-[#B7AEC9] hover:text-[#F5F3FF] hover:border-[#D8B4FE]/40 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#D8B4FE]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group surface-card rounded-2xl p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/16 border border-[#A78BFA]/22 text-[#D8B4FE] flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono tracking-[0.12em] text-[#A78BFA] mb-0.5">
                      LinkedIn
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F5F3FF] group-hover:text-[#D8B4FE] transition-colors truncate">
                      {PROFILE.displayName}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B7AEC9] group-hover:text-[#D8B4FE] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group surface-card rounded-2xl p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/16 border border-[#A78BFA]/22 text-[#D8B4FE] flex items-center justify-center shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono tracking-[0.12em] text-[#A78BFA] mb-0.5">
                      GitHub
                    </p>
                    <p className="text-sm sm:text-[15px] font-medium text-[#F5F3FF] group-hover:text-[#D8B4FE] transition-colors truncate">
                      {PROFILE.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B7AEC9] group-hover:text-[#D8B4FE] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="pt-2 px-1 text-xs text-[#B7AEC9]">
                Full Name: <span className="text-[#F5F3FF] font-medium">{PROFILE.displayName}</span>
              </div>
            </div>
          </Reveal>

          {/* Right column: Interactive contact form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="surface-glass rounded-3xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-[#A78BFA]/18 border border-[#D8B4FE]/35 text-[#D8B4FE] flex items-center justify-center mx-auto mb-5">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] mb-3">
                    Message Ready to Send
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#B7AEC9] leading-relaxed mb-7">
                    Thank you, {name}. Click below to open your email client with this message addressed to{' '}
                    <span className="text-[#F5F3FF]">{PROFILE.email}</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#A78BFA] text-[#100D19] text-sm font-semibold hover:bg-[#D8B4FE] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-3 rounded-xl bg-[#211B30] border border-[#A78BFA]/22 text-sm font-medium text-[#F5F3FF] hover:border-[#D8B4FE]/45 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono tracking-[0.12em] text-[#D8B4FE] mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        required
                        className="w-full rounded-xl bg-[#100D19]/80 border border-[#A78BFA]/20 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-[#B7AEC9]/45 focus:outline-none focus:border-[#D8B4FE] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono tracking-[0.12em] text-[#D8B4FE] mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-xl bg-[#100D19]/80 border border-[#A78BFA]/20 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-[#B7AEC9]/45 focus:outline-none focus:border-[#D8B4FE] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono tracking-[0.12em] text-[#D8B4FE] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Internship opportunity, collaboration, or inquiry"
                      required
                      className="w-full rounded-xl bg-[#100D19]/80 border border-[#A78BFA]/20 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-[#B7AEC9]/45 focus:outline-none focus:border-[#D8B4FE] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono tracking-[0.12em] text-[#D8B4FE] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your idea, role, or project..."
                      required
                      className="w-full rounded-xl bg-[#100D19]/80 border border-[#A78BFA]/20 px-4 py-3 text-sm text-[#F5F3FF] placeholder:text-[#B7AEC9]/45 focus:outline-none focus:border-[#D8B4FE] transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-[#FCA5A5]">
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#B7AEC9]">
                      Direct response via {PROFILE.email}
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#A78BFA] text-[#100D19] text-sm font-semibold hover:bg-[#D8B4FE] active:scale-[0.98] transition-all duration-200 shadow-[0_10px_28px_-10px_rgba(167,139,250,0.7)] cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
