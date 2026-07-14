'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { Pill } from '@/components/Pill';
import { TierBadge } from '@/components/Badge';
import { videos } from '@/data/videos';

const allCategories = ['All', ...Array.from(new Set(videos.flatMap((v) => v.categoryTags)))];

export default function VideosPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? videos
      : videos.filter((v) => v.categoryTags.includes(activeCategory));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-10">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Exclusive Video Library</span>
        <h1 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide mt-3 leading-none">
          Video Library
        </h1>
        <p className="text-muted text-lg mt-4 max-w-2xl">
          Step-by-step AI walkthroughs built for real estate agents. New videos every week.
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {allCategories.map((cat) => (
          <Pill
            key={cat}
            label={cat}
            active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          />
        ))}
      </div>

      {/* Video grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((video) => (
          <Link
            key={video.slug}
            href={`/videos/${video.slug}`}
            className="group rounded-2xl bg-surface border border-white/10 overflow-hidden hover:border-accent/30 transition-colors"
          >
            {/* Thumbnail */}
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

            {/* Info */}
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2">{video.title}</h3>
              <p className="text-muted text-xs leading-relaxed line-clamp-2">{video.description}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {video.categoryTags.slice(0, 2).map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-full bg-white/5 text-muted text-xs">{tag}</span>
                ))}
              </div>
              <p className="text-muted text-xs mt-1">
                {new Date(video.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
