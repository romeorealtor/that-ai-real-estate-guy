import { Tier } from '@/types';

interface TierBadgeProps {
  tier: Tier;
  className?: string;
}

const tierConfig: Record<Tier, { label: string; style: string }> = {
  free: { label: 'Free', style: 'bg-green-900/60 text-green-300 border border-green-700/50' },
  subscriber: { label: 'Subscriber', style: 'bg-accent/20 text-accent border border-accent/40' },
  'inner-circle': { label: 'Inner Circle', style: 'bg-highlight/10 text-highlight border border-highlight/40' },
};

export function TierBadge({ tier, className = '' }: TierBadgeProps) {
  const { label, style } = tierConfig[tier];
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${style} ${className}`}>
      {label}
    </span>
  );
}

interface BadgeProps {
  label: string;
  variant?: 'default' | 'accent' | 'highlight' | 'warning';
  className?: string;
}

export function Badge({ label, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-surface text-muted border border-white/10',
    accent: 'bg-accent/20 text-accent border border-accent/40',
    highlight: 'bg-highlight/10 text-highlight border border-highlight/40',
    warning: 'bg-yellow-900/40 text-yellow-300 border border-yellow-700/40',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {label}
    </span>
  );
}
