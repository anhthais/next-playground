export const REQUEST_ID_HEADER = 'x-request-id';

const requestIdPattern = /^[A-Za-z0-9][A-Za-z0-9._:-]{7,63}$/;

export function normalizeRequestId(value: string | null): string {
  return value !== null && requestIdPattern.test(value) ? value : crypto.randomUUID();
}
