'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { getSupabaseBrowserClient, isSupabaseBrowserConfigured } from '@/lib/supabase/client';

export interface SupabaseProfile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_key: string | null;
}

export interface AuthSessionState {
  user: User | null;
  profile: SupabaseProfile | null;
  loading: boolean;
  supabaseConfigured: boolean;
  signOut: () => Promise<void>;
}

export function useAuthSession(): AuthSessionState {
  const supabaseConfigured = isSupabaseBrowserConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<SupabaseProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(supabaseConfigured);

  useEffect(() => {
    if (!supabaseConfigured) {
      setLoading(false);
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchProfile(currentUser: User) {
      if (!supabase) return;
      const { data } = await supabase
        .from('profiles')
        .select('id, username, display_name, avatar_key')
        .eq('id', currentUser.id)
        .maybeSingle();

      if (!cancelled) {
        setProfile((data as SupabaseProfile | null) ?? null);
      }
    }

    // Initial session restore (persists across browser refreshes)
    supabase.auth
      .getSession()
      .then(async ({ data: { session } }) => {
        if (cancelled) return;
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          await fetchProfile(currentUser);
        } else {
          setProfile(null);
        }
        if (!cancelled) setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    // Live subscription for sign-in / sign-out / token refresh without reload
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return;
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        void fetchProfile(nextUser);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [supabaseConfigured]);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, []);

  return { user, profile, loading, supabaseConfigured, signOut };
}
