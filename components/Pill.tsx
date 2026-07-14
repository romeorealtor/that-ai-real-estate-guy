'use client';

interface PillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Pill({ label, active = false, onClick, className = '' }: PillProps) {
  const base =
    'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer select-none';
  const activeStyle = 'bg-accent text-white shadow-[0_0_12px_rgba(59,130,246,0.5)]';
  const inactiveStyle = 'bg-surface text-muted border border-white/10 hover:border-accent/50 hover:text-white';

  return (
    <button
      onClick={onClick}
      className={`${base} ${active ? activeStyle : inactiveStyle} ${className}`}
    >
      {label}
    </button>
  );
}
