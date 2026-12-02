import { NextResponse } from 'next/server';
import { apiFetch, KEY_COOKIE } from '@/lib/api';

// One-click sign-in for judges and visitors. Uses a demo
// business key kept on the server (DEMO_API_KEY, or the
// showcase estate's key), so nobody has to paste a key.
export async function POST() {
  const key = process.env.DEMO_API_KEY
    || process.env.SHOWCASE_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: 'The demo sign-in isn’t set up.' },
      { status: 503 }
    );
  }

  const me = await apiFetch('/v1/me', { key }).catch(() => null);
  if (!me?.ok) {
    return NextResponse.json(
      { error: 'Can’t reach the Connect API. Try again.' },
      { status: 502 }
    );
  }

  const res = NextResponse.json({ business: me.data });
  res.cookies.set(KEY_COOKIE, key, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  });
  return res;
}
