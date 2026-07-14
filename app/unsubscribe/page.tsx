export default function UnsubscribePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center flex flex-col items-center gap-6">
      <h1 className="font-display text-5xl text-white uppercase tracking-wide">Unsubscribe</h1>
      <p className="text-muted text-lg">
        {/* TODO: wire up to email provider unsubscribe endpoint */}
        To unsubscribe, reply &quot;UNSUBSCRIBE&quot; to any email or contact{' '}
        <a href="mailto:romeo@romeosantosre.com" className="text-accent hover:underline">
          romeo@romeosantosre.com
        </a>
        .
      </p>
    </div>
  );
}
