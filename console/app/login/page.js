'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function signIn(url, body) {
    setBusy(true);
    setError('');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error || 'Sign-in failed');
    router.replace('/');
    router.refresh();
  }

  function submit(e) {
    e.preventDefault();
    signIn('/api/session', { key });
  }

  function tryDemo() {
    signIn('/api/session/demo');
  }

  return (
    <div className="center">
      <form className="login stack" onSubmit={submit}>
        <div>
          <div className="eyebrow">LagID Connect</div>
          <h1>Business Console</h1>
          <p className="muted" style={{ marginTop: 8 }}>
            Sign in with your business API key.
          </p>
        </div>
        <label className="field">
          API key
          <input
            type="password"
            placeholder="lc_test_..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            autoComplete="off"
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit" disabled={busy || !key}>
          {busy ? 'Checking…' : 'Sign in'}
        </button>
        <div className="muted small" style={{ textAlign: 'center' }}>
          or
        </div>
        <button
          className="btn ghost"
          type="button"
          onClick={tryDemo}
          disabled={busy}
        >
          Try the demo business (Ikeja Heights Estate)
        </button>
        <p className="muted small">
          No key needed for the demo. The first sign-in can take
          up to a minute while the API wakes up.
        </p>
      </form>
    </div>
  );
}
