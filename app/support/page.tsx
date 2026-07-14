import { Mail } from 'lucide-react';

export default function SupportPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center flex flex-col items-center gap-6">
      <h1 className="font-display text-5xl text-white uppercase tracking-wide">Support</h1>
      <p className="text-muted text-lg">Have a question or issue? Reach out directly.</p>
      <a
        href="mailto:romeo@romeosantosre.com"
        className="flex items-center gap-2 text-highlight font-semibold hover:underline"
      >
        <Mail size={18} /> romeo@romeosantosre.com
      </a>
    </div>
  );
}
