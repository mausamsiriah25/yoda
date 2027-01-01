'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, UserPlus, KeyRound, Info } from 'lucide-react';
import { getSupabaseBrowserClient, isSupabaseBrowserConfigured } from '@/lib/supabase/client';
import { useYodaStore } from '@/store/useYodaStore';

type AuthTab = 'login' | 'signup' | 'forgot';

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const updateProfileIdentity = useYodaStore((s) => s.updateProfileIdentity);
  const supabaseConfigured = isSupabaseBrowserConfigured();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);

    if (!supabaseConfigured) {
      if (tab === 'signup' && username.trim()) {
        updateProfileIdentity(username.trim(), username.trim());
        setStatusMsg(
          `Supabase is not configured yet—updated your local player identity to "${username.trim()}". Cloud login & email verification will activate once Supabase credentials are added.`
        );
      } else {
        setStatusMsg(
          'Supabase Auth is not configured in this environment. You can still play all games and track local progress on your Profile page.'
        );
      }
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setSubmitting(true);
    try {
      if (tab === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username: username.trim() } },
        });
        if (error) setErrorMsg(error.message);
        else setStatusMsg('Check your email to verify your YODA account.');
      } else if (tab === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        if (data.session) {
          const metaUsername =
            (data.user?.user_metadata?.username as string | undefined)?.trim();
          if (metaUsername) {
            updateProfileIdentity(metaUsername, metaUsername);
          }
          // Redirect directly to YODA homepage after successful sign-in
          router.push('/');
          router.refresh();
          return;
        }
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) setErrorMsg(error.message);
        else setStatusMsg('Password reset instructions sent if an account exists.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
          YODA Player Identity
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-[#F2F5F2]">
          {tab === 'login' && 'Sign In'}
          {tab === 'signup' && 'Create Account'}
          {tab === 'forgot' && 'Reset Password'}
        </h1>

        {!supabaseConfigured && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#26342A] bg-[#101612] p-3 text-xs text-[#9BA79D]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#75E36A]" />
            <span>
              Cloud auth is in standby mode (Supabase env keys not set). Local play and profile
              tracking work without an account.
            </span>
          </div>
        )}

        <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-[#26342A] bg-[#080B09] p-1 text-xs">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`rounded-lg py-2 font-medium ${
              tab === 'login' ? 'bg-[#141C17] text-[#75E36A]' : 'text-[#9BA79D]'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setTab('signup')}
            className={`rounded-lg py-2 font-medium ${
              tab === 'signup' ? 'bg-[#141C17] text-[#75E36A]' : 'text-[#9BA79D]'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => setTab('forgot')}
            className={`rounded-lg py-2 font-medium ${
              tab === 'forgot' ? 'bg-[#141C17] text-[#75E36A]' : 'text-[#9BA79D]'
            }`}
          >
            Forgot
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {tab === 'signup' && (
            <div>
              <label htmlFor="auth-user" className="mb-1 block text-xs font-medium text-[#F2F5F2]">
                Username
              </label>
              <input
                id="auth-user"
                type="text"
                required
                minLength={3}
                maxLength={24}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="yoda_player"
                className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] focus:border-[#75E36A] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-medium text-[#F2F5F2]">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] focus:border-[#75E36A] focus:outline-none"
            />
          </div>

          {tab !== 'forgot' && (
            <div>
              <label htmlFor="auth-pass" className="mb-1 block text-xs font-medium text-[#F2F5F2]">
                Password
              </label>
              <input
                id="auth-pass"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full rounded-xl border border-[#26342A] bg-[#080B09] px-3.5 py-2.5 text-sm text-[#F2F5F2] focus:border-[#75E36A] focus:outline-none"
              />
            </div>
          )}

          {statusMsg && (
            <p className="rounded-xl border border-[#75E36A]/40 bg-[#75E36A]/10 p-3 text-xs text-[#F2F5F2]">
              {statusMsg}
            </p>
          )}
          {errorMsg && (
            <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#75E36A] py-2.5 text-sm font-semibold text-[#080B09] hover:bg-[#5fd454] disabled:opacity-60"
          >
            {tab === 'login' && (
              <>
                <LogIn className="h-4 w-4" /> {submitting ? 'Signing In...' : 'Sign In'}
              </>
            )}
            {tab === 'signup' && (
              <>
                <UserPlus className="h-4 w-4" /> {submitting ? 'Creating Account...' : 'Create Account'}
              </>
            )}
            {tab === 'forgot' && (
              <>
                <KeyRound className="h-4 w-4" /> {submitting ? 'Sending...' : 'Send Reset Link'}
              </>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-[#26342A] pt-4">
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-xl border border-[#26342A] bg-[#101612] py-2.5 text-xs font-medium text-[#9BA79D]/60"
          >
            Continue with Google (Coming Soon)
          </button>
        </div>
      </div>
    </div>
  );
}
