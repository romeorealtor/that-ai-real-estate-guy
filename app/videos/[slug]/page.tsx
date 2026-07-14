import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Play, Calendar, Clock, User } from 'lucide-react';
import { videos } from '@/data/videos';
import { TierBadge } from '@/components/Badge';

export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

export default async function VideoDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = videos.find((v) => v.slug === slug);
  if (!video) notFound();

  const related = videos.filter((v) => v.slug !== slug && v.categoryTags.some((t) => video.categoryTags.includes(t))).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* YouTube embed */}
          {/* TODO: replace with real content — these are placeholder YouTube IDs */}
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-surface">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3">
            <TierBadge tier={video.tier} />
            <span className="flex items-center gap-1 text-muted text-xs">
              <Calendar size={12} />
              {new Date(video.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1 text-muted text-xs">
              <Clock size={12} />
              {video.duration}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide leading-tight">
            {video.title}
          </h1>
          <p className="text-muted text-base leading-relaxed">{video.description}</p>

          {/* Topic tags */}
          <div className="flex flex-wrap gap-2">
            {video.categoryTags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                {tag}
              </span>
            ))}
          </div>

          {/* Creator bio */}
          <div className="rounded-2xl bg-surface border border-white/10 p-6 flex items-start gap-4 mt-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-highlight flex items-center justify-center flex-shrink-0">
              <User size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Romeo Santos III</h3>
              <p className="text-highlight text-xs mb-2">@thatairealestateguy</p>
              <p className="text-muted text-xs leading-relaxed">
                Real estate agent and AI educator. I test AI tools so you don&apos;t have to — and teach
                agents exactly how to use them to close more deals with less effort.
              </p>
            </div>
          </div>
        </div>

        {/* Up Next sidebar */}
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-2xl text-white uppercase tracking-wide">Up Next</h2>
          {related.length === 0 && (
            <p className="text-muted text-sm">No related videos found.</p>
          )}
          {related.map((v) => (
            <Link
              key={v.slug}
              href={`/videos/${v.slug}`}
              className="group flex gap-3 rounded-xl bg-surface border border-white/10 p-3 hover:border-accent/30 transition-colors"
            >
              <div className={`w-20 h-14 flex-shrink-0 rounded-lg bg-gradient-to-br ${v.thumbnailGradient} flex items-center justify-center`}>
                <Play size={14} className="text-white" />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <h4 className="text-white text-xs font-semibold line-clamp-2 group-hover:text-accent transition-colors leading-snug">{v.title}</h4>
                <p className="text-muted text-xs">
                  {new Date(v.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
