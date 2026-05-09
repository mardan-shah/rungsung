"use client";

import { useMemo, useState, useTransition } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { saveEmailTemplateAction, sendClientEmailAction } from "@/lib/actions/email";
import type { EmailMessageRecord, EmailTemplateRecord, EmailTemplateSlug } from "@/types/email";

type AdminEmailCenterProps = {
  initialTemplates: EmailTemplateRecord[];
  initialMessages: EmailMessageRecord[];
  persistenceEnabled: boolean;
  resendEnabled: boolean;
};

const templateLabels: Record<EmailTemplateSlug, string> = {
  "order-confirmation": "Order Confirmation",
  "thank-you-order": "Thank You",
  "client-outreach": "Client Outreach",
};

export function AdminEmailCenter({
  initialTemplates,
  initialMessages,
  persistenceEnabled,
  resendEnabled,
}: AdminEmailCenterProps) {
  const [templates, setTemplates] = useState(initialTemplates);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedSlug, setSelectedSlug] = useState<EmailTemplateSlug>("order-confirmation");
  const [templateMessage, setTemplateMessage] = useState<string | null>(null);
  const [templateError, setTemplateError] = useState<string | null>(null);
  const [sendMessage, setSendMessage] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const [pendingTemplate, startTemplateTransition] = useTransition();
  const [pendingSend, startSendTransition] = useTransition();
  const [composer, setComposer] = useState({
    to: "",
    subject: "A note from the Rungsang atelier",
    htmlBody: "<p>Dear Client,</p><p>We are reaching out from the Rungsang atelier.</p><p>Warmly,<br />Rungsang</p>",
    textBody: "Dear Client,\n\nWe are reaching out from the Rungsang atelier.\n\nWarmly,\nRungsang",
    templateSlug: "client-outreach" as EmailTemplateSlug,
  });

  const selectedTemplate = useMemo(
    () => templates.find((template) => template.slug === selectedSlug) ?? templates[0],
    [selectedSlug, templates],
  );

  function applyTemplateToComposer(slug: EmailTemplateSlug, nextTemplates = templates) {
    const template = nextTemplates.find((item) => item.slug === slug);

    if (!template) {
      return;
    }

    setComposer((current) => ({
      ...current,
      subject: template.subject,
      htmlBody: template.htmlBody,
      textBody: template.textBody,
      templateSlug: template.slug,
    }));
  }

  function updateSelectedTemplate(field: keyof EmailTemplateRecord, value: string) {
    setTemplates((current) =>
      current.map((template) =>
        template.slug === selectedSlug ? { ...template, [field]: value } : template,
      ),
    );
  }

  function saveTemplate() {
    if (!selectedTemplate) {
      return;
    }

    startTemplateTransition(async () => {
      const result = await saveEmailTemplateAction({
        slug: selectedTemplate.slug,
        name: selectedTemplate.name,
        subject: selectedTemplate.subject,
        previewText: selectedTemplate.previewText,
        heading: selectedTemplate.heading,
        htmlBody: selectedTemplate.htmlBody,
        textBody: selectedTemplate.textBody,
      });

      if (!result.ok || !result.templates) {
        setTemplateError(result.error ?? "Unable to save template.");
        setTemplateMessage(null);
        return;
      }

      setTemplates(result.templates);
      applyTemplateToComposer(selectedTemplate.slug, result.templates);
      setTemplateMessage("Template saved.");
      setTemplateError(null);
    });
  }

  function sendEmail() {
    startSendTransition(async () => {
      const result = await sendClientEmailAction(composer);

      if (!result.ok) {
        setSendError(result.error ?? "Unable to send email.");
        setSendMessage(null);
        if (result.messages) {
          setMessages(result.messages);
        }
        return;
      }

      setMessages(result.messages ?? []);
      setSendMessage("Email sent.");
      setSendError(null);
      setComposer((current) => ({
        ...current,
        to: "",
      }));
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(360px,0.9fr)]">
      <div className="space-y-6">
        {!persistenceEnabled ? (
          <div className="rounded-[0.35rem] border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-ink-muted">
            Templates are in fallback mode until <code>MONGODB_URI</code> is available.
          </div>
        ) : null}
        {!resendEnabled ? (
          <div className="rounded-[0.35rem] border border-outline-soft/35 bg-paper-soft px-4 py-3 text-sm text-ink-muted">
            Resend is not configured. Template editing works, but sends are disabled.
          </div>
        ) : null}
        {templateMessage ? (
          <div className="rounded-[0.35rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {templateMessage}
          </div>
        ) : null}
        {templateError ? (
          <div className="rounded-[0.35rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {templateError}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {(Object.keys(templateLabels) as EmailTemplateSlug[]).map((slug) => (
            <button
              key={slug}
              className={`rounded-full px-4 py-2 text-sm ${
                selectedSlug === slug
                  ? "bg-brand text-white"
                  : "bg-paper text-ink-muted hover:bg-paper-raised hover:text-ink"
              }`}
              onClick={() => {
                setSelectedSlug(slug);
                applyTemplateToComposer(slug);
              }}
              type="button"
            >
              {templateLabels[slug]}
            </button>
          ))}
        </div>

        {selectedTemplate ? (
          <div className="space-y-5 rounded-[0.5rem] border border-outline-soft/35 bg-paper-soft p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Template Name</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                  value={selectedTemplate.name}
                  onChange={(event) => updateSelectedTemplate("name", event.target.value)}
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Heading</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                  value={selectedTemplate.heading}
                  onChange={(event) => updateSelectedTemplate("heading", event.target.value)}
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Subject</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                  value={selectedTemplate.subject}
                  onChange={(event) => updateSelectedTemplate("subject", event.target.value)}
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Preview Text</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                  value={selectedTemplate.previewText}
                  onChange={(event) => updateSelectedTemplate("previewText", event.target.value)}
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">HTML Body</span>
                <textarea
                  className="min-h-48 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3 font-mono text-sm"
                  value={selectedTemplate.htmlBody}
                  onChange={(event) => updateSelectedTemplate("htmlBody", event.target.value)}
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Text Body</span>
                <textarea
                  className="min-h-40 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3 font-mono text-sm"
                  value={selectedTemplate.textBody}
                  onChange={(event) => updateSelectedTemplate("textBody", event.target.value)}
                />
              </label>
            </div>

            <p className="text-sm leading-7 text-ink-muted">
              Available variables: <code>{"{{customerName}}"}</code>, <code>{"{{orderNumber}}"}</code>, <code>{"{{orderTotal}}"}</code>, <code>{"{{messageBody}}"}</code>
            </p>

            <div className="grid gap-5 xl:grid-cols-2">
              <div className="rounded-[0.35rem] border border-outline-soft/25 bg-paper p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Rendered HTML Preview</p>
                <div className="mt-4 overflow-hidden rounded-[0.25rem] border border-outline-soft/20 bg-white p-6 text-sm leading-7 text-ink">
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-ink-muted">{selectedTemplate.subject}</p>
                  <div dangerouslySetInnerHTML={{ __html: selectedTemplate.htmlBody }} />
                </div>
              </div>
              <div className="rounded-[0.35rem] border border-outline-soft/25 bg-paper p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Plain Text Preview</p>
                <pre className="mt-4 overflow-x-auto rounded-[0.25rem] border border-outline-soft/20 bg-white p-6 text-sm leading-7 whitespace-pre-wrap text-ink">
                  {selectedTemplate.textBody}
                </pre>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                className="inline-flex items-center gap-2 rounded-[0.25rem] bg-brand px-5 py-3 text-sm text-white"
                disabled={pendingTemplate}
                onClick={saveTemplate}
                type="button"
              >
                {pendingTemplate ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                Save Template
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="space-y-6">
        <div className="rounded-[0.5rem] border border-outline-soft/35 bg-paper-soft p-6">
          <h3 className="font-heading text-xl text-ink">Send Client Email</h3>
          <p className="mt-2 text-sm leading-7 text-ink-muted">
            Messages go out through Resend from the configured atelier sender.
          </p>

          {sendMessage ? (
            <div className="mt-5 rounded-[0.35rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {sendMessage}
            </div>
          ) : null}
          {sendError ? (
            <div className="mt-5 rounded-[0.35rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {sendError}
            </div>
          ) : null}

          <div className="mt-6 space-y-4">
            <div className="rounded-[0.35rem] border border-outline-soft/25 bg-paper px-4 py-3 text-sm text-ink-muted">
              Sending with template: <span className="font-medium text-ink">{templateLabels[composer.templateSlug]}</span>
            </div>
            <input
              className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
              placeholder="client@example.com"
              type="email"
              value={composer.to}
              onChange={(event) => setComposer((current) => ({ ...current, to: event.target.value }))}
            />
            <input
              className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
              placeholder="Subject"
              value={composer.subject}
              onChange={(event) => setComposer((current) => ({ ...current, subject: event.target.value }))}
            />
            <textarea
              className="min-h-40 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3 font-mono text-sm"
              value={composer.htmlBody}
              onChange={(event) => setComposer((current) => ({ ...current, htmlBody: event.target.value }))}
            />
            <textarea
              className="min-h-32 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3 font-mono text-sm"
              value={composer.textBody}
              onChange={(event) => setComposer((current) => ({ ...current, textBody: event.target.value }))}
            />
          </div>

          <div className="mt-5 rounded-[0.35rem] border border-outline-soft/25 bg-paper p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Outbound Preview</p>
            <div className="mt-4 overflow-hidden rounded-[0.25rem] border border-outline-soft/20 bg-white p-6 text-sm leading-7 text-ink">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-ink-muted">{composer.subject}</p>
              <div dangerouslySetInnerHTML={{ __html: composer.htmlBody }} />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              className="inline-flex items-center gap-2 rounded-[0.25rem] bg-brand px-5 py-3 text-sm text-white"
              disabled={pendingSend || !resendEnabled}
              onClick={sendEmail}
              type="button"
            >
              {pendingSend ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" strokeWidth={1.8} />}
              Send Email
            </button>
          </div>
        </div>

        <div className="rounded-[0.5rem] border border-outline-soft/35 bg-paper-soft p-6">
          <h3 className="font-heading text-xl text-ink">Recent Sends</h3>
          <div className="mt-5 space-y-4">
            {messages.length ? (
              messages.map((message) => (
                <div key={message.id} className="rounded-[0.35rem] border border-outline-soft/25 bg-paper px-4 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-ink">{message.subject}</p>
                      <p className="mt-1 text-sm text-ink-muted">{message.to}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs ${message.status === "sent" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                      {message.status}
                    </span>
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-ink-muted">
                    {message.templateSlug ? templateLabels[message.templateSlug] : "Manual email"} | {new Date(message.createdAt).toLocaleString("en-PK")}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-ink-muted">No emails have been logged yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
