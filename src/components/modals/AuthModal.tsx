import React, {useEffect, useState} from 'react';
import {Cloud, KeyRound, Mail, Sparkles} from 'lucide-react';
import {useAuth} from '../../context/AuthContext';
import {useLibrary} from '../../context/LibraryContext';
import {BottomSheet} from '../ui/BottomSheet';

type AuthMode = 'signin' | 'signup' | 'magic';

interface AuthModalProps {
  open: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
}

export function AuthModal({open, initialMode = 'signin', onClose}: AuthModalProps) {
  const {isConfigured, signInWithPassword, signUpWithPassword, signInWithMagicLink} = useAuth();
  const {showToast} = useLibrary();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setErrorMessage(null);
    setInfoMessage(null);
  }, [open, initialMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (mode !== 'magic' && password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    setInfoMessage(null);

    try {
      const result =
        mode === 'signin'
          ? await signInWithPassword(email, password)
          : mode === 'signup'
            ? await signUpWithPassword(email, password)
            : await signInWithMagicLink(email);

      if (!result.ok) {
        setErrorMessage(result.message || 'Authentication failed. Please try again.');
        return;
      }

      if (result.needsEmailConfirmation) {
        setInfoMessage(result.message || 'Check your email to finish signing in.');
        return;
      }

      showToast(mode === 'signup' ? 'Account created & syncing' : 'Signed in & syncing', 'success');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Sync across devices"
      subtitle="Sign in with Supabase to keep your library synced across desktop and mobile."
    >
      {!isConfigured ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)]/70 p-4">
            <div className="flex items-start gap-3">
              <Cloud size={20} className="mt-0.5 shrink-0 text-[var(--astryx-accent)]" />
              <div className="space-y-2 text-sm leading-relaxed text-[var(--astryx-text-secondary)]">
                <p className="font-semibold text-[var(--astryx-text-primary)]">
                  Supabase environment variables are not set yet
                </p>
                <p>
                  Run <code className="rounded bg-[var(--astryx-bg-surface)] px-1.5 py-0.5 text-xs">supabase/schema.sql</code> in
                  your Supabase SQL Editor, then add <code className="rounded bg-[var(--astryx-bg-surface)] px-1.5 py-0.5 text-xs">VITE_SUPABASE_URL</code> and{' '}
                  <code className="rounded bg-[var(--astryx-bg-surface)] px-1.5 py-0.5 text-xs">VITE_SUPABASE_ANON_KEY</code> to
                  your <code className="rounded bg-[var(--astryx-bg-surface)] px-1.5 py-0.5 text-xs">.env</code> and Vercel Project Settings.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[var(--astryx-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)]"
          >
            Got it
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Mode Switcher */}
          <div
            role="tablist"
            aria-label="Authentication method"
            className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)]/70 p-1"
          >
            {(
              [
                {id: 'signin', label: 'Sign in'},
                {id: 'signup', label: 'Create account'},
                {id: 'magic', label: 'Magic link'},
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mode === tab.id}
                onClick={() => {
                  setMode(tab.id);
                  setErrorMessage(null);
                  setInfoMessage(null);
                }}
                className={`min-h-[40px] rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === tab.id
                    ? 'bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] shadow-xs'
                    : 'text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-xs font-semibold text-[var(--astryx-text-secondary)]"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--astryx-text-muted)]"
                />
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-[48px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-canvas)] py-2.5 pr-4 pl-10 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:outline-none"
                />
              </div>
            </div>

            {mode !== 'magic' && (
              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-xs font-semibold text-[var(--astryx-text-secondary)]"
                >
                  Password
                </label>
                <div className="relative">
                  <KeyRound
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--astryx-text-muted)]"
                  />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="min-h-[48px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-canvas)] py-2.5 pr-4 pl-10 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-2xl border border-[var(--astryx-danger)]/30 bg-[var(--astryx-danger-soft)]/70 px-3.5 py-2.5 text-xs font-medium text-[var(--astryx-danger)]"
              >
                {errorMessage}
              </div>
            )}

            {infoMessage && (
              <div
                role="status"
                className="rounded-2xl border border-[var(--astryx-status-done)]/30 bg-[var(--astryx-status-done-soft)]/70 px-3.5 py-2.5 text-xs font-medium text-[var(--astryx-status-done)]"
              >
                {infoMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--astryx-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] disabled:opacity-60"
            >
              {mode === 'magic' && <Sparkles size={16} />}
              <span>
                {submitting
                  ? 'Please wait…'
                  : mode === 'signin'
                    ? 'Sign in & sync'
                    : mode === 'signup'
                      ? 'Create account'
                      : 'Send magic link'}
              </span>
            </button>
          </form>

          <p className="text-center text-xs leading-relaxed text-[var(--astryx-text-muted)]">
            Any personal links saved in this browser before signing in will automatically merge into
            your cloud library.
          </p>
        </div>
      )}
    </BottomSheet>
  );
}
