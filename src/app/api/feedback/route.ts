import { NextRequest, NextResponse } from 'next/server';
import type { FeedbackPayload } from '@/lib/feedbackApi';

function resolveFeedbackBackendUrl(): string | undefined {
  const primary = process.env.NEXT_PUBLIC_API_URL;
  if (!primary) {
    return undefined;
  }
  if (primary.endsWith('/chat')) {
    return primary.replace(/\/chat$/, '/feedback');
  }
  return `${primary.replace(/\/$/, '')}/feedback`;
}

const BACKEND_URL = resolveFeedbackBackendUrl();

const MAX_ATTEMPTS = 3;
const RETRY_DELAYS_MS = [5_000, 15_000];
const REQUEST_TIMEOUT_MS = 50_000;

async function tryForward(payload: FeedbackPayload): Promise<boolean> {
  if (!BACKEND_URL) {
    return false;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: NextRequest) {
  let payload: FeedbackPayload;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (attempt > 0) {
      await sleep(RETRY_DELAYS_MS[attempt - 1]);
    }
    const ok = await tryForward(payload);
    if (ok) {
      return NextResponse.json({ ok: true });
    }
  }

  return NextResponse.json({ ok: false, error: 'backend_unavailable' }, { status: 503 });
}
