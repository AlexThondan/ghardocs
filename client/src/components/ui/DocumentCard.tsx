import { motion } from 'framer-motion';
import { EllipsisVertical, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import type { DocumentItem } from '@/data/mock';

type Props = {
  document: DocumentItem;
  compact?: boolean;
};

const statusConfig = {
  safe: { label: 'Safe', icon: ShieldCheck, tone: 'text-green-400 border-green-400/20 bg-green-400/10' },
  soon: { label: 'Renew Soon', icon: Sparkles, tone: 'text-amber-400 border-amber-400/20 bg-amber-400/10' },
  expired: { label: 'Expired', icon: ShieldAlert, tone: 'text-red-400 border-red-400/20 bg-red-400/10' }
} as const;

export default function DocumentCard({ document, compact }: Props) {
  const status = statusConfig[document.status];
  const StatusIcon = status.icon;

  return (
    <motion.article
      whileHover={{ y: -6, rotateX: 4 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className={cn(
        'group overflow-hidden rounded-3xl border border-borderdark bg-slatecard/80 shadow-2xl shadow-black/20',
        compact ? 'p-4' : 'p-5'
      )}
    >
      <div className="paper-texture relative rounded-2xl border border-white/5 bg-white/5 p-4">
        <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-gradient-to-b from-saffron via-orangeDeep to-greenIndia" />
        <div className="flex items-start justify-between gap-4 pl-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-textSecondary">{document.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{document.title}</h3>
            <p className="mt-1 text-sm text-textSecondary">{document.familyMember}</p>
          </div>
          <button className="rounded-full border border-white/10 p-2 text-textSecondary transition hover:bg-white/5 hover:text-white">
            <EllipsisVertical size={16} />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 pl-3">
          <div>
            <p className="text-xs text-textSecondary">Document ID</p>
            <p className="font-mono text-sm text-white">{document.docNumber}</p>
          </div>
          <div className={cn('flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold', status.tone)}>
            <StatusIcon size={14} />
            {status.label}
          </div>
        </div>
        {!compact && (
          <div className="mt-5 flex items-center justify-between pl-3">
            <div>
              <p className="text-xs text-textSecondary">Expiry</p>
              <p className="text-sm font-medium text-white">{formatDate(document.expiryDate)}</p>
            </div>
            <div className="rounded-full border border-borderdark bg-navy px-3 py-1 text-xs text-textSecondary">
              {document.tags.join(' · ')}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}