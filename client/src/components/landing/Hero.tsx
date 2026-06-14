import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const floatingDocs = ['Aadhaar', 'Passport', 'Property Deed', 'PAN Card'];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-borderdark bg-hero">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,153,51,0.12),transparent_30%)]" />
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="relative z-10">
          <span className="inline-flex rounded-full border border-saffron/30 bg-saffron/10 px-4 py-2 text-sm font-medium text-saffron">
            Built for Bharat. Secure by design.
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Your Family&apos;s Documents. Safe. Found. Shared.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-textSecondary sm:text-xl">
            Stop losing sleep over misplaced papers. GharDocs keeps every document for every family member - organized, encrypted, and one tap away.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/auth"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-orangeDeep px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Get Started Free <ArrowRight size={18} />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <PlayCircle size={18} /> See How It Works
            </a>
          </div>
        </div>

        <div className="relative h-[540px]">
          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-10 top-8 h-40 w-56 rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-saffron">Document card</p>
            <div className="mt-4 space-y-3 rounded-2xl border border-white/5 bg-white/5 p-4">
              <div className="h-3 w-20 rounded-full bg-white/20" />
              <div className="h-2 w-32 rounded-full bg-white/10" />
              <div className="h-2 w-24 rounded-full bg-white/10" />
            </div>
          </motion.div>
          {floatingDocs.map((label, index) => (
            <motion.div
              key={label}
              animate={{ y: [0, -12 - index * 2, 0], rotate: [0, index % 2 === 0 ? -4 : 4, 0] }}
              transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute rounded-2xl border border-white/10 bg-slatecard/85 px-4 py-3 text-sm shadow-xl shadow-black/30 backdrop-blur"
              style={{ top: `${15 + index * 18}%`, left: `${20 + index * 12}%` }}
            >
              {label}
            </motion.div>
          ))}
          <div className="absolute bottom-0 left-0 right-0 rounded-[2rem] border border-white/10 bg-slatecard/80 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {['Uploads', 'Members', 'Shares', 'Renewals'].map((item, index) => (
                <div key={item} className="rounded-2xl border border-borderdark bg-navy/80 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">{item}</p>
                  <p className="mt-4 text-3xl font-bold text-white">0{index + 3}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}