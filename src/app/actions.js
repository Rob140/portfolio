'use server';

import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

async function appendEntry(filePath, record) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  let existing = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    existing = JSON.parse(raw);
    if (!Array.isArray(existing)) existing = [];
  } catch {
    existing = [];
  }
  existing.unshift(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
}

export async function submitContactAction(formData) {
  const honeypot = String(formData.get('website') || '').trim();
  if (honeypot) {
    return { ok: true };
  }

  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const company = String(formData.get('company') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (name.length < 2 || !email.includes('@') || message.length < 10) {
    return {
      ok: false,
      error: 'Please enter your name, a valid email address, and a message of at least 10 characters.',
    };
  }

  const record = {
    id: `msg-${Date.now().toString(36)}`,
    name,
    email,
    company,
    message,
    receivedAt: new Date().toISOString(),
  };

  console.info('[Portfolio Contact]', {
    name: record.name,
    email: record.email,
    company: record.company,
    receivedAt: record.receivedAt,
  });

  try {
    const localPath = path.join(process.cwd(), 'data', 'contact-messages.json');
    await appendEntry(localPath, record);
  } catch {
    try {
      const tmpPath = path.join(os.tmpdir(), 'portfolio-contact-messages.json');
      await appendEntry(tmpPath, record);
    } catch {
      // Serverless runtime log above still captures submission metadata
    }
  }

  return { ok: true };
}
