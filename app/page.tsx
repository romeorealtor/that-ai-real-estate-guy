'use client';

import Link from 'next/link';
import { Brain, Zap, Users, TrendingUp, Play, ArrowRight, FileText, Video } from 'lucide-react';
import { EmailCapture } from '@/components/EmailCapture';
import { TierBadge } from '@/components/Badge';
import { videos } from '@/data/videos';
import { prompts } from '@/data/prompts';

const perks = [
  { icon: Brain,      label: 'Weekly AI tool breakdowns' },
  { icon: FileText,   label: 'Copy-paste prompt library' },
  { icon: Video,      label: 'Full video walkthroughs' },
  { icon: Zap,        label: 'Automation workflows' },
  { icon: Users,      label: 'Lead generation systems' },
  { icon: TrendingUp, label: 'Growth strategies' },
];

export default function HomePage() {
  const featuredVideos = videos.filter((v) => v.tier === 'free').slice(0, 3);
  const featuredPrompts = prompts.filter((p) => p.accessTier === 'free').slice(0, 3);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Subtle radial glow behind headline */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(18,96,208,0.18) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 flex flex-col items-center text-center gap-6">
          <span className="px-3 py-1 rounded-full border border-highlight/30 bg-highlight/5 text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
            The AI Brief for Real Estate Agents
          </span>

          <h1 className="font-display text-6xl sm:text-8xl leading-none tracking-wide text-white uppercase">
            Smarter Tools.<br />
            <span className="text-highlight">Stronger</span> Results.
          </h1>

          <p className="text-muted text-lg leading-relaxed max-w-2xl">
            I&apos;m Romeo Santos III — I test AI tools so you don&apos;t have to. Every week I
            break down what&apos;s actually working for real estate agents: tools, prompts, and
            automations that close more deals with less effort.
          </p>

          <div className="flex flex-col items-center gap-3 w-full max-w-md">
            <EmailCapture placeholder="Your email address" buttonLabel="Get the Brief Free" />
            <p className="text-muted text-xs">No spam. No credit card. Unsubscribe anytime.</p>
          </div>

          {/* Perk chips */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {perks.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-white/10 text-muted text-xs font-medium"
              >
                <Icon size={12} className="text-accent" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Divider glow line */}
        <div className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </section>

      {/* ── Featured Videos ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Free Content</span>
            <h2 className="font-display text-4xl text-white uppercase tracking-wide mt-2">Latest Videos</h2>
          </div>
          <Link href="/videos" className="text-accent text-sm font-semibold hover:text-highlight transition-colors flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVideos.map((video) => (
            <Link key={video.slug} href={`/videos/${video.slug}`} className="group rounded-2xl bg-surface border border-white/10 overflow-hidden hover:border-accent/30 transition-colors">
              <div className={`relative h-44 bg-gradient-to-br ${video.thumbnailGradient} flex items-center justify-center`}>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={20} className="text-white ml-0.5" />
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-xs font-medium">
                  {video.duration}
                </span>
                <div className="absolute top-2 left-2">
                  <TierBadge tier={video.tier} />
                </div>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2">{video.title}</h3>
                <p className="text-muted text-xs leading-relaxed line-clamp-2">{video.description}</p>
                <p className="text-muted text-xs">{new Date(video.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Prompts ─────────────────────────────────────────── */}
      <section className="bg-surface/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Prompt Library</span>
              <h2 className="font-display text-4xl text-white uppercase tracking-wide mt-2">Free Prompts to Start</h2>
            </div>
            <Link href="/prompts" className="text-accent text-sm font-semibold hover:text-highlight transition-colors flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPrompts.map((prompt) => (
              <div key={prompt.title} className="rounded-2xl bg-surface border border-white/10 p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-accent">{prompt.category}</span>
                  <TierBadge tier={prompt.accessTier} />
                </div>
                <h3 className="text-white font-semibold text-sm leading-snug">{prompt.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{prompt.description}</p>
                <div className="flex flex-wrap gap-1 mt-auto">
                  {prompt.compatibleModels.map((m) => (
                    <span key={m} className="px-2 py-0.5 rounded-full bg-white/5 text-muted text-xs">{m}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(18,96,208,0.15) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide leading-none">
            Ready to Work <span className="text-highlight">Smarter?</span>
          </h2>
          <p className="text-muted text-lg max-w-xl">
            Join agents already using AI to save 10+ hours a week and close more deals.
          </p>
          <EmailCapture placeholder="Your email address" buttonLabel="Get Free Access" />
        </div>
      </section>
    </div>
  );
}
