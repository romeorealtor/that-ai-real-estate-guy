'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, Calendar, Tag } from 'lucide-react';
import { Pill } from '@/components/Pill';
import { blogPosts } from '@/data/blogPosts';

const allCategories = ['All', ...Array.from(new Set(blogPosts.flatMap((p) => p.categoryTags)))];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((p) => p.categoryTags.includes(activeCategory));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-12">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">News & Analysis</span>
        <h1 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide mt-3 leading-none">
          The Blog
        </h1>
        <p className="text-muted text-lg mt-4 max-w-2xl">
          AI strategy, tool reviews, and real estate tactics — written by an agent who actually uses this stuff.
        </p>
      </div>

      {/* Category filter */}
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

      {/* Articles */}
      <div className="flex flex-col gap-8">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="rounded-2xl bg-surface border border-white/10 p-6 hover:border-accent/30 transition-colors flex flex-col gap-4"
          >
            <div className="flex flex-wrap gap-2">
              {post.categoryTags.map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                  {tag}
                </span>
              ))}
            </div>
            <Link href={`/blog/${post.slug}`} className="group">
              <h2 className="font-semibold text-xl text-white group-hover:text-accent transition-colors leading-snug">
                {post.title}
              </h2>
            </Link>
            <p className="text-muted text-sm leading-relaxed">{post.excerpt}</p>
            <div className="flex items-center gap-4 text-muted text-xs">
              <span className="font-medium text-white/70">{post.author}</span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {post.readTime}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
