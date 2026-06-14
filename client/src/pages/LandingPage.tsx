import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Lock, UploadCloud, Users2, BadgeInfo, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '@/components/landing/Hero';
import SectionHeading from '@/components/landing/SectionHeading';
import { categories, familyMembers, reminders } from '@/data/mock';
import type { LucideIcon } from 'lucide-react';

type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
};

type Props = {
  navItems: NavItem[];
};

const painPoints = [
  { icon: AlertTriangle, title: 'Lost docs', body: 'Misplaced papers create unnecessary panic right when deadlines hit.' },
  { icon: BadgeInfo, title: 'Last-minute panic', body: 'Renewals become stressful when records are scattered across drawers and chats.' },
  { icon: Shield, title: 'No digital backup', body: 'A water spill or move can erase years of paperwork in one afternoon.' }
];

const features = [
  { title: 'Upload', body: 'Snap from camera or add PDFs in one drag-and-drop motion.' },
  { title: 'Organize', body: 'Auto-tag by family member, category, and expiry status.' },
  { title: 'Share', body: 'Create secure time-limited links or WhatsApp-ready messages.' },
  { title: 'Remind', body: 'Track renewals with a timeline, calendar, and alert system.' },
  { title: 'Encrypt', body: 'JWT-backed auth and server-side protections for every sensitive asset.' }
];

export default function LandingPage({ navItems }: Props) {
  return (
    <div className="bg-navy text-textPrimary">
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The problem"
          title="The average Indian family manages 47+ documents, and loses 30% of them when they are needed most."
          body="GharDocs turns paperwork into a living vault that stays searchable, shareable, and organized around the people who matter most."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {painPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-[2rem] p-6"
              >
                <Icon className="text-saffron" size={28} />
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-textSecondary">{item.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="A bento grid built like a premium product launch."
          body="Every card is tuned to feel physical, tactile, and alive - just like the documents families already trust in the real world."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              whileHover={{ y: -4 }}
              className={`glass rounded-[2rem] p-6 ${index === 0 || index === 4 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-center gap-3 text-saffron">
                {index % 2 === 0 ? <UploadCloud size={22} /> : <CheckCircle2 size={22} />}
                <span className="text-sm font-semibold uppercase tracking-[0.3em]">{feature.title}</span>
              </div>
              <p className="mt-6 max-w-xl text-lg leading-7 text-textSecondary">{feature.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps from paper chaos to secure access."
          body="This flow is intentionally simple for mobile-first users who want a fast path from camera capture to a saved, shareable record."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            { title: 'Upload your document photo', body: 'Snap a page, drop a PDF, or scan a multi-page document.' },
            { title: 'Auto-categorized and stored', body: 'Use smart defaults for category, member, tags, and expiry.' },
            { title: 'Access or share anywhere', body: 'Search instantly, export PDFs, or create secure share links.' }
          ].map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
              viewport={{ once: true }}
              className="rounded-[2rem] border border-borderdark bg-slatecard p-6"
            >
              <p className="font-mono text-sm text-saffron">0{index + 1}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{step.title}</h3>
              <p className="mt-4 leading-7 text-textSecondary">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Trust" title="Made for the household, not just the individual." body="Family members each get a color-coded profile, so the vault stays human and easy to scan even as it grows." />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-[2rem] p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-textSecondary">Family members</p>
            <div className="mt-6 space-y-4">
              {familyMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between rounded-2xl border border-borderdark bg-navy/60 px-4 py-4">
                  <div className="flex items-center gap-4">
                    <span className="h-12 w-12 rounded-2xl" style={{ backgroundColor: member.color }} />
                    <div>
                      <p className="font-semibold text-white">{member.name}</p>
                      <p className="text-sm text-textSecondary">{member.relation}</p>
                    </div>
                  </div>
                  <Users2 className="text-textSecondary" size={18} />
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {reminders.map((item) => (
              <div key={item.label} className="rounded-[2rem] border border-borderdark bg-slatecard p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-textSecondary">Expiry timeline</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{item.label}</h3>
                <p className="mt-3 text-textSecondary">Due in {item.due}</p>
                <div className="mt-6 inline-flex rounded-full border border-white/10 px-3 py-2 text-sm text-white">{item.urgency}</div>
              </div>
            ))}
            <div className="rounded-[2rem] border border-borderdark bg-slatecard p-6 sm:col-span-2">
              <p className="text-sm uppercase tracking-[0.3em] text-textSecondary">Supported categories</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {categories.map((category) => (
                  <span key={category} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-textPrimary">
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-borderdark bg-navy/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h3 className="font-display text-3xl text-white">GharDocs</h3>
            <p className="mt-2 text-textSecondary">Made with love for Indian families.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="rounded-full border border-white/10 px-4 py-2 text-sm text-textSecondary transition hover:bg-white/5 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}