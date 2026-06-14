import { useEffect, useState } from 'react';
import { Save, MapPin, StickyNote } from 'lucide-react';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';

export default function PhysicalStoragePage() {
  const [locationText, setLocationText] = useState('');
  const [locationNote, setLocationNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setIsLoading(true);
        const res = await api.get('/physical-storage');
        if (!mounted) return;
        setLocationText(res.data.locationText ?? '');
        setLocationNote(res.data.locationNote ?? '');
      } catch (e: any) {
        toast.error(e?.response?.data?.message ?? e?.message ?? 'Failed to load');
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  async function onSave() {
    try {
      setIsSaving(true);
      await api.post('/physical-storage', {
        locationText,
        locationNote
      });
      toast.success('Saved');
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? e?.message ?? 'Failed to save');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-borderdark bg-slatecard p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-textSecondary">Family vault</p>
        <h1 className="mt-4 font-display text-4xl text-white">Where are the documents kept safe?</h1>
        <p className="mt-4 max-w-2xl text-textSecondary">
          Enter a simple, memorable location for your family (e.g., “Master bedroom cupboard, top drawer”).
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-borderdark bg-navy p-6">
            <div className="flex items-center gap-2 text-textSecondary">
              <MapPin size={18} />
              <p className="text-sm uppercase tracking-[0.25em]">Primary location</p>
            </div>

            <input
              className="mt-4 w-full rounded-2xl border border-borderdark bg-hero px-4 py-3 text-white outline-none"
              placeholder="e.g., Hall cupboard, documents folder"
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              disabled={isLoading || isSaving}
            />

            <div className="mt-5 flex items-center gap-2 text-textSecondary">
              <StickyNote size={18} />
              <p className="text-sm uppercase tracking-[0.25em]">Extra note (optional)</p>
            </div>

            <textarea
              className="mt-4 min-h-[120px] w-full resize-y rounded-2xl border border-borderdark bg-hero px-4 py-3 text-white outline-none"
              placeholder="Add clues for family members (e.g., key in the drawer, folder color, backup location)."
              value={locationNote}
              onChange={(e) => setLocationNote(e.target.value)}
              disabled={isLoading || isSaving}
            />

            <button
              type="button"
              onClick={onSave}
              disabled={isLoading || isSaving}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-saffron to-orangeDeep px-5 py-3 font-semibold text-white disabled:opacity-60"
            >
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save location'}
            </button>
          </div>

          <div className="rounded-[2rem] border border-borderdark bg-slatecard p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-textSecondary">Preview</p>
            <div className="mt-4 rounded-3xl border border-borderdark bg-navy/70 p-5">
              <p className="text-white">{locationText || '—'}</p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-textSecondary">{locationNote || 'No extra note added.'}</p>
            </div>

            <div className="mt-6 rounded-3xl border border-borderdark bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.25em] text-textSecondary">Tip</p>
              <p className="mt-3 text-textSecondary">
                Keep it short and specific. Anyone in the family should understand it within 5 seconds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

