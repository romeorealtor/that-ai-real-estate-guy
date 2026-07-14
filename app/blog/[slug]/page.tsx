import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blogPosts';
import { Clock, Calendar } from 'lucide-react';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-wrap gap-2 mb-6">
        {post.categoryTags.map((tag) => (
          <span key={tag} className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
            {tag}
          </span>
        ))}
      </div>
      <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide leading-tight mb-6">
        {post.title}
      </h1>
      <div className="flex items-center gap-4 text-muted text-sm mb-10 pb-10 border-b border-white/10">
        <span className="text-white/70 font-medium">{post.author}</span>
        <span className="flex items-center gap-1">
          <Calendar size={14} />
          {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={14} />
          {post.readTime}
        </span>
      </div>
      <p className="text-muted text-lg leading-relaxed">
        {post.excerpt}
      </p>
      <div className="mt-8 rounded-2xl bg-surface border border-white/10 p-6 text-muted text-sm leading-relaxed">
        {/* TODO: replace with real article content from CMS */}
        Full article content coming soon. This is a placeholder for CMS-driven content.
      </div>
    </div>
  );
}
