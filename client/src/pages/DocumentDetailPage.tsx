import { useParams } from 'react-router-dom';
import { Download, Share2, Star, Pencil, Trash2 } from 'lucide-react';
import { documents } from '@/data/mock';
import { formatDate } from '@/lib/utils';

export default function DocumentDetailPage() {
  const { id } = useParams();
  const document = documents.find((item) => item.id === id) ?? documents[0];

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <div className="rounded-[2rem] border border-borderdark bg-slatecard p-6">
        <div className="aspect-[4/5] rounded-[2rem] border border-borderdark bg-gradient-to-br from-white/5 to-white/10 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Preview</p>
          <div className="mt-6 rounded-3xl border border-white/10 bg-navy/80 p-8">
            <h1 className="font-display text-4xl text-white">{document.title}</h1>
            <p className="mt-4 text-textSecondary">{document.category}</p>
            <p className="mt-10 font-mono text-lg text-saffron">{document.docNumber}</p>
            <div className="mt-8 grid gap-3 text-sm text-textSecondary">
              <p>Member: {document.familyMember}</p>
              <p>Expiry: {formatDate(document.expiryDate)}</p>
              <p>Tags: {document.tags.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
      <aside className="space-y-6 rounded-[2rem] border border-borderdark bg-slatecard p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Details</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">{document.title}</h2>
          <p className="mt-2 text-textSecondary">Inline edit, document history, and secure actions belong here.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: 'Download PDF', icon: Download },
            { label: 'Share', icon: Share2 },
            { label: 'Star', icon: Star },
            { label: 'Edit', icon: Pencil },
            { label: 'Delete', icon: Trash2 }
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button key={action.label} className="flex items-center justify-center gap-2 rounded-2xl border border-borderdark bg-white/5 px-4 py-3 text-sm text-white transition hover:bg-white/10">
                <Icon size={16} /> {action.label}
              </button>
            );
          })}
        </div>
        <div className="rounded-3xl border border-borderdark bg-navy p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-textSecondary">Activity</p>
          <div className="mt-4 space-y-3 text-sm text-textSecondary">
            <p>Aman viewed this file 2 days ago.</p>
            <p>Priya downloaded a PDF copy last week.</p>
            <p>Share link created for 24 hours.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}