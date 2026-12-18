'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { submitContactAction } from '@/app/actions';

export function ContactForm({ email = 'fiseha.haileab@gmail.com' }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    setSending(true);
    try {
      const result = await submitContactAction(new FormData(form));
      if (!result.ok) {
        setStatus({ type: 'error', text: result.error || 'Could not send message.' });
        return;
      }
      form.reset();
      setStatus({
        type: 'ok',
        text: `Thanks for reaching out! Your message went through. For a direct reply, you can also email ${email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      aria-labelledby="contact-heading"
      className="card-panel form-stack"
      noValidate
    >
      {status.type === 'error' && (
        <div className="alert-err" role="alert">
          {status.text}
        </div>
      )}
      {status.type === 'ok' && (
        <div className="alert-ok" role="status">
          {status.text}
        </div>
      )}

      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input
          id="c-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="form-row-2">
        <div className="field">
          <label htmlFor="c-name">Your name *</label>
          <input
            id="c-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            aria-invalid="false"
          />
          <span className="error-msg">Please enter at least 2 characters.</span>
        </div>

        <div className="field">
          <label htmlFor="c-email">Email address *</label>
          <span id="c-email-hint" className="field-hint">Example: hiring@company.com</span>
          <input
            id="c-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            aria-describedby="c-email-hint"
            aria-invalid="false"
          />
          <span className="error-msg">Enter a valid email address.</span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-company">Company or team (optional)</label>
        <input id="c-company" name="company" type="text" autoComplete="organization" />
      </div>

      <div className="field">
        <label htmlFor="c-message">Message *</label>
        <textarea
          id="c-message"
          name="message"
          required
          minLength={10}
          placeholder="Tell me about the role or team..."
          aria-invalid="false"
        />
        <span className="error-msg">Please write at least 10 characters.</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? 'Sending...' : 'Send Message'}
        </button>
        <Link href={`mailto:${email}`} className="btn btn-secondary">
          Email Directly
        </Link>
      </div>
    </form>
  );
}
