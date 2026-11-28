import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import type {Session, User} from '@supabase/supabase-js';
import {isSupabaseConfigured, supabase} from '../lib/supabase';

interface AuthActionResult {
  ok: boolean;
  message?: string;
  needsEmailConfirmation?: boolean;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isConfigured: boolean;
  signInWithPassword: (email: string, password: string) => Promise<AuthActionResult>;
  signUpWithPassword: (email: string, password: string) => Promise<AuthActionResult>;
  signInWithMagicLink: (email: string) => Promise<AuthActionResult>;
  verifyEmailOtp: (email: string, token: string) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({children}: {children: React.ReactNode}) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;

    supabase.auth
      .getSession()
      .then(({data, error}) => {
        if (!active) return;
        if (!error) {
          setSession(data.session ?? null);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    const {
      data: {subscription},
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signInWithPassword = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      if (!supabase) {
        return {ok: false, message: 'Supabase environment variables are not configured.'};
      }
      const {error} = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        return {ok: false, message: error.message};
      }
      return {ok: true};
    },
    [],
  );

  const signUpWithPassword = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      if (!supabase) {
        return {ok: false, message: 'Supabase environment variables are not configured.'};
      }
      const {data, error} = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) {
        return {ok: false, message: error.message};
      }
      if (!data.session) {
        return {
          ok: true,
          needsEmailConfirmation: true,
          message: 'Account created! Check your inbox to confirm your email address.',
        };
      }
      return {ok: true};
    },
    [],
  );

  const signInWithMagicLink = useCallback(async (email: string): Promise<AuthActionResult> => {
    if (!supabase) {
      return {ok: false, message: 'Supabase environment variables are not configured.'};
    }
    const {error} = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        shouldCreateUser: true,
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) {
      return {ok: false, message: error.message};
    }
    return {
      ok: true,
      needsEmailConfirmation: true,
      message: 'Verification email sent! Tap the link in your inbox to continue.',
    };
  }, []);

  const verifyEmailOtp = useCallback(
    async (email: string, token: string): Promise<AuthActionResult> => {
      if (!supabase) {
        return {ok: false, message: 'Supabase environment variables are not configured.'};
      }
      const {error} = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: token.trim(),
        type: 'email',
      });
      if (error) {
        return {ok: false, message: error.message};
      }
      return {ok: true};
    },
    [],
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      loading,
      isConfigured: isSupabaseConfigured,
      signInWithPassword,
      signUpWithPassword,
      signInWithMagicLink,
      verifyEmailOtp,
      signOut,
    }),
    [
      session,
      loading,
      signInWithPassword,
      signUpWithPassword,
      signInWithMagicLink,
      verifyEmailOtp,
      signOut,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
