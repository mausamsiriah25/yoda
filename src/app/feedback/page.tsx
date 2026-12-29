'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Send, Paperclip } from 'lucide-react';

const CATEGORIES = [
  'General Feedback',
  'Bug Report',
  'Game Suggestion',
  'Feature Request',
  'UI/UX Suggestion',
  'Other',
] as const;

export default function FeedbackPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setFeedbackMsg('');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          category,
          subject,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedbackMsg(data.error || 'Could not submit feedback.');
        return;
      }

      setStatus('success');
      setFeedbackMsg(
        data.message || 'Thank you for your feedback! It has been received.'
      );
      setSubject('');
      setMessage('');
      setAttachmentName(null);
    } catch {
      setStatus('error');
      setFeedbackMsg('Network error while sending feedback. Please try again.');
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
          Community Input
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F2F5F2] sm:text-4xl">
          Send Feedback to YODA
        </h1>
        <p className="text-sm leading-relaxed text-[#9BA79D]">
          Report a bug, suggest a new game, or share ideas to improve the YODA experience.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-[#26342A] bg-[#141C17] p-6 sm:p-8"
      >
        {/* Honeypot anti-spam */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Leave blank</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fb-name" className="mb-1.5 block text-xs font-medium text-[#F2F5F2]">
              Name <span className="text-[#9BA79D]">(optional)</span>
            </label>
            <input
              id="fb-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              placeholder="Your name"
              className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] placeholder:text-[#9BA79D]/50 focus:border-[#75E36A] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="fb-email" className="mb-1.5 block text-xs font-medium text-[#F2F5F2]">
              Email <span className="text-[#9BA79D]">(optional)</span>
            </label>
            <input
              id="fb-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={120}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] placeholder:text-[#9BA79D]/50 focus:border-[#75E36A] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="fb-category" className="mb-1.5 block text-xs font-medium text-[#F2F5F2]">
            Feedback Category
          </label>
          <select
            id="fb-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] focus:border-[#75E36A] focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fb-subject" className="mb-1.5 block text-xs font-medium text-[#F2F5F2]">
            Subject <span className="text-[#75E36A]">*</span>
          </label>
          <input
            id="fb-subject"
            type="text"
            required
            minLength={3}
            maxLength={140}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief summary of your feedback"
            className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] placeholder:text-[#9BA79D]/50 focus:border-[#75E36A] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="fb-message" className="mb-1.5 block text-xs font-medium text-[#F2F5F2]">
            Message <span className="text-[#75E36A]">*</span>
          </label>
          <textarea
            id="fb-message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your feedback, steps to reproduce a bug, or your idea..."
            className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] placeholder:text-[#9BA79D]/50 focus:border-[#75E36A] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="fb-file" className="mb-1.5 block text-xs font-medium text-[#F2F5F2]">
            Screenshot Attachment <span className="text-[#9BA79D]">(optional, local validation)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-dashed border-[#26342A] bg-[#101612] px-4 py-3 text-xs text-[#9BA79D] hover:border-[#75E36A]/50">
            <Paperclip className="h-4 w-4 text-[#75E36A]" />
            <span>{attachmentName ? `Selected: ${attachmentName}` : 'Attach PNG or JPG screenshot (max 2MB)'}</span>
            <input
              id="fb-file"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  setAttachmentName(null);
                  return;
                }
                if (file.size > 2 * 1024 * 1024) {
                  setStatus('error');
                  setFeedbackMsg('Screenshot must be 2MB or smaller.');
                  return;
                }
                setAttachmentName(file.name);
              }}
            />
          </label>
        </div>

        {status === 'success' && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#75E36A]/40 bg-[#75E36A]/10 p-3.5 text-xs text-[#F2F5F2]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#75E36A]" />
            <span>{feedbackMsg}</span>
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{feedbackMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-xl bg-[#75E36A] px-6 py-3 text-sm font-semibold text-[#080B09] transition-colors hover:bg-[#5fd454] disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === 'submitting' ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}
