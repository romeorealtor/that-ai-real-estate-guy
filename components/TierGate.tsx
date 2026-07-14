'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';
import { Tier } from '@/types';
import { useMembership } from '@/hooks/useMembership';

interface TierGateProps {
  requiredTier: Tier;
  children: React.ReactNode;
}

const upgradeMessage: Record<Tier, { title: string; cta: string }> = {
  free: { title: 'Free content', cta: '' },
  subscriber: { title: 'Subscriber content', cta: 'Subscribe to unlock' },
  'inner-circle': { title: 'Inner Circle exclusive', cta: 'Join the Inner Circle' },
};

export function TierGate({ requiredTier, children }: TierGateProps) {
  const { canAccess, hydrated } = useMembership();

  if (!hydrated) return null;

  if (canAccess(requiredTier)) return <>{children}</>;

  const { title, cta } = upgradeMessage[requiredTier];

  return (
    <div className="relative rounded-2xl overflow-hidden">
      <div className="blur-sm pointer-events-none select-none opacity-40">{children}</div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg/70 backdrop-blur-sm rounded-2xl gap-3">
        <Lock className="text-highlight w-8 h-8" />
        <p className="text-white font-semibold text-sm">{title}</p>
        <Link
          href="/subscribe"
          className="px-5 py-2 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/80 transition-colors"
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
