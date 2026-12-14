import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { COMPANY_INFO, OFFICIAL_APPS } from '../data/catalog';
import type { SiteDictionary } from '../data/i18n';
import { buildLegalFaqSchema } from '../utils/schemaOrg';
import {
  buildSupportMailto,
  validateSupportForm,
  type SupportFormErrors,
  type SupportFormInput,
} from '../utils/supportForm';

type LegalTab = 'privacy' | 'terms' | 'faq' | 'support';

interface LegalSupportViewProps {
  copy: SiteDictionary;
}

interface SubmittedTicket {
  id: string;
  input: SupportFormInput;
  mailtoHref: string;
}

export function LegalSupportView({ copy }: LegalSupportViewProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>('privacy');
  const [formState, setFormState] = useState<SupportFormInput>({
    name: '',
    email: '',
    topic: OFFICIAL_APPS[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<SupportFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedTicket | null>(null);

  const faqSchemaJson = useMemo(
    () => JSON.stringify(buildLegalFaqSchema(copy.legal.faqs)),
    [copy.legal.faqs]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSupportForm(formState);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    const ticketId = `RR-${Date.now().toString().slice(-6)}`;
    const mailtoHref = buildSupportMailto(formState, COMPANY_INFO.email);
    setSubmitted({
      id: ticketId,
      input: { ...formState },
      mailtoHref,
    });
    setFormState({
      name: '',
      email: '',
      topic: OFFICIAL_APPS[0].name,
      message: '',
    });
  };

  return (
    <section
      aria-labelledby="legal-support-heading"
      className="mx-auto max-w-5xl px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8"
    >
      <script
        type="application/ld+json"
        data-schema="legal-faq"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
      />

      <div>
        <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
          {copy.legal.eyebrow}
        </p>
        <h1
          id="legal-support-heading"
          className="mt-0.5 font-display text-[22px] sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]"
        >
          {copy.legal.heading}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
          {copy.legal.subtitle}
        </p>
      </div>

      {/* Accessible Tab Switcher */}
      <div
        role="tablist"
        aria-label="Legal and Support Sections"
        className="mt-5 inline-flex flex-wrap items-center p-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)]"
      >
        {(
          [
            { id: 'privacy', label: copy.legal.tabs.privacy },
            { id: 'terms', label: copy.legal.tabs.terms },
            { id: 'faq', label: copy.legal.tabs.faq },
            { id: 'support', label: copy.legal.tabs.support },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Panels */}
      <div className="mt-4 rounded-xl sm:rounded-2xl border p-3.5 sm:p-6 theme-surface">
        {activeTab === 'privacy' && (
          <article role="tabpanel" aria-label={copy.legal.tabs.privacy} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                {copy.legal.privacyTitle}
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                {copy.legal.privacyEffective}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.legal.privacySections.map((sec) => (
                <div key={sec.title}>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    {sec.title}
                  </h3>
                  <p className="mt-1">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        )}

        {activeTab === 'terms' && (
          <article role="tabpanel" aria-label={copy.legal.tabs.terms} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                {copy.legal.termsTitle}
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                {copy.legal.termsUpdated}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.legal.termsSections.map((sec) => (
                <div key={sec.title}>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    {sec.title}
                  </h3>
                  <p className="mt-1">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        )}

        {activeTab === 'faq' && (
          <div role="tabpanel" aria-label={copy.legal.tabs.faq} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                {copy.legal.faqTitle}
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                {copy.legal.faqSubtitle}
              </p>
            </div>

            <dl className="divide-y divide-[var(--border-hairline)]">
              {copy.legal.faqs.map((item) => (
                <div key={item.question} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    {item.question}
                  </dt>
                  <dd className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {activeTab === 'support' && (
          <div role="tabpanel" aria-label={copy.legal.tabs.support}>
            <div className="border-b border-[var(--border-hairline)] pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {copy.legal.supportTitle}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                  {copy.legal.supportDirect}{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[var(--accent-ink)] underline underline-offset-2"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent)] whitespace-nowrap shrink-0 self-start"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                {copy.legal.openMailClient}
              </a>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-4 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      {copy.legal.ticketPrepared} {submitted.id}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                      {submitted.input.topic} · {submitted.input.email}
                    </p>
                  </div>
                </div>
                <a
                  href={submitted.mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.legal.sendViaEmail}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                  >
                    {copy.legal.nameLabel}
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder={copy.legal.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                  >
                    {copy.legal.emailLabel}
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder={copy.legal.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-topic"
                  className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                >
                  {copy.legal.topicLabel}
                </label>
                <select
                  id="support-topic"
                  value={formState.topic}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, topic: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  {OFFICIAL_APPS.map((app) => (
                    <option key={app.id} value={app.name}>
                      {app.name}
                    </option>
                  ))}
                  <option value="Udyam / Appstore Compliance">
                    Udyam / Appstore Compliance
                  </option>
                  <option value="3D Model Studio Feedback">
                    3D Model Studio Feedback
                  </option>
                  <option value="General Corporate Inquiry">
                    General Corporate Inquiry
                  </option>
                </select>
                {errors.topic && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                >
                  {copy.legal.messageLabel}
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder={copy.legal.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{copy.legal.submitBtn}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
