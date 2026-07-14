'use client';

import { Check, Mail } from 'lucide-react';
import { EmailCapture } from '@/components/EmailCapture';

const benefits = [
  'Weekly AI tool breakdowns written for real estate agents',
  'Exclusive prompt library (100+ copy-paste prompts)',
  'Full video library with step-by-step walkthroughs',
  'Market update frameworks and CMA automation templates',
  'Early access to new tools before I publish them publicly',
  'Members-only newsletter with deals, reviews & strategies',
];

export default function SubscribePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center gap-12">
      {/* Header */}
      <div className="text-center flex flex-col gap-4">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
          Join the Community
        </span>
        <h1 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide leading-none">
          Get the <span className="text-highlight">AI Brief</span>
        </h1>
        <p className="text-muted text-lg leading-relaxed">
          Free access to the tools, prompts, and strategies that help real estate agents work smarter.
          No fluff. No spam. Just what works.
        </p>
      </div>

      {/* Benefits */}
      <div className="w-full rounded-2xl bg-surface border border-white/10 p-8 flex flex-col gap-4">
        <h2 className="font-display text-2xl text-white uppercase tracking-wide">What&apos;s Included (Free)</h2>
        <ul className="flex flex-col gap-3 mt-2">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <Check size={16} className="text-highlight mt-0.5 flex-shrink-0" />
              <span className="text-muted text-sm leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Email form */}
      <div className="w-full flex flex-col items-center gap-4">
        <EmailCapture placeholder="Your email address" buttonLabel="Subscribe Free" />
        <p className="text-muted text-xs">No credit card required. Unsubscribe anytime.</p>
      </div>

      {/* Inner Circle CTA */}
      <div className="w-full rounded-2xl border border-highlight/20 bg-highlight/5 p-6 flex flex-col gap-3">
        <span className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">Premium Access</span>
        <h3 className="font-display text-2xl text-white uppercase tracking-wide">Inner Circle</h3>
        <p className="text-muted text-sm leading-relaxed">
          Want full access — including advanced negotiation playbooks, 1-on-1 strategy calls, and
          exclusive Inner Circle masterclasses? Reach out directly.
        </p>
        <a
          href="mailto:romeo@romeosantosre.com?subject=Inner Circle Inquiry"
          className="flex items-center gap-2 text-highlight font-semibold text-sm hover:underline"
        >
          <Mail size={16} />
          romeo@romeosantosre.com
        </a>
      </div>
    </div>
  );
}
