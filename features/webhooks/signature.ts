import 'server-only';

import { createHmac, timingSafeEqual } from 'node:crypto';

const MAX_AGE_SECONDS = 5 * 60;
const hexadecimalSignature = /^[a-f0-9]{64}$/;

export type SignatureResult =
  | { valid: true }
  | { valid: false; reason: 'invalid_signature' | 'malformed_timestamp' | 'stale_timestamp' };

export function verifyWebhookSignature(input: {
  rawBody: Uint8Array;
  timestamp: string;
  signature: string;
  secret: string;
  now: Date;
}): SignatureResult {
  const timestamp = Number(input.timestamp);
  if (!Number.isSafeInteger(timestamp) || timestamp <= 0) {
    return { valid: false, reason: 'malformed_timestamp' };
  }

  if (Math.abs(Math.floor(input.now.getTime() / 1_000) - timestamp) > MAX_AGE_SECONDS) {
    return { valid: false, reason: 'stale_timestamp' };
  }

  const normalizedSignature = input.signature.toLowerCase();
  if (!hexadecimalSignature.test(normalizedSignature)) {
    return { valid: false, reason: 'invalid_signature' };
  }

  const hmac = createHmac('sha256', input.secret);
  hmac.update(`${input.timestamp}.`);
  hmac.update(input.rawBody);
  const expected = Buffer.from(hmac.digest('hex'), 'utf8');
  const received = Buffer.from(normalizedSignature, 'utf8');

  return expected.length === received.length && timingSafeEqual(expected, received)
    ? { valid: true }
    : { valid: false, reason: 'invalid_signature' };
}
