'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Play, FileText, Sparkles, ArrowRight, Flame } from 'lucide-react';
import { Logo } from './Logo';
import { TierBadge } from './Badge';
import { useMembership } from '@/hooks/useMembership';
import { videos } from '@/data/videos';
import { blogPosts } from '@/data/blogPosts';
import { prompts } from '@/data/prompts';

const navLinks = [
  { label: 'Blog', href: '/blog' },
  { label: 'AI Tools', href: '/tools' },
  { label: 'Prompts', href: '/prompts' },
  { label: 'Video Library', href: '/videos' },
];

// Latest content for the "What's New" flyout — pull the most recent of each type
const latestVideo  = videos[0];
const latestPost   = blogPosts[0];
const latestPrompt = prompts.find((p) => p.accessTier === 'free') ?? prompts[0];

function WhatsNewDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        className="flex items-center gap-1.5 text-sm font-medium text-white transition-colors group"
      >
        {/* Live pulse dot */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-highlight opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-highlight" />
        </span>
        What&apos;s New
        <svg
          className={`w-3 h-3 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 12 12" fill="none"
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[480px] rounded-2xl bg-surface border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden z-50"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <Flame size={13} className="text-highlight" />
              <span className="text-xs font-semibold text-highlight tracking-widest uppercase">Latest Drops</span>
            </div>
            <Link
              href="/blog"
              className="text-xs text-muted hover:text-white transition-colors flex items-center gap-1"
              onClick={() => setOpen(false)}
            >
              See all <ArrowRight size={10} />
            </Link>
          </div>

          <div className="flex flex-col divide-y divide-white/5">
            {/* Latest Video */}
            <Link
              href={`/videos/${latestVideo.slug}`}
              onClick={() => setOpen(false)}
              className="flex items-start gap-4 px-4 py-3.5 hover:bg-white/[0.04] transition-colors group"
            >
              <div className={`flex-shrink-0 w-16 h-12 rounded-lg bg-gradient-to-br ${latestVideo.thumbnailGradient} flex items-center justify-center`}>
                <Play size={14} className="text-white ml-0.5" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[10px] font-semibold text-accent tracking-wider uppercase">New Video</span>
                <span className="text-white text-sm font-semibold leading-snug line-clamp-1 group-hover:text-accent transition-colors">
                  {latestVideo.title}
                </span>
                <span className="text-muted text-xs">{latestVideo.duration} · {new Date(latestVideo.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            </Link>

            {/* Latest Blog Post */}
            <Link
              href={`/blog/${latestPost.slug}`}
              onClick={() => setOpen(false)}
              className="flex items-start gap-4 px-4 py-3.5 hover:bg-white/[0.04] transition-colors group"
            >
              <div className="flex-shrink-0 w-16 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <FileText size={16} className="text-accent" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[10px] font-semibold text-accent tracking-wider uppercase">Latest Post</span>
                <span className="text-white text-sm font-semibold leading-snug line-clamp-1 group-hover:text-accent transition-colors">
                  {latestPost.title}
                </span>
                <span className="text-muted text-xs">{latestPost.readTime} · {new Date(latestPost.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            </Link>

            {/* Latest Prompt */}
            <Link
              href="/prompts"
              onClick={() => setOpen(false)}
              className="flex items-start gap-4 px-4 py-3.5 hover:bg-white/[0.04] transition-colors group"
            >
              <div className="flex-shrink-0 w-16 h-12 rounded-lg bg-highlight/10 border border-highlight/20 flex items-center justify-center">
                <Sparkles size={16} className="text-highlight" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[10px] font-semibold text-highlight tracking-wider uppercase">New Prompt</span>
                <span className="text-white text-sm font-semibold leading-snug line-clamp-1 group-hover:text-highlight transition-colors">
                  {latestPrompt.title}
                </span>
                <span className="text-muted text-xs">{latestPrompt.category} · Free</span>
              </div>
            </Link>
          </div>

          {/* Footer CTA */}
          <div className="px-4 py-3 bg-white/[0.02] border-t border-white/5">
            <Link
              href="/subscribe"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2 rounded-full bg-accent text-white text-xs font-semibold hover:bg-accent/80 transition-colors"
            >
              Get new drops in your inbox every week
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isLoggedIn, tier, email, logout, hydrated } = useMembership();

  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo variant="full-color" height={90} />
          </Link>

          {/* Center nav */}
          <div className="hidden md:flex items-center gap-6">
            <WhatsNewDropdown />
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: account area */}
          <div className="hidden md:flex items-center gap-3">
            {hydrated && isLoggedIn ? (
              <>
                <TierBadge tier={tier} />
                <span className="text-xs text-muted truncate max-w-[120px]">{email}</span>
                <button onClick={logout} className="text-sm text-muted hover:text-white transition-colors">
                  Log out
                </button>
              </>
            ) : (
              <Link
                href="/subscribe"
                className="px-4 py-2 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/80 transition-all glow-accent"
              >
                Get the Brief
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-muted hover:text-white transition-colors"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-white/5 px-4 py-4 flex flex-col gap-4">
          {/* Mobile: What's New section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 pb-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-highlight opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-highlight" />
              </span>
              <span className="text-xs font-semibold text-highlight tracking-widest uppercase">What&apos;s New</span>
            </div>
            <Link href={`/videos/${latestVideo.slug}`} onClick={() => setMobileOpen(false)} className="text-sm text-muted hover:text-white pl-4 leading-snug line-clamp-1">
              ▶ {latestVideo.title}
            </Link>
            <Link href={`/blog/${latestPost.slug}`} onClick={() => setMobileOpen(false)} className="text-sm text-muted hover:text-white pl-4 leading-snug line-clamp-1">
              ✦ {latestPost.title}
            </Link>
          </div>
          <div className="border-t border-white/10 pt-3 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-white transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10">
            {hydrated && isLoggedIn ? (
              <div className="flex items-center gap-3">
                <TierBadge tier={tier} />
                <button onClick={logout} className="text-sm text-muted hover:text-white">Log out</button>
              </div>
            ) : (
              <Link
                href="/subscribe"
                className="block w-full text-center px-4 py-2 rounded-full bg-accent text-white text-sm font-semibold"
                onClick={() => setMobileOpen(false)}
              >
                Get the Brief
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
