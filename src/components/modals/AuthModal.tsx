import React, {useEffect, useState} from 'react';
import {ArrowLeft, CheckCircle2, Cloud, KeyRound, Mail, Sparkles} from 'lucide-react';
import {useAuth} from '../../context/AuthContext';
import {useLibrary} from '../../context/LibraryContext';
import {BottomSheet} from '../ui/BottomSheet';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({open, onClose}: AuthModalProps) {
  const {isConfigured, signInWithMagicLink, verifyEmailOtp} = useAuth();
  const {showToast} = useLibrary();

  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMessage(null);
  }, [open]);

  const handleSendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage('Please enter your email address.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await signInWithMagicLink(cleanEmail);
      if (!result.ok) {
        setErrorMessage(result.message || 'Could not send sign-in link. Please try again.');
        return;
      }
      setSentToEmail(cleanEmail);
      setOtpCode('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sentToEmail || !otpCode.trim()) return;

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await verifyEmailOtp(sentToEmail, otpCode);
      if (!result.ok) {
        setErrorMessage(result.message || 'Invalid or expired code.');
        return;
      }
      showToast('Signed in & syncing', 'success');
      setSentToEmail(null);
      setOtpCode('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!sentToEmail || submitting) return;
    setSubmitting(true);
    setErrorMessage(null);
    try {
      const result = await signInWithMagicLink(sentToEmail);
      if (!result.ok) {
        setErrorMessage(result.message || 'Could not resend email.');
        return;
      }
      showToast('Verification email resent', 'success');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={sentToEmail ? 'Check your inbox' : 'Sign in with email'}
      subtitle={
        sentToEmail
          ? `We sent a verification link to ${sentToEmail}.`
          : 'No passwords needed — enter your email to sync across devices.'
      }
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
                  Add <code className="rounded bg-[var(--astryx-bg-surface)] px-1.5 py-0.5 text-xs">VITE_SUPABASE_URL</code> and{' '}
                  <code className="rounded bg-[var(--astryx-bg-surface)] px-1.5 py-0.5 text-xs">VITE_SUPABASE_ANON_KEY</code> to
                  your environment settings to enable email login.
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
      ) : sentToEmail ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[var(--astryx-status-done)]/30 bg-[var(--astryx-status-done-soft)]/50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[var(--astryx-status-done)]" />
              <div className="space-y-1 text-xs leading-relaxed text-[var(--astryx-text-secondary)]">
                <p className="text-sm font-semibold text-[var(--astryx-text-primary)]">
                  Tap the link in your email to continue
                </p>
                <p>
                  Opening the link signs you in automatically—no password required. Your local
                  items will merge into your cloud library right away.
                </p>
              </div>
            </div>
          </div>

          {/* Optional 6-digit code entry in case email opens in another browser/template uses OTP */}
          <form onSubmit={handleVerifyCode} className="space-y-3">
            <label
              htmlFor="auth-otp"
              className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
            >
              Or enter the verification code (if shown in email)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <KeyRound
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--astryx-text-muted)]"
                />
                <input
                  id="auth-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="6-digit code"
                  className="min-h-[48px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-canvas)] py-2.5 pr-4 pl-10 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting || otpCode.trim().length < 6}
                className="min-h-[48px] shrink-0 rounded-2xl bg-[var(--astryx-accent)] px-4 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] disabled:opacity-50"
              >
                Verify
              </button>
            </div>
          </form>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-2xl border border-[var(--astryx-danger)]/30 bg-[var(--astryx-danger-soft)]/70 px-3.5 py-2.5 text-xs font-medium text-[var(--astryx-danger)]"
            >
              {errorMessage}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setSentToEmail(null);
                setErrorMessage(null);
              }}
              className="flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
            >
              <ArrowLeft size={14} />
              <span>Change email</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleResend()}
              className="min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold text-[var(--astryx-accent)] transition-colors hover:bg-[var(--astryx-accent-soft)]/70 disabled:opacity-50"
            >
              Resend email
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSendLink} className="space-y-4">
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
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-[48px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-canvas)] py-2.5 pr-4 pl-10 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:outline-none"
              />
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-2xl border border-[var(--astryx-danger)]/30 bg-[var(--astryx-danger-soft)]/70 px-3.5 py-2.5 text-xs font-medium text-[var(--astryx-danger)]"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--astryx-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] disabled:opacity-60"
          >
            <Sparkles size={16} />
            <span>{submitting ? 'Sending link…' : 'Send sign-in link'}</span>
          </button>

          <p className="text-center text-xs leading-relaxed text-[var(--astryx-text-muted)]">
            Works for both first-time setup and new devices. Anything saved in this browser merges
            automatically once you verify.
          </p>
        </form>
      )}
    </BottomSheet>
  );
}
