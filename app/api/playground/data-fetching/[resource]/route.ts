import { NextRequest, NextResponse } from 'next/server';

const resources = new Set(['profile', 'recommendations']);
const outcomes = new Set(['success', 'empty', 'error']);

export async function GET(request: NextRequest, context: RouteContext<'/api/playground/data-fetching/[resource]'>) {
  const { resource } = await context.params;
  const outcome = request.nextUrl.searchParams.get('outcome') ?? 'success';
  const requestedLatency = Number(request.nextUrl.searchParams.get('latency') ?? '0');
  const latency = Number.isFinite(requestedLatency) ? Math.min(Math.max(requestedLatency, 0), 2000) : 0;

  if (!resources.has(resource) || !outcomes.has(outcome)) {
    return NextResponse.json({ error: 'Unsupported playground scenario' }, { status: 400 });
  }

  await new Promise((resolve) => setTimeout(resolve, latency));

  if (outcome === 'error') {
    return NextResponse.json(
      { error: `Simulated ${resource} failure` },
      {
        headers: { 'Server-Timing': `playground;dur=${latency}` },
        status: 503,
      },
    );
  }

  return NextResponse.json(
    {
      data: outcome === 'empty' ? [] : { resource, ready: true },
      meta: { latency, resource, generatedAt: new Date().toISOString() },
    },
    {
      headers: {
        'Cache-Control': 'no-store',
        'Server-Timing': `playground;dur=${latency}`,
      },
    },
  );
}
