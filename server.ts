import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const HOST_EMAIL = process.env.HOST_EMAIL || 'vsaikrishnainstade@gmail.com';
const DATA_DIR = path.resolve(__dirname, '.data');
const RSVP_FILE = path.join(DATA_DIR, 'private-rsvps.json');

interface PrivateRsvpEntry {
  id: string;
  fullName: string;
  whatsappNumber: string;
  blessing: string;
  submittedAt: string;
}

let writeQueue: Promise<void> = Promise.resolve();

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeWhatsAppDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

function buildGuestAutoReplyMessage(entry: PrivateRsvpEntry): string {
  return `Assalamu Alaikum ${entry.fullName},\nJazakAllah Khair for your warm wedding wishes and duas for Faheem & Ameera!\n\nNikah: 17-01-2027 · 4:00 PM at Masjid-e-Khadija, Kotamitta\nValima: 17-01-2027 · 7:00 PM at HNR Convention Hall, Magunta Layout, Nellore\n\nWe warmly await your presence and blessings!`;
}

async function appendPrivateRsvp(entry: PrivateRsvpEntry): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let list: PrivateRsvpEntry[] = [];
    try {
      const raw = await fs.readFile(RSVP_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        list = parsed;
      }
    } catch {
      // File does not exist yet
    }
    list.unshift(entry);
    await fs.writeFile(RSVP_FILE, JSON.stringify(list, null, 2), 'utf8');
  });
  await writeQueue;
}

async function sendWhatsAppCloudText(toDigits: string, body: string): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!token || !phoneNumberId || !toDigits) return false;

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: toDigits,
        type: 'text',
        text: { body },
      }),
    }
  );

  return res.ok;
}

async function notifyHostViaWhatsApp(entry: PrivateRsvpEntry): Promise<boolean> {
  const rawHostDigits = normalizeWhatsAppDigits(
    process.env.HOST_WHATSAPP_NUMBER || '919908575719'
  );
  const hostDigits = rawHostDigits.length === 10 ? `91${rawHostDigits}` : rawHostDigits;
  if (!hostDigits) return false;

  const msg = `New Wedding Wish — Faheem & Ameera\n\nFrom: ${entry.fullName}\nWhatsApp: ${
    entry.whatsappNumber || 'Not provided'
  }\nWish / Dua: ${entry.blessing}\nTime: ${entry.submittedAt}`;

  return sendWhatsAppCloudText(hostDigits, msg);
}

async function sendAutoReplyViaWhatsApp(
  entry: PrivateRsvpEntry,
  autoReplyText: string
): Promise<boolean> {
  const guestDigits = normalizeWhatsAppDigits(entry.whatsappNumber);
  if (!guestDigits || guestDigits.length < 7) return false;

  return sendWhatsAppCloudText(guestDigits, autoReplyText);
}

async function notifyHostViaResend(entry: PrivateRsvpEntry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'Faheem & Ameera Wedding <onboarding@resend.dev>';

  const html = `
    <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #1c1c18; background: #fdf9f3; border-radius: 12px;">
      <h2 style="color: #6d152c; margin: 0 0 12px;">New Private Wedding Wish &amp; Dua</h2>
      <p style="margin: 6px 0;"><strong>From:</strong> ${escapeHtml(entry.fullName)}</p>
      <p style="margin: 6px 0;"><strong>WhatsApp:</strong> ${
        entry.whatsappNumber ? escapeHtml(entry.whatsappNumber) : '<em>Not provided</em>'
      }</p>
      <p style="margin: 6px 0;"><strong>Wish / Dua:</strong> ${escapeHtml(entry.blessing)}</p>
      <p style="margin: 14px 0 0; font-size: 12px; color: #554244;">Submitted at ${escapeHtml(entry.submittedAt)}</p>
    </div>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [HOST_EMAIL],
      subject: `Wedding Wish — ${entry.fullName} (Faheem & Ameera)`,
      html,
      text: `New Private Wedding Wish\nFrom: ${entry.fullName}\nWhatsApp: ${entry.whatsappNumber || 'None'}\nWish: ${entry.blessing}\nTime: ${entry.submittedAt}`,
    }),
  });

  return res.ok;
}

async function notifyHostViaWebhook(entry: PrivateRsvpEntry): Promise<boolean> {
  const webhookUrl = process.env.WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      event: 'wedding_wish',
      recipient: HOST_EMAIL,
      ...entry,
    }),
  });

  return res.ok;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  // Write-only wedding wishes submission endpoint (no public GET route)
  app.post('/api/rsvp', async (req: Request, res: Response) => {
    try {
      const rawName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
      const rawWhatsapp =
        typeof req.body?.whatsappNumber === 'string' ? req.body.whatsappNumber.trim() : '';
      const rawBlessing = typeof req.body?.blessing === 'string' ? req.body.blessing.trim() : '';

      if (rawName.length < 2 || rawName.length > 100) {
        res.status(400).json({ error: 'Please provide your name (2–100 characters).' });
        return;
      }

      if (rawWhatsapp.length > 0 && !/^[+\d\s()-]{7,20}$/.test(rawWhatsapp)) {
        res.status(400).json({ error: 'Invalid WhatsApp phone number format.' });
        return;
      }

      if (rawBlessing.length < 2 || rawBlessing.length > 600) {
        res.status(400).json({ error: 'Please write a wedding wish (2–600 characters).' });
        return;
      }

      const entry: PrivateRsvpEntry = {
        id: `wish-${crypto.randomUUID()}`,
        fullName: rawName,
        whatsappNumber: rawWhatsapp,
        blessing: rawBlessing,
        submittedAt: new Date().toISOString(),
      };

      await appendPrivateRsvp(entry);
      const autoReplyText = buildGuestAutoReplyMessage(entry);

      let whatsappForwarded = false;
      let autoReplySent = false;

      try {
        const [waHost, waGuest] = await Promise.all([
          notifyHostViaWhatsApp(entry),
          sendAutoReplyViaWhatsApp(entry, autoReplyText),
          notifyHostViaResend(entry),
          notifyHostViaWebhook(entry),
        ]);
        whatsappForwarded = waHost;
        autoReplySent = waGuest;
      } catch {
        // Private server capture succeeded even if optional external relay fails
      }

      res.status(201).json({
        ok: true,
        autoReplyText,
        whatsappForwarded,
        autoReplySent,
      });
    } catch {
      res.status(500).json({ error: 'Unable to record wishes at this moment.' });
    }
  });

  // Host-only private retrieval endpoint protected by HOST_EXPORT_SECRET
  app.get('/api/host-rsvps', async (req: Request, res: Response) => {
    const secret = process.env.HOST_EXPORT_SECRET?.trim();
    if (!secret) {
      res.status(403).json({ error: 'Host export secret is not configured.' });
      return;
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    const secretBuf = Buffer.from(secret);
    const tokenBuf = Buffer.from(token);
    if (
      secretBuf.length !== tokenBuf.length ||
      !crypto.timingSafeEqual(secretBuf, tokenBuf)
    ) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    try {
      const raw = await fs.readFile(RSVP_FILE, 'utf8');
      res.status(200).json({ rsvps: JSON.parse(raw) });
    } catch {
      res.status(200).json({ rsvps: [] });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wedding invitation server running on port ${PORT}`);
  });
}

startServer();
