import { CheckCircle2, CloudUpload, ScanFace, SmartToy, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  'Choose source',
  'Preview and crop',
  'Fill metadata',
  'Select category and family member',
  'Review and save'
];

export default function UploadPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-borderdark bg-slatecard p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Upload flow</p>
        <h1 className="mt-4 font-display text-4xl text-white">Add a document in five guided steps.</h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-borderdark bg-navy p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <button className="flex items-center gap-3 rounded-3xl border border-borderdark bg-white/5 px-5 py-5 text-left">
                <CloudUpload className="text-saffron" />
                File upload
              </button>
              <button className="flex items-center gap-3 rounded-3xl border border-borderdark bg-white/5 px-5 py-5 text-left">
                <ScanFace className="text-saffron" />
                Camera capture
              </button>
            </div>
            <div className="mt-6 rounded-[2rem] border-2 border-dashed border-borderdark bg-white/5 p-10 text-center">
              <p className="text-lg font-semibold text-white">Drag and drop your file here</p>
              <p className="mt-2 text-textSecondary">jpg, png, or pdf up to 10MB</p>
            </div>
          </div>
          <div className="space-y-4 rounded-[2rem] border border-borderdark bg-navy p-6">
            {steps.map((step, index) => (
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} className="flex items-center gap-4 rounded-2xl border border-borderdark bg-white/5 px-4 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron/15 text-saffron">0{index + 1}</div>
                <span className="text-white">{step}</span>
              </motion.div>
            ))}
            <div className="rounded-3xl border border-green-400/20 bg-green-400/10 p-5 text-green-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} /> First upload celebration ready
              </div>
              <p className="mt-2 text-sm">Confetti and a warm success state are part of the first save experience.</p>
            </div>
            <div className="flex items-center gap-3 text-textSecondary">
              <RotateCcw size={18} /> OCR auto-fill, page rotation, and compression hooks are ready for the next iteration.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}