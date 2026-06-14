import { useParams } from 'react-router-dom';
import { Lock, Download } from 'lucide-react';

export default function SharedDocumentPage() {
  const { token } = useParams();

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-4 py-10">
      <div className="w-full rounded-[2rem] border border-borderdark bg-slatecard p-8 text-center">
        <Lock className="mx-auto text-saffron" size={32} />
        <h1 className="mt-6 font-display text-4xl text-white">Secure shared document</h1>
        <p className="mt-4 text-textSecondary">This read-only view is branded and expires automatically.</p>
        <div className="mt-6 rounded-3xl border border-borderdark bg-navy p-5 font-mono text-sm text-textSecondary">Token: {token}</div>
        <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-orangeDeep px-6 py-3 text-sm font-semibold text-white">
          <Download size={18} /> Download PDF
        </button>
      </div>
    </div>
  );
}