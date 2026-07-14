'use client';

import { useState, useMemo } from 'react';
import { Copy, Check, Lock, Search } from 'lucide-react';
import { Pill } from '@/components/Pill';
import { TierBadge } from '@/components/Badge';
import { TierGate } from '@/components/TierGate';
import { EmailCapture } from '@/components/EmailCapture';
import { prompts } from '@/data/prompts';

const allCategories = ['All', ...Array.from(new Set(prompts.map((p) => p.category)))];
const allModels = ['All', ...Array.from(new Set(prompts.flatMap((p) => p.compatibleModels)))];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-xs font-semibold hover:bg-accent/20 transition-colors"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

export default function PromptsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeModel, setActiveModel] = useState('All');
  const [freeOnly, setFreeOnly] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (activeModel !== 'All' && !p.compatibleModels.includes(activeModel)) return false;
      if (freeOnly && p.accessTier !== 'free') return false;
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [activeCategory, activeModel, freeOnly, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-10">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Ready-to-Use Prompts</span>
        <h1 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide mt-3 leading-none">
          Prompt Library
        </h1>
        <p className="text-muted text-lg mt-4 max-w-2xl">
          Copy-paste prompts that work. Built specifically for real estate agents. Tested with ChatGPT, Claude, and more.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 mb-10">
        {/* Search */}
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search prompts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-full bg-surface border border-white/10 text-white placeholder:text-muted focus:outline-none focus:border-accent text-sm"
          />
        </div>

        {/* Category filter */}
        <div>
          <p className="text-muted text-xs mb-2 font-semibold uppercase tracking-wider">Category</p>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <Pill key={cat} label={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)} />
            ))}
          </div>
        </div>

        {/* Model filter */}
        <div>
          <p className="text-muted text-xs mb-2 font-semibold uppercase tracking-wider">Compatible Model</p>
          <div className="flex flex-wrap gap-2">
            {allModels.map((m) => (
              <Pill key={m} label={m} active={activeModel === m} onClick={() => setActiveModel(m)} />
            ))}
          </div>
        </div>

        {/* Free-only toggle */}
        <label className="flex items-center gap-3 cursor-pointer w-fit">
          <div
            onClick={() => setFreeOnly((v) => !v)}
            className={`w-10 h-5 rounded-full transition-colors relative ${freeOnly ? 'bg-accent' : 'bg-surface border border-white/20'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${freeOnly ? 'left-5' : 'left-0.5'}`} />
          </div>
          <span className="text-sm text-muted">Free prompts only</span>
        </label>
      </div>

      {/* Results count */}
      <p className="text-muted text-sm mb-6">{filtered.length} prompt{filtered.length !== 1 ? 's' : ''} found</p>

      {/* Prompt cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prompt) => {
          const isGated = prompt.accessTier !== 'free';
          const card = (
            <div className="rounded-2xl bg-surface border border-white/10 p-5 flex flex-col gap-3 h-full">
              <div className="flex items-start justify-between gap-2">
                <span className="text-accent text-xs font-semibold">{prompt.category}</span>
                <TierBadge tier={prompt.accessTier} />
              </div>
              <h3 className="text-white font-semibold text-sm leading-snug">{prompt.title}</h3>
              <p className="text-muted text-xs leading-relaxed flex-1">{prompt.description}</p>
              <div className="rounded-xl bg-bg/80 border border-white/5 p-3 text-muted text-xs font-mono leading-relaxed line-clamp-4">
                {prompt.promptText}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {prompt.compatibleModels.map((m) => (
                    <span key={m} className="px-2 py-0.5 rounded-full bg-white/5 text-muted text-xs">{m}</span>
                  ))}
                </div>
                <CopyButton text={prompt.promptText} />
              </div>
            </div>
          );

          return (
            <div key={prompt.title}>
              {isGated ? <TierGate requiredTier={prompt.accessTier}>{card}</TierGate> : card}
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-20 rounded-2xl border border-highlight/20 bg-highlight/5 p-10 text-center flex flex-col items-center gap-6">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Inner Circle</span>
        <h2 className="font-display text-4xl text-white uppercase tracking-wide">
          Unlock the Full Library
        </h2>
        <p className="text-muted text-base max-w-lg">
          Inner Circle members get every prompt, plus monthly additions, negotiation playbooks, and 1-on-1 access to me.
        </p>
        <EmailCapture placeholder="Your email address" buttonLabel="Get Full Access" />
      </div>
    </div>
  );
}
