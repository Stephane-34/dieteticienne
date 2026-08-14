import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import twilio from 'twilio';

export const prerender = false;

// ── ENV ─────────────────────────────────────────────────────────
const TWILIO_ACCOUNT_SID = import.meta.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = import.meta.env.TWILIO_AUTH_TOKEN;
const TWILIO_MESSAGING_SERVICE_SID = import.meta.env.TWILIO_MESSAGING_SERVICE_SID;
const CAL_WEBHOOK_SECRET = import.meta.env.CAL_WEBHOOK_SECRET;

// ── Types ───────────────────────────────────────────────────────
interface CalAttendee {
  name?: string;
  email?: string;
  phoneNumber?: string;
  timeZone?: string;
}

interface CalWebhookPayload {
  triggerEvent: 'BOOKING_CREATED' | 'BOOKING_RESCHEDULED' | 'BOOKING_CANCELLED' | string;
  payload: {
    title?: string;
    startTime: string;
    endTime?: string;
    attendees?: CalAttendee[];
    organizer?: { name?: string };
    location?: string;
  };
}

// ── Helpers ─────────────────────────────────────────────────────
function verifyCalSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  // Comparaison à temps constant pour éviter les attaques par timing
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(signature, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function formatDateFr(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Europe/Paris',
  }).format(new Date(iso));
}

function toE164(phone: string): string | null {
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('0') && digits.length === 10) return '+33' + digits.slice(1);
  return null;
}

// ── Handler ─────────────────────────────────────────────────────
export const POST: APIRoute = async ({ request }) => {
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_MESSAGING_SERVICE_SID || !CAL_WEBHOOK_SECRET) {
    return new Response('Server misconfigured', { status: 500 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-cal-signature-256');
  if (!verifyCalSignature(rawBody, signature, CAL_WEBHOOK_SECRET)) {
    return new Response('Invalid signature', { status: 401 });
  }

  let event: CalWebhookPayload;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  // On ne gère que la création de RDV pour l'instant
  if (event.triggerEvent !== 'BOOKING_CREATED') {
    return new Response('Ignored', { status: 200 });
  }

  const attendee = event.payload.attendees?.[0];
  const rawPhone = attendee?.phoneNumber;
  const startTime = event.payload.startTime;
  if (!rawPhone || !startTime) {
    return new Response('Missing phone or startTime', { status: 200 });
  }

  const to = toE164(rawPhone);
  if (!to) {
    return new Response('Invalid phone', { status: 200 });
  }

  const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
  const prenom = attendee?.name?.split(' ')[0] ?? '';
  const dateFr = formatDateFr(startTime);
  const location = event.payload.location ?? 'Voir email de confirmation pour le lieu';

  // 1. Confirmation immédiate
  const confirmBody =
    `Bonjour ${prenom},\n` +
    `Votre RDV avec Laury Dernoncourt est confirmé pour le ${dateFr}.\n` +
    `${location}\n` +
    `À bientôt !`;

  // 2. Rappel J-1 (programmé côté Twilio, jusqu'à 35 j à l'avance)
  const reminderAt = new Date(new Date(startTime).getTime() - 24 * 60 * 60 * 1000);
  const reminderBody =
    `Rappel : votre RDV avec Laury Dernoncourt a lieu demain ${dateFr}.\n` +
    `Pour annuler ou reporter, merci de prévenir dès que possible.`;

  const results: unknown[] = [];
  try {
    const confirm = await client.messages.create({
      to,
      messagingServiceSid: TWILIO_MESSAGING_SERVICE_SID,
      body: confirmBody,
    });
    results.push({ type: 'confirm', sid: confirm.sid });
  } catch (err) {
    return new Response(`Twilio confirm failed: ${(err as Error).message}`, { status: 500 });
  }

  // Programmer le rappel seulement s'il est dans le futur et dans les 35 jours (limite Twilio)
  const now = Date.now();
  const in35d = now + 35 * 24 * 60 * 60 * 1000;
  if (reminderAt.getTime() > now && reminderAt.getTime() < in35d) {
    try {
      const reminder = await client.messages.create({
        to,
        messagingServiceSid: TWILIO_MESSAGING_SERVICE_SID,
        body: reminderBody,
        scheduleType: 'fixed',
        sendAt: reminderAt,
      });
      results.push({ type: 'reminder', sid: reminder.sid, sendAt: reminderAt.toISOString() });
    } catch (err) {
      results.push({ type: 'reminder', error: (err as Error).message });
    }
  }

  return new Response(JSON.stringify({ ok: true, results }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
