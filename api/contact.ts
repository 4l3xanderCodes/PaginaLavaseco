import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

/** Respuesta JSON tipada del endpoint */
export interface ContactApiResponse {
  ok: boolean;
  message: string;
}

/** Payload esperado del formulario de contacto */
interface ContactPayload {
  nombre: string;
  telefono: string;
  correo: string;
  mensaje: string;
  /** Honeypot anti-spam: debe venir vacío */
  website?: string;
}

interface ValidatedContact {
  nombre: string;
  telefono: string;
  correo: string;
  mensaje: string;
}

const MAX_LENGTH = {
  nombre: 100,
  telefono: 20,
  correo: 120,
  mensaje: 1500,
} as const;

/** Rate limit: máximo 3 envíos cada 10 minutos por IP */
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const rateLimitStore = new Map<string, number[]>();

/** Regex de correo: anclado, sin backtracking catastrófico */
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Formato básico de teléfono chileno:
 * móvil (+56) 9 XXXX XXXX | fijo (+56) 2–9 XXXX XXXX
 * admite espacios, guiones y puntos como separadores
 */
const CHILE_PHONE_REGEX =
  /^(?:\+?56)?[\s.-]?(?:9[\s.-]?\d{4}[\s.-]?\d{4}|[2-9][\s.-]?\d{3,4}[\s.-]?\d{4})$/;

function json(
  res: VercelResponse,
  status: number,
  body: ContactApiResponse
): void {
  res.status(status).json(body);
}

function isProduction(): boolean {
  return process.env.NODE_ENV === 'production' || process.env.VERCEL_ENV === 'production';
}

function publicErrorMessage(fallback: string, err: unknown): string {
  if (isProduction()) {
    return fallback;
  }
  if (err instanceof Error) {
    return `${fallback}: ${err.message}`;
  }
  return fallback;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function trimString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  return value.trim();
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(',')[0]?.trim() || 'unknown';
  }
  return req.socket?.remoteAddress || 'unknown';
}

function normalizeOrigin(value: string): string {
  return value.trim().replace(/\/$/, '');
}

function hostToOrigin(host: string): string {
  const cleaned = host.trim().replace(/\/$/, '');
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    return normalizeOrigin(cleaned);
  }
  return normalizeOrigin(`https://${cleaned}`);
}

/** Orígenes permitidos: ALLOWED_ORIGIN + dominios Vercel del deploy */
function getAllowedOrigins(): string[] {
  const configured = (process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map((o) => normalizeOrigin(o))
    .filter(Boolean);

  const vercelHosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ];

  for (const host of vercelHosts) {
    if (!host?.trim()) continue;
    const origin = hostToOrigin(host);
    if (!configured.includes(origin)) {
      configured.push(origin);
    }
  }

  return configured;
}

function resolveRequestOrigin(req: VercelRequest): string | null {
  const originHeader = req.headers.origin;
  if (typeof originHeader === 'string' && originHeader.length > 0) {
    return normalizeOrigin(originHeader);
  }

  const refererHeader = req.headers.referer;
  if (typeof refererHeader === 'string' && refererHeader.length > 0) {
    try {
      return new URL(refererHeader).origin;
    } catch {
      return null;
    }
  }

  return null;
}

/** True si Origin/Referer coincide con el Host de la request (mismo sitio). */
function isSameOriginRequest(req: VercelRequest): boolean {
  const requestOrigin = resolveRequestOrigin(req);
  if (!requestOrigin) return false;

  const rawHost = req.headers['x-forwarded-host'] || req.headers.host;
  if (!rawHost) return false;
  const host = Array.isArray(rawHost) ? rawHost[0] : rawHost;
  if (!host) return false;

  return requestOrigin === hostToOrigin(host.split(',')[0] || host);
}

function isOriginAllowed(req: VercelRequest): boolean {
  // Mismo host que sirve la página y la API (caso típico en Vercel)
  if (isSameOriginRequest(req)) {
    return true;
  }

  const allowed = getAllowedOrigins();
  if (allowed.length === 0) {
    return !isProduction();
  }

  const requestOrigin = resolveRequestOrigin(req);
  if (!requestOrigin) {
    return false;
  }

  return allowed.includes(requestOrigin);
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const previous = rateLimitStore.get(ip) ?? [];
  const recent = previous.filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent);
    return false;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);

  // Limpieza ocasional de IPs inactivas
  if (rateLimitStore.size > 5000) {
    for (const [key, stamps] of rateLimitStore) {
      const alive = stamps.filter((ts) => ts > windowStart);
      if (alive.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, alive);
      }
    }
  }

  return true;
}

