'use server';

import { promises as fs } from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.join(process.cwd(), 'data');
const MESSAGES_PATH = path.join(DATA_DIR, 'contact-messages.json');

export async function submitContactAction(formData) {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const company = String(formData.get('company') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (name.length < 2 || !email.includes('@') || message.length < 10) {
    return {
      ok: false,
      error: 'Please enter your name, a valid email address, and a message (at least 10 characters).',
    };
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing = [];
    try {
      const raw = await fs.readFile(MESSAGES_PATH, 'utf8');
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.unshift({
      id: `msg-${Date.now().toString(36)}`,
      name,
      email,
      company,
      message,
      receivedAt: new Date().toISOString(),
    });

    await fs.writeFile(MESSAGES_PATH, JSON.stringify(existing, null, 2), 'utf8');
    return { ok: true };
  } catch {
    return { ok: false, error: 'Could not save message on the server.' };
  }
}
