'use client';

import { useState } from 'react';
import { Star, Brain, Sparkles, Palette, Zap, BarChart, MessageSquare, Image, FileText, Video, Mic } from 'lucide-react';
import { Pill } from '@/components/Pill';
import { Badge } from '@/components/Badge';
import { EmailCapture } from '@/components/EmailCapture';
import { tools } from '@/data/tools';

const iconMap: Record<string, React.ElementType> = {
  Brain, Sparkles, Palette, Zap, BarChart, MessageSquare, Image, FileText, Video, Mic,
};

const allCategories = ['All', ...Array.from(new Set(tools.map((t) => t.category)))];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted'}
        />
      ))}
      <span className="text-muted text-xs ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? tools
      : tools.filter((t) => t.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-10">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Curated Directory</span>
        <h1 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide mt-3 leading-none">
          AI Tools for Agents
        </h1>
        <p className="text-muted text-lg mt-4 max-w-2xl">
          Every tool I&apos;ve tested and recommended — with honest reviews and pricing info.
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

      {/* Tool cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tool) => {
          const Icon = iconMap[tool.icon] ?? Brain;
          return (
            <div
              key={tool.name}
              className="rounded-2xl bg-surface border border-white/10 p-6 flex flex-col gap-4 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Icon size={20} className="text-accent" />
                </div>
                {tool.editorialBadge && (
                  <Badge
                    label={tool.editorialBadge}
                    variant={tool.editorialBadge === 'Top Pick' ? 'highlight' : 'accent'}
                  />
                )}
              </div>
              <div>
                <h3 className="text-white font-semibold text-base">{tool.name}</h3>
                <span className="text-accent text-xs font-semibold">{tool.category}</span>
              </div>
              <p className="text-muted text-sm leading-relaxed flex-1">{tool.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-muted text-xs">{tool.pricingText}</span>
                <StarRating rating={tool.rating} />
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-20 rounded-2xl bg-surface border border-accent/20 p-10 text-center flex flex-col items-center gap-6">
        <h2 className="font-display text-4xl text-white uppercase tracking-wide">
          Get New Tool Reviews First
        </h2>
        <p className="text-muted text-base max-w-lg">
          I review new AI tools every week. Subscribe to get my take before they go mainstream.
        </p>
        <EmailCapture placeholder="Your email address" buttonLabel="Subscribe Free" />
      </div>
    </div>
  );
}