function validatePayload(body: unknown):
  | { ok: true; data: ValidatedContact; honeypotTriggered: boolean }
  | { ok: false; message: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, message: 'Cuerpo de la solicitud inválido.' };
  }

  const raw = body as Record<string, unknown>;

  const website = trimString(raw.website ?? '');
  if (website && website.length > 0) {
    return { ok: true, data: { nombre: '', telefono: '', correo: '', mensaje: '' }, honeypotTriggered: true };
  }

  const nombre = trimString(raw.nombre);
  const telefonoRaw = trimString(raw.telefono);
  const telefono = telefonoRaw ?? '';
  const correo = trimString(raw.correo);
  const mensaje = trimString(raw.mensaje);

  if (!nombre || !correo || !mensaje) {
    return {
      ok: false,
      message: 'Los campos nombre, correo y mensaje son obligatorios.',
    };
  }

  if (nombre.length > MAX_LENGTH.nombre) {
    return { ok: false, message: `El nombre no puede superar ${MAX_LENGTH.nombre} caracteres.` };
  }
  if (telefono.length > MAX_LENGTH.telefono) {
    return { ok: false, message: `El teléfono no puede superar ${MAX_LENGTH.telefono} caracteres.` };
  }
  if (correo.length > MAX_LENGTH.correo) {
    return { ok: false, message: `El correo no puede superar ${MAX_LENGTH.correo} caracteres.` };
  }
  if (mensaje.length > MAX_LENGTH.mensaje) {
    return { ok: false, message: `El mensaje no puede superar ${MAX_LENGTH.mensaje} caracteres.` };
  }

  if (!EMAIL_REGEX.test(correo)) {
    return { ok: false, message: 'El formato del correo electrónico no es válido.' };
  }

  if (telefono && !CHILE_PHONE_REGEX.test(telefono)) {
    return {
      ok: false,
      message: 'El teléfono debe tener formato chileno válido (ej. +56 9 1234 5678) o quedar vacío.',
    };
  }

  return {
    ok: true,
    honeypotTriggered: false,
    data: { nombre, telefono, correo, mensaje },
  };
}

function buildEmailContent(data: ValidatedContact): { subject: string; text: string; html: string } {
  const nombre = escapeHtml(data.nombre);
  const telefono = escapeHtml(data.telefono);
  const correo = escapeHtml(data.correo);
  const mensaje = escapeHtml(data.mensaje).replace(/\r\n|\r|\n/g, '<br />');

  const telHref = data.telefono.replace(/[^\d+]/g, '');
  const telefonoHtml = data.telefono
    ? `<a href="tel:${escapeHtml(telHref)}">${telefono}</a>`
    : 'No indicado';

  const subject = `Nuevo contacto web — ${data.nombre.slice(0, 60)}`;

  const text = [
    'Nuevo mensaje desde el formulario de contacto',
    '',
    `Nombre: ${data.nombre}`,
    `Teléfono: ${data.telefono || 'No indicado'}`,
    `Correo: ${data.correo}`,
    '',
    'Comentarios:',
    data.mensaje,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8" /><title>${escapeHtml(subject)}</title></head>
<body style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
  <h1 style="font-size: 1.25rem;">Nuevo mensaje desde el formulario de contacto</h1>
  <p><strong>Nombre:</strong> ${nombre}</p>
  <p><strong>Teléfono:</strong> ${telefonoHtml}</p>
  <p><strong>Correo:</strong> <a href="mailto:${correo}">${correo}</a></p>
  <p><strong>Comentarios:</strong></p>
  <p>${mensaje}</p>
</body>
</html>`;

  return { subject, text, html };
}

async function sendWithResend(
  destination: string,
  replyTo: string,
  content: { subject: string; text: string; html: string }
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY no configurada');
  }

  const from = process.env.RESEND_FROM_EMAIL || 'Lavandería <onboarding@resend.dev>';
  const resend = new Resend(apiKey);
  const result = await resend.emails.send({
    from,
    to: destination,
    replyTo,
    subject: content.subject,
    text: content.text,
    html: content.html,
  });

  if (result.error) {
    throw new Error(result.error.message || 'Error al enviar con Resend');
  }
}

async function sendWithSmtp(
  destination: string,
  replyTo: string,
  content: { subject: string; text: string; html: string }
): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || '587');
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('Variables SMTP incompletas (SMTP_HOST, SMTP_USER, SMTP_PASS)');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const from = process.env.SMTP_FROM || user;

  await transporter.sendMail({
    from,
    to: destination,
    replyTo,
    subject: content.subject,
    text: content.text,
    html: content.html,
  });
}

async function sendContactEmail(data: ValidatedContact): Promise<void> {
  const destination = process.env.DESTINATION_EMAIL?.trim();
  if (!destination) {
    throw new Error('DESTINATION_EMAIL no configurada');
  }

  const content = buildEmailContent(data);

  if (process.env.RESEND_API_KEY) {
    await sendWithResend(destination, data.correo, content);
    return;
  }

  if (process.env.SMTP_HOST) {
    await sendWithSmtp(destination, data.correo, content);
    return;
  }

  throw new Error('No hay proveedor de correo configurado (RESEND_API_KEY o SMTP_*)');
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  const requestOrigin = resolveRequestOrigin(req);
  const allowedOrigins = getAllowedOrigins();
  if (
    requestOrigin &&
    (isSameOriginRequest(req) || allowedOrigins.includes(requestOrigin))
  ) {
    res.setHeader('Access-Control-Allow-Origin', requestOrigin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    json(res, 405, { ok: false, message: 'Método no permitido. Use POST.' });
    return;
  }

  try {
    if (!isOriginAllowed(req)) {
      json(res, 403, { ok: false, message: 'Origen no autorizado.' });
      return;
    }

    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      json(res, 429, {
        ok: false,
        message: 'Demasiadas solicitudes. Intente nuevamente en unos minutos.',
      });
      return;
    }

    const validation = validatePayload(req.body);

    if (!validation.ok) {
      json(res, 400, { ok: false, message: validation.message });
      return;
    }

    // Honeypot: responder 200 OK silencioso sin enviar correo
    if (validation.honeypotTriggered) {
      json(res, 200, { ok: true, message: 'Mensaje recibido. Gracias por contactarnos.' });
      return;
    }

    await sendContactEmail(validation.data);

    json(res, 200, { ok: true, message: 'Mensaje enviado correctamente. Gracias por contactarnos.' });
  } catch (err) {
    console.error('[api/contact]', err);
    json(res, 500, {
      ok: false,
      message: publicErrorMessage(
        'No se pudo enviar el mensaje. Intente más tarde.',
        err
      ),
    });
  }
}
