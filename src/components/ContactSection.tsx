import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  STUDIO_EMAIL,
  STUDIO_PHONE,
  STUDIO_PHONE_RAW,
} from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

type ProjectType =
  | 'Web Platform'
  | 'Brand & Design'
  | 'Mobile / Interactive App'
  | 'Full Package';

const PROJECT_TYPES: ProjectType[] = [
  'Web Platform',
  'Brand & Design',
  'Mobile / Interactive App',
  'Full Package',
];

interface SubmittedInquiry {
  name: string;
  contact: string;
  projectType: ProjectType;
  brief: string;
  referenceCode: string;
}

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('Web Platform');
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_PHONE);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      setCopiedPhone(false);
    }
  };

  const validateContact = (val: string): boolean => {
    const trimmed = val.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[+\d\s()-]{7,20}$/;
    return emailPattern.test(trimmed) || phonePattern.test(trimmed);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name or company name.');
      return;
    }

    if (!validateContact(contact)) {
      setErrorMsg('Please enter a valid email address or WhatsApp number.');
      return;
    }

    if (brief.trim().length < 15) {
      setErrorMsg(
        'Please share a brief overview of your project goals (at least 15 characters).'
      );
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const code = `OP-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmitted({
        name: name.trim(),
        contact: contact.trim(),
        projectType,
        brief: brief.trim(),
        referenceCode: code,
      });
      setIsSubmitting(false);
    }, 320);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setProjectType('Web Platform');
    setBrief('');
    setErrorMsg(null);
    setSubmitted(null);
  };

  const whatsappPrefillUrl = `https://wa.me/${STUDIO_PHONE_RAW}?text=${encodeURIComponent(
    'Hello OPSSY WEB D3V, I have a project idea I would like to discuss.'
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#00D2FF]">
            04 / START A PROJECT
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Invitation & Instant Channels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.12] tracking-tight text-[#F4F7FB] [text-wrap:balance]">
              Have a platform, brand, or product idea ready to build?
            </h2>

            <p className="mt-5 text-base leading-[1.68] text-[#94A3B8]">
              Share your scope, timeline, or rough concept. You&apos;ll get a
              direct, realistic engineering and design roadmap within 24 hours.
            </p>

            {/* Quick Direct Actions */}
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#101726] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 text-[#00D2FF] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                      Studio Email
                    </p>
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="text-sm font-medium text-[#F4F7FB] hover:text-[#00D2FF] transition-colors truncate block"
                    >
                      {STUDIO_EMAIL}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy studio email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#090D16] px-3 py-2 text-xs font-medium text-[#F4F7FB] hover:border-[#00D2FF]/50 hover:text-[#00D2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00D2FF]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#101726] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="h-4 w-4 text-[#00D2FF] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                      Phone / Direct Line
                    </p>
                    <a
                      href={`tel:+${STUDIO_PHONE_RAW}`}
                      className="font-mono-tech text-sm font-medium text-[#F4F7FB] hover:text-[#00D2FF] transition-colors truncate block"
                    >
                      {STUDIO_PHONE}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy studio phone number"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#090D16] px-3 py-2 text-xs font-medium text-[#F4F7FB] hover:border-[#00D2FF]/50 hover:text-[#00D2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00D2FF]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={whatsappPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#101726] p-4 hover:border-[#00D2FF]/45 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MessageSquare className="h-4 w-4 text-[#00D2FF] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                      Direct WhatsApp
                    </p>
                    <p className="text-sm font-medium text-[#F4F7FB] truncate">
                      Chat on WhatsApp · {STUDIO_PHONE}
                    </p>
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 text-[#94A3B8] group-hover:text-[#00D2FF] group-hover:translate-x-1 transition-all shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Project Inquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#101726] p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-4">
                  <div className="inline-flex items-center gap-2 text-[#00D2FF] font-mono-tech text-xs uppercase tracking-[0.12em]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Brief Received · Ref {submitted.referenceCode}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F4F7FB] mt-3">
                    Thanks, {submitted.name}. Your project brief is ready for
                    review.
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                    We&apos;ve logged your inquiry for{' '}
                    <span className="text-[#F4F7FB] font-medium">
                      {submitted.projectType}
                    </span>{' '}
                    and will follow up via{' '}
                    <span className="text-[#F4F7FB] font-medium">
                      {submitted.contact}
                    </span>{' '}
                    within one business day.
                  </p>

                  <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#090D16] p-4">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#94A3B8] mb-1.5">
                      Submitted Summary
                    </p>
                    <p className="text-sm text-[#F4F7FB]/90 leading-relaxed">
                      {submitted.brief}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#090D16] px-5 py-2.5 text-sm font-medium text-[#F4F7FB] hover:border-[#00D2FF]/50 hover:text-[#00D2FF] transition-colors cursor-pointer min-h-[44px]"
                    >
                      Send Another Inquiry
                    </button>

                    <a
                      href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                        `[${submitted.projectType}] Project Brief from ${submitted.name}`
                      )}&body=${encodeURIComponent(submitted.brief)}`}
                      className="text-sm font-medium text-[#00D2FF] hover:text-[#F4F7FB] transition-colors"
                    >
                      Open in Email Client →
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono-tech text-xs text-[#94A3B8] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Adebayo Adeyemi"
                        className="w-full rounded-xl border border-white/10 bg-[#090D16] px-4 py-3 text-sm text-[#F4F7FB] placeholder:text-[#94A3B8]/50 focus:border-[#00D2FF] focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-colors min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block font-mono-tech text-xs text-[#94A3B8] mb-2"
                      >
                        Email or WhatsApp
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="you@company.com or +234..."
                        className="w-full rounded-xl border border-white/10 bg-[#090D16] px-4 py-3 text-sm text-[#F4F7FB] placeholder:text-[#94A3B8]/50 focus:border-[#00D2FF] focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-colors min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* Project Type Selector Pills */}
                  <div>
                    <span className="block font-mono-tech text-xs text-[#94A3B8] mb-2.5">
                      Project Type
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Project type"
                      className="flex flex-wrap gap-2"
                    >
                      {PROJECT_TYPES.map((typeOption) => {
                        const selected = projectType === typeOption;
                        return (
                          <button
                            key={typeOption}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setProjectType(typeOption)}
                            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                              selected
                                ? 'bg-[#00D2FF] text-[#05080F] font-semibold'
                                : 'border border-white/10 bg-[#090D16] text-[#94A3B8] hover:text-[#F4F7FB] hover:border-white/25'
                            }`}
                          >
                            {typeOption}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label
                      htmlFor="inquiry-brief"
                      className="block font-mono-tech text-xs text-[#94A3B8] mb-2"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="inquiry-brief"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Tell us what you are building, key features needed, and your ideal launch window..."
                      className="w-full rounded-xl border border-white/10 bg-[#090D16] px-4 py-3 text-sm text-[#F4F7FB] placeholder:text-[#94A3B8]/50 focus:border-[#00D2FF] focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-colors resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#FCA5A5]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <MagneticButton
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                    >
                      <span>
                        {isSubmitting
                          ? 'Sending Brief...'
                          : 'Send Project Inquiry'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </MagneticButton>

                    <p className="font-mono-tech text-xs text-[#94A3B8]">
                      Typical response: &lt; 24h
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
