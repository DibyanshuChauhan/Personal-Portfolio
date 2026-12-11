import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Paperclip,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../lib/portfolioData';
import { submitContactInquiry } from '../lib/api';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '', honeyRef: '' };
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_ATTACHMENT_RE = /\.(pdf|docx?)$/i;

const FIELD_CONFIG = {
  name: {
    id: 'contact-name',
    label: 'Name',
    hint: '2–100 characters',
    fallbackError: 'Please enter at least 2 characters for your name.',
    placeholder: 'Your full name',
    minLength: 2,
    maxLength: 100,
    autoComplete: 'name',
    enterKeyHint: 'next',
  },
  email: {
    id: 'contact-email',
    label: 'Email',
    hint: 'Format: you@example.com',
    fallbackError: 'Enter an email address in the format you@example.com.',
    placeholder: 'you@example.com',
    type: 'email',
    maxLength: 160,
    autoComplete: 'email',
    autoCorrect: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    enterKeyHint: 'next',
  },
  subject: {
    id: 'contact-subject',
    label: 'Subject',
    hint: 'Brief topic (3–150 characters)',
    fallbackError: 'Subject must be at least 3 characters.',
    placeholder: 'Internship inquiry / Full-Stack collaboration',
    minLength: 3,
    maxLength: 150,
    enterKeyHint: 'next',
  },
  message: {
    id: 'contact-message',
    label: 'Message',
    hint: 'Minimum 10 characters',
    fallbackError: 'Please include at least 10 characters in your message.',
    placeholder: 'Tell me about the project, role, or engineering challenge...',
    minLength: 10,
    maxLength: 3000,
    multiline: true,
  },
};

function validateField(name, value, inputEl) {
  const trimmed = value.trim();
  if (name === 'name') {
    if (trimmed.length < 2) return FIELD_CONFIG.name.fallbackError;
    if (trimmed.length > 100) return 'Name must be 100 characters or fewer.';
  } else if (name === 'email') {
    if (!trimmed || inputEl?.validity?.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return FIELD_CONFIG.email.fallbackError;
    }
  } else if (name === 'subject') {
    if (trimmed.length < 3) return FIELD_CONFIG.subject.fallbackError;
    if (trimmed.length > 150) return 'Subject must be 150 characters or fewer.';
  } else if (name === 'message') {
    if (trimmed.length < 10) return FIELD_CONFIG.message.fallbackError;
    if (trimmed.length > 3000) return 'Message must be 3000 characters or fewer.';
  }
  return '';
}

function validateAttachmentFile(file) {
  if (!file) return '';
  if (!ALLOWED_ATTACHMENT_RE.test(file.name)) {
    return 'Only PDF (.pdf) or Word (.doc, .docx) files are allowed.';
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return 'Attachment must be 5 MB or smaller.';
  }
  return '';
}

