'use client';

import Link from '@/components/IntentLink';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { setAnalyticsIdentity, trackLoginResult } from '@/lib/analytics/browser';
import { authChangedEvent, authReturnPath } from '@/lib/ai-font/auth-navigation';

const authConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
const anonymousSessionTtlMs = 30_000;
const control = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

function AccountIcon() {
  return <svg aria-hidden="true" className="h-9 w-9 text-slate-300 dark:text-slate-400" viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="currentColor" /><circle cx="18" cy="13" r="7" fill="white" /><path d="M8 32.97C8 25 12 18 18 18S28 25 28 32.97A18 18 0 0 1 8 32.97Z" fill="white" /></svg>;
}

export default function AccountMenu() {
  const pathname = usePathname();
  const [user, setUser] = useState<{ email?: string; displayName?: string; avatarUrl?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const menu = useRef<HTMLDetailsElement>(null);
  const activeRequest = useRef<AbortController | null>(null);
  const anonymousUntil = useRef(0);

  const refresh = useCallback(async (force = false) => {
    if (!authConfigured) return;
    if (!force && activeRequest.current) return;
    // A login in another tab can set a Supabase session cookie during the TTL.
    if (!force && Date.now() < anonymousUntil.current && !/(?:^|;\s*)sb-[^=;]+-auth-token(?:\.\d+)?=/.test(document.cookie)) return;

    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 12_000);
    anonymousUntil.current = 0;
    try {
      const response = await fetch('/api/ai-font/auth/session', {
        cache: 'no-store', signal: controller.signal,
      });
      if (!response.ok) return;
      const result = await response.json();
      if (controller.signal.aborted) return;
      if (!result.user) anonymousUntil.current = Date.now() + anonymousSessionTtlMs;
      setUser(result.user);
      setAnalyticsIdentity(result.analytics || null);
      trackLoginResult(result.loginEvent);
    } catch { /* A sign-in service outage must not disrupt free tools. */ }
    finally {
      window.clearTimeout(timeout);
      if (activeRequest.current === controller) activeRequest.current = null;
    }
  }, []);

  useEffect(() => {
    const onFocus = () => { void refresh(); };
    const onAuthChanged = () => { void refresh(true); };
    window.addEventListener('focus', onFocus);
    window.addEventListener(authChangedEvent, onAuthChanged);
    return () => {
      activeRequest.current?.abort();
      activeRequest.current = null;
      window.removeEventListener('focus', onFocus);
      window.removeEventListener(authChangedEvent, onAuthChanged);
    };
  }, [refresh]);

  useEffect(() => { void refresh(); }, [pathname, refresh]);

  useEffect(() => {
    function close(event: Event) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    }
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape); };
  }, []);

  async function signOut() {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/ai-font/auth/signout', { method: 'POST' });
      if (!response.ok) throw new Error();
      setUser(null); setAnalyticsIdentity(null);
      window.dispatchEvent(new Event(authChangedEvent));
    } catch { setError('Could not sign out. Please try again.'); }
    finally { setBusy(false); }
  }

  if (!user) return <Link href={`/login?next=${encodeURIComponent(authReturnPath(pathname))}`} className={control} aria-label="Log in" title="Log in"><AccountIcon /></Link>;

  const initial = Array.from(user.displayName?.trim() || user.email?.trim() || 'U')[0].toLocaleUpperCase();

  return <details ref={menu} className="relative">
    <summary aria-label="Account" title={user.displayName || user.email || 'Account'} className="flex h-11 w-11 shrink-0 cursor-pointer list-none items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 [&::-webkit-details-marker]:hidden"><span aria-hidden="true">{initial}</span></summary>
    <div className="absolute right-0 top-full z-50 mt-3 w-56 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-lg shadow-slate-900/10">
      <div className="border-b border-border px-4 py-3.5">
        <p className="truncate text-sm font-semibold text-foreground">{user.displayName || 'Your account'}</p>
        <p className="mt-1 truncate text-xs text-muted-foreground" title={user.email}>{user.email}</p>
      </div>
      <div className="space-y-1 p-2">
        <Link href="/account" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted focus-visible:bg-muted" onClick={() => { if (menu.current) menu.current.open = false; }}><svg aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></svg>Account & billing</Link>
        <Link href="/my-fonts" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted focus-visible:bg-muted" onClick={() => { if (menu.current) menu.current.open = false; }}><svg aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path strokeLinejoin="round" d="M3 7V4h7l2 3h9v13H3Z" /></svg>My fonts & purchases</Link>
      </div>
      <div className="border-t border-border p-2">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted focus-visible:bg-muted disabled:opacity-50" disabled={busy} onClick={signOut}><svg aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path strokeLinecap="round" strokeLinejoin="round" d="M9 4H4v16h5m6-12 4 4-4 4m-7-4h11" /></svg>{busy ? 'Signing out…' : 'Sign out'}</button>
        {error && <p role="alert" className="px-3 py-2 text-xs text-red-600">{error}</p>}
      </div>
    </div>
  </details>;
}
