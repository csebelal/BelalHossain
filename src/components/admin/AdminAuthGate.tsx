import { useQuery } from '@tanstack/react-query';
import { KeyRound, Lock, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const { adminUser, setAdminSession } = usePortfolio();
  const [mode, setMode] = useState<'login' | 'forgot' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    data: authStatus,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['admin-auth-status'],
    queryFn: portfolioApi.getAuthStatus,
    enabled: !adminUser,
  });

  if (adminUser) {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-[#FAF8F4]">
        <p className="text-sm text-[#5C5A55]">Checking workspace authentication...</p>
      </div>
    );
  }

  const targetEmail = email || authStatus?.defaultEmail || 'csebelal9@gmail.com';
  const isReadOnlyVercel = Boolean(authStatus?.readOnlyMode);
  const needsClaim = authStatus && !authStatus.initialized && !authStatus.envConfigured;

  if (isReadOnlyVercel) {
    return (
      <section className="min-h-screen pt-28 pb-20 bg-[#FAF8F4] flex items-center justify-center px-5">
        <div className="w-full max-w-lg rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7 sm:p-9 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Read-Only Deployment Mode</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141413]">
            Admin CMS runs on the Express host
          </h1>
          <p className="text-sm text-[#5C5A55] leading-relaxed">
            Your live Vercel deployment serves bundled portfolio data from your GitHub repository so all public pages stay fast and reliable without ephemeral disk resets.
          </p>
          <p className="text-sm text-[#5C5A55] leading-relaxed">
            To edit content through the Admin CMS, launch the Express server locally or on a Node host, or push updates directly via GitHub.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <AnimatedButton to="/" variant="primary">
              Return to Portfolio
            </AnimatedButton>
            <AnimatedButton to="/contact" variant="outline" showArrow={false}>
              Contact Page
            </AnimatedButton>
          </div>
        </div>
      </section>
    );
  }

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await portfolioApi.claimAdmin({ email: targetEmail, password });
      setAdminSession(res.token, res.user);
      toast.success('Admin workspace initialized');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to initialize admin');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await portfolioApi.loginAdmin({ email: targetEmail, password });
      setAdminSession(res.token, res.user);
      toast.success('Signed in to CMS');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await portfolioApi.forgotPassword(targetEmail);
      toast.success(res.message);
      setMode('reset');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to request reset');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await portfolioApi.resetPassword({ token: resetToken, newPassword });
      toast.success(res.message);
      setPassword('');
      setResetToken('');
      setNewPassword('');
      setMode('login');
      void refetch();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen pt-28 pb-20 bg-[#FAF8F4] flex items-center justify-center px-5">
      <div className="w-full max-w-md rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7 sm:p-9 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
            {needsClaim ? (
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Lock className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{needsClaim ? 'First-Run Admin Setup' : 'Executive Portfolio CMS'}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141413]">
            {needsClaim
              ? 'Claim Admin Access'
              : mode === 'forgot'
                ? 'Request Password Reset'
                : mode === 'reset'
                  ? 'Apply Reset Token'
                  : 'Admin Sign In'}
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5A55] leading-relaxed">
            {needsClaim
              ? 'Set your initial administrator password to lock and activate the portfolio CMS.'
              : mode === 'forgot'
                ? 'Enter your administrator email to generate a 15-minute server reset token.'
                : mode === 'reset'
                  ? 'Paste the reset token from the server logs and choose a new password.'
                  : 'Sign in to manage projects, services, skills, blog posts, settings, and inquiries.'}
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800">
            {error}
          </div>
        )}

        {needsClaim ? (
          <form onSubmit={handleClaim} className="space-y-4">
            <div>
              <label htmlFor="claim-email" className="block text-xs font-medium text-[#141413] mb-1.5">
                Admin Email
              </label>
              <input
                id="claim-email"
                type="email"
                required
                value={targetEmail}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label htmlFor="claim-pass" className="block text-xs font-medium text-[#141413] mb-1.5">
                Create Password (min 8 characters)
              </label>
              <input
                id="claim-pass"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a strong password"
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <AnimatedButton type="submit" variant="primary" loading={submitting} className="w-full">
              Claim & Enter CMS
            </AnimatedButton>
          </form>
        ) : mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-[#141413] mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={targetEmail}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label htmlFor="login-pass" className="block text-xs font-medium text-[#141413] mb-1.5">
                Password
              </label>
              <input
                id="login-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <AnimatedButton type="submit" variant="primary" loading={submitting} className="w-full">
              Sign In
            </AnimatedButton>

            {!authStatus?.envConfigured && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setMode('forgot');
                  }}
                  className="text-xs text-[#5C5A55] hover:text-[var(--accent)] underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            )}
          </form>
        ) : mode === 'forgot' ? (
          <form onSubmit={handleForgot} className="space-y-4">
            <div>
              <label htmlFor="forgot-email" className="block text-xs font-medium text-[#141413] mb-1.5">
                Administrator Email
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={targetEmail}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <AnimatedButton type="submit" variant="primary" loading={submitting} className="w-full">
              Generate Reset Token
            </AnimatedButton>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-[#5C5A55] hover:text-[#141413] cursor-pointer"
              >
                ← Back to Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('reset')}
                className="text-[var(--accent)] hover:underline cursor-pointer"
              >
                Have a token?
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label htmlFor="reset-token" className="block text-xs font-medium text-[#141413] mb-1.5">
                Reset Token
              </label>
              <input
                id="reset-token"
                type="text"
                required
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm font-tabular text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label htmlFor="reset-new-pass" className="block text-xs font-medium text-[#141413] mb-1.5">
                New Password (min 8 characters)
              </label>
              <input
                id="reset-new-pass"
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <AnimatedButton type="submit" variant="primary" loading={submitting} className="w-full">
              <KeyRound className="w-4 h-4" aria-hidden="true" />
              <span>Update Password</span>
            </AnimatedButton>

            <button
              type="button"
              onClick={() => setMode('login')}
              className="w-full text-center text-xs text-[#5C5A55] hover:text-[#141413] cursor-pointer"
            >
              ← Back to Sign In
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-[#E3DFD7] text-center">
          <Link to="/" className="text-xs text-[#5C5A55] hover:text-[#141413]">
            Return to Public Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
