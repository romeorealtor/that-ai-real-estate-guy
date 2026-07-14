'use client';

import { useState, FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useMembership } from '@/hooks/useMembership';

interface EmailCaptureProps {
  placeholder?: string;
  buttonLabel?: string;
  onSuccess?: () => void;
}

export function EmailCapture({
  placeholder = 'Enter your email',
  buttonLabel = 'Get Access',
  onSuccess,
}: EmailCaptureProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { login } = useMembership();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO: server-side gating — swap this client-only login for an API call that
    // verifies the email, stores it server-side, and returns a session token.
    login(email, 'free');
    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return (
      <div className="flex items-center gap-2 text-highlight font-semibold">
        <Check size={20} />
        <span>You&apos;re in! Check your inbox.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        className="flex-1 px-4 py-3 rounded-full bg-surface border border-white/10 text-white placeholder:text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm"
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-full bg-accent text-white font-semibold text-sm hover:bg-accent/80 transition-all glow-accent flex items-center gap-2 whitespace-nowrap"
      >
        {buttonLabel}
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