function ContactField({ name, value, error, isTouched, onChange, onBlur }) {
  const cfg = FIELD_CONFIG[name];
  const hintId = `${cfg.id}-hint`;
  const errorId = `${cfg.id}-error`;
  const isValid = isTouched && !error && value.trim().length >= (cfg.minLength || 1);
  const stateClasses = [
    isTouched && error ? 'user-invalid-fallback' : '',
    isValid ? 'user-valid-fallback' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const sharedProps = {
    id: cfg.id,
    name,
    required: true,
    minLength: cfg.minLength,
    maxLength: cfg.maxLength,
    value,
    onChange,
    onBlur,
    placeholder: cfg.placeholder,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? `${hintId} ${errorId}` : hintId,
  };

  return (
    <div>
      <label
        htmlFor={cfg.id}
        className="font-mono-tech block text-xs tracking-[0.14em] text-[var(--text-primary)] uppercase"
      >
        {cfg.label} <span aria-hidden="true" className="text-[var(--accent)]">*</span>
      </label>
      <span id={hintId} className="mt-1 mb-2 block text-xs text-[var(--text-secondary)]">
        {cfg.hint}
      </span>

      {cfg.multiline ? (
        <textarea
          {...sharedProps}
          rows={5}
          className={`architect-input w-full resize-y px-3.5 py-3 text-sm ${stateClasses}`}
        />
      ) : (
        <input
          {...sharedProps}
          type={cfg.type || 'text'}
          autoComplete={cfg.autoComplete}
          autoCorrect={cfg.autoCorrect}
          autoCapitalize={cfg.autoCapitalize}
          spellCheck={cfg.spellCheck}
          enterKeyHint={cfg.enterKeyHint}
          className={`architect-input w-full px-3.5 py-2.5 text-sm ${stateClasses}`}
        />
      )}

      <div
        id={errorId}
        className={`field-error-msg mt-2 items-center gap-1.5 text-xs ${error ? 'is-visible' : ''}`}
      >
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{error || cfg.fallbackError}</span>
      </div>
    </div>
  );
}

export function ContactSection() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [attachment, setAttachment] = useState(null);
  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: 'idle', message: '' });
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const formRef = useRef(null);
  const fileInputRef = useRef(null);
  const announceTimerRef = useRef(null);
  const lastAnnouncedFieldRef = useRef(null);

  useEffect(() => () => clearTimeout(announceTimerRef.current), []);

  const scheduleAnnouncement = (fieldName, errorText) => {
    clearTimeout(announceTimerRef.current);
    setLiveAnnouncement('');
    lastAnnouncedFieldRef.current = fieldName;
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(`${fieldName}: ${errorText}`);
    }, 500);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitState.type !== 'idle') setSubmitState({ type: 'idle', message: '' });

    if (fieldErrors[name] && !validateField(name, value, event.target)) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
      if (lastAnnouncedFieldRef.current === name) {
        clearTimeout(announceTimerRef.current);
        setLiveAnnouncement('');
      }
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!FIELD_CONFIG[name]) return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorText = validateField(name, value, event.target);
    setFieldErrors((prev) => ({ ...prev, [name]: errorText }));
    if (errorText) scheduleAnnouncement(name, errorText);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (submitState.type !== 'idle') setSubmitState({ type: 'idle', message: '' });

    if (!file) {
      setAttachment(null);
      setFieldErrors((prev) => ({ ...prev, attachment: '' }));
      return;
    }

    const errorText = validateAttachmentFile(file);
    if (errorText) {
      setAttachment(null);
      event.target.value = '';
      setFieldErrors((prev) => ({ ...prev, attachment: errorText }));
      scheduleAnnouncement('attachment', errorText);
      return;
    }

    setAttachment(file);
    setFieldErrors((prev) => ({ ...prev, attachment: '' }));
  };

  const clearAttachment = () => {
    setAttachment(null);
    setFieldErrors((prev) => ({ ...prev, attachment: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = formRef.current;
    const keys = Object.keys(FIELD_CONFIG);
    const nextErrors = {};
    const nextTouched = {};

    for (const key of keys) {
      nextTouched[key] = true;
      nextErrors[key] = validateField(key, values[key], form?.elements?.namedItem(key));
    }

    const attachmentErr = validateAttachmentFile(attachment);
    if (attachmentErr) nextErrors.attachment = attachmentErr;

    setTouched(nextTouched);
    setFieldErrors(nextErrors);

    const firstInvalidKey = [...keys, 'attachment'].find((key) => Boolean(nextErrors[key]));
    if (firstInvalidKey) {
      form?.elements?.namedItem(firstInvalidKey)?.focus();
      setSubmitState({ type: 'error', message: 'Please review the highlighted fields before sending.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ type: 'idle', message: '' });

    try {
      const formData = new FormData();
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('subject', values.subject.trim());
      formData.append('message', values.message.trim());
      formData.append('honeyRef', values.honeyRef);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const response = await submitContactInquiry(formData);

      // Reset DOM form state so native :user-invalid flags clear alongside React state
      formRef.current?.reset();
      setValues(INITIAL_VALUES);
      setAttachment(null);
      setTouched({});
      setFieldErrors({});
      requestAnimationFrame(() => formRef.current?.reset());
      setSubmitState({
        type: 'success',
        message: response?.message || 'Thank you for reaching out. Your message has been received.',
      });
    } catch (error) {
      const apiData = error?.response?.data;
      if (apiData?.errors && typeof apiData.errors === 'object') {
        setFieldErrors((prev) => ({ ...prev, ...apiData.errors }));
        const firstApiInvalid = [...keys, 'attachment'].find((k) => apiData.errors[k]);
        if (firstApiInvalid) form?.elements?.namedItem(firstApiInvalid)?.focus();
      }
      setSubmitState({
        type: 'error',
        message:
          apiData?.message ||
          `Unable to send your message right now. You can email ${PROFILE.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="bg-[var(--bg-primary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          label="06 / GET IN TOUCH"
          heading="Have an idea? Let's build something meaningful."
          subtitle="Open to internships, full-stack roles, and technical collaborations."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-8 lg:col-span-5" delay={0.05}>
            <p
              className="m-0 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              style={{ textWrap: 'pretty' }}
            >
              I&apos;m interested in full-stack development opportunities, internships, collaborative
              projects, and conversations around AI-powered products.
            </p>

            <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <div className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <span className="font-mono-tech block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  Direct Email
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 inline-flex items-center gap-2 break-all text-sm font-medium text-[var(--text-primary)] no-underline hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              <div className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <span className="font-mono-tech block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  Location
                </span>
                <p className="mt-1 mb-0 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="architect-btn font-mono-tech flex min-h-12 items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase no-underline hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="architect-btn font-mono-tech flex min-h-12 items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase no-underline hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-heading"
              className="architect-border space-y-6 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8"
            >
              <div aria-live="polite" className="visually-hidden">
                {liveAnnouncement}
              </div>

              <div aria-hidden="true" className="visually-hidden">
                <label htmlFor="contact-ref">Leave this field empty</label>
                <input
                  id="contact-ref"
                  name="honeyRef"
                  type="text"
                  tabIndex={-1}
                  autoComplete="new-password"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  value={values.honeyRef}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {(['name', 'email']).map((field) => (
                  <ContactField
                    key={field}
                    name={field}
                    value={values[field]}
                    error={fieldErrors[field]}
                    isTouched={Boolean(touched[field])}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                ))}
              </div>

              {(['subject', 'message']).map((field) => (
                <ContactField
                  key={field}
                  name={field}
                  value={values[field]}
                  error={fieldErrors[field]}
                  isTouched={Boolean(touched[field])}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              ))}

              {/* Optional PDF or Word Attachment */}
              <div>
                <label
                  htmlFor="contact-attachment"
                  className="font-mono-tech flex items-center gap-2 text-xs tracking-[0.14em] text-[var(--text-primary)] uppercase"
                >
                  <Paperclip className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Attachment</span>
                  <span className="text-[var(--text-secondary)]">(Optional)</span>
                </label>
                <span
                  id="contact-attachment-hint"
                  className="mt-1 mb-2 block text-xs text-[var(--text-secondary)]"
                >
                  PDF (.pdf) or Word (.doc, .docx) only, max 5 MB
                </span>

                <input
                  ref={fileInputRef}
                  id="contact-attachment"
                  name="attachment"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileChange}
                  aria-invalid={fieldErrors.attachment ? 'true' : 'false'}
                  aria-describedby={
                    fieldErrors.attachment
                      ? 'contact-attachment-hint contact-attachment-error'
                      : 'contact-attachment-hint'
                  }
                  className="architect-file-input w-full cursor-pointer text-sm"
                />

                {attachment ? (
                  <div className="mt-2.5 flex items-center justify-between gap-2 border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs">
                    <span className="font-mono-tech truncate text-[var(--text-primary)]">
                      {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
                    </span>
                    <button
                      type="button"
                      onClick={clearAttachment}
                      aria-label="Remove attached file"
                      className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}

                <div
                  id="contact-attachment-error"
                  className={`field-error-msg mt-2 items-center gap-1.5 text-xs ${
                    fieldErrors.attachment ? 'is-visible' : ''
                  }`}
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{fieldErrors.attachment}</span>
                </div>
              </div>

              {submitState.type !== 'idle' ? (
                <div
                  role={submitState.type === 'error' ? 'alert' : 'status'}
                  className={`flex items-start gap-2.5 border p-4 text-sm ${
                    submitState.type === 'success'
                      ? 'border-[var(--success)] bg-[var(--bg-primary)] text-[var(--text-primary)]'
                      : 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger)]'
                  }`}
                >
                  {submitState.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="architect-btn font-mono-tech inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 border border-[var(--accent)] bg-[var(--accent-fill)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--accent-ink)] uppercase hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Message'}</span>
                </button>

                <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                  Validated &amp; rate-limited via Express + MongoDB
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
