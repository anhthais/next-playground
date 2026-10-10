export const principles = [
  {
    number: '01',
    title: 'Treat the URL as state',
    detail: 'Normalize shareable result contracts.',
  },
  {
    number: '02',
    title: 'Search on the server',
    detail: 'Keep provider access and truth on the route.',
  },
  {
    number: '03',
    title: 'Choose navigation deliberately',
    detail: 'Match page or cursor to the data shape.',
  },
] as const;

export const shipChecks = [
  {
    label: 'Normalize',
    detail: 'Cap, validate, and omit default URL parameters.',
  },
  {
    label: 'Order',
    detail: 'Use a unique tie-breaker before issuing cursors.',
  },
  {
    label: 'Navigate',
    detail: 'Keep pagination as links and announce result changes.',
  },
  {
    label: 'Index',
    detail: 'Audit canonical and robots behavior for query permutations.',
  },
] as const;
