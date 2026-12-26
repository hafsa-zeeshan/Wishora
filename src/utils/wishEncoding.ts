import { CARD_THEMES, type CardThemeId } from '../data/content';

export interface WishPayload {
  recipient: string;
  sender: string;
  message: string;
  theme: CardThemeId;
}

export const MAX_NAME_LENGTH = 40;
export const MAX_MESSAGE_LENGTH = 240;

const VALID_THEME_IDS = new Set<string>(CARD_THEMES.map((t) => t.id));

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(input: string): Uint8Array {
  let base64 = input.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4 !== 0) {
    base64 += '=';
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  // Strip control characters except newlines in message; preserve Unicode, Urdu, and emojis
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export function encodeWishToHash(payload: WishPayload): string {
  const cleanPayload = {
    r: sanitizeText(payload.recipient, MAX_NAME_LENGTH),
    s: sanitizeText(payload.sender, MAX_NAME_LENGTH),
    m: sanitizeText(payload.message, MAX_MESSAGE_LENGTH),
    t: VALID_THEME_IDS.has(payload.theme) ? payload.theme : 'aurora-night',
  };
  const json = JSON.stringify(cleanPayload);
  const bytes = new TextEncoder().encode(json);
  return `#wish=${bytesToBase64Url(bytes)}`;
}

export function decodeWishFromHash(hash: string): WishPayload | null {
  if (!hash || !hash.startsWith('#wish=')) return null;
  const raw = hash.slice('#wish='.length).split('&')[0];
  if (!raw || raw.length > 4000) return null;

  try {
    const bytes = base64UrlToBytes(raw);
    const json = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    const parsed = JSON.parse(json) as Record<string, unknown>;

    const recipient = sanitizeText(parsed.r, MAX_NAME_LENGTH);
    const sender = sanitizeText(parsed.s, MAX_NAME_LENGTH);
    const message = sanitizeText(parsed.m, MAX_MESSAGE_LENGTH);
    const themeRaw = typeof parsed.t === 'string' ? parsed.t : 'aurora-night';
    const theme: CardThemeId = VALID_THEME_IDS.has(themeRaw)
      ? (themeRaw as CardThemeId)
      : 'aurora-night';

    if (!recipient || !sender || !message) {
      return null;
    }

    return { recipient, sender, message, theme };
  } catch {
    return null;
  }
}

export function buildWishUrl(payload: WishPayload): string {
  const baseUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;
  return `${baseUrl}${encodeWishToHash(payload)}`;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
