import { motion } from 'framer-motion';
import { CalendarDays, FileText, ShieldCheck, UploadCloud } from 'lucide-react';
import { documents, reminders } from '@/data/mock';
import DocumentCard from '@/components/ui/DocumentCard';

const stats = [
  { label: 'Documents stored', value: '128', icon: FileText },
  { label: 'Family members', value: '4', icon: ShieldCheck },
  { label: 'Renewals due', value: '2', icon: CalendarDays },
  { label: 'Uploads this month', value: '18', icon: UploadCloud }
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-borderdark bg-slatecard p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Dashboard</p>
          <h1 className="mt-4 font-display text-4xl text-white">Your family vault is ready.</h1>
          <p className="mt-4 max-w-2xl text-textSecondary">Track renewals, understand health scores, and keep every important paper in one place.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div key={stat.label} whileHover={{ y: -4 }} className="glass rounded-3xl p-5">
                  <Icon className="text-saffron" size={20} />
                  <p className="mt-6 text-3xl font-bold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-textSecondary">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="rounded-[2rem] border border-borderdark bg-slatecard p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Expiry timeline</p>
          <div className="mt-6 space-y-4">
            {reminders.map((item) => (
              <div key={item.label} className="rounded-3xl border border-borderdark bg-navy/70 p-5">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{item.label}</p>
                  <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs text-amber-300">{item.due}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-white">Recent documents</h2>
            <p className="mt-2 text-textSecondary">A polished document card that feels like the real paper, but safer.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {documents.map((document) => (
            <DocumentCard key={document.id} document={document} />
          ))}
        </div>
      </section>
    </div>
  );
}