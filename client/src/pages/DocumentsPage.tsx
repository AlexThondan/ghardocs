import { Plus, Search, Grid2x2, List } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import DocumentCard from '@/components/ui/DocumentCard';
import { categories, documents } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

export default function DocumentsPage() {
  const { viewMode, setViewMode, searchQuery, setSearchQuery } = useAppStore();

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return documents.filter((document) => {
      return [document.title, document.category, document.familyMember, document.docNumber, document.tags.join(' ')].join(' ').toLowerCase().includes(query);
    });
  }, [searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-borderdark bg-slatecard p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-display text-4xl text-white">Documents</h1>
          <p className="mt-2 text-textSecondary">Search, filter, and share everything from one place.</p>
        </div>
        <Link to="/upload" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-orangeDeep px-5 py-3 text-sm font-semibold text-white">
          <Plus size={18} /> Add document
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-[2rem] border border-borderdark bg-slatecard p-5 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex flex-1 items-center gap-3 rounded-2xl border border-borderdark bg-navy px-4 py-3">
          <Search size={18} className="text-textSecondary" />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search Aadhaar, passport, property deed..."
            className="w-full bg-transparent outline-none placeholder:text-textSecondary"
          />
        </label>
        <div className="flex items-center gap-2">
          <button onClick={() => setViewMode('grid')} className={`rounded-xl p-3 ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-textSecondary'}`}>
            <Grid2x2 size={18} />
          </button>
          <button onClick={() => setViewMode('list')} className={`rounded-xl p-3 ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-textSecondary'}`}>
            <List size={18} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button key={category} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-textSecondary transition hover:bg-white/10 hover:text-white">
            {category}
          </button>
        ))}
      </div>

      <div className={viewMode === 'grid' ? 'mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3' : 'mt-8 space-y-4'}>
        {filteredDocuments.map((document) => (
          <DocumentCard key={document.id} document={document} compact={viewMode === 'list'} />
        ))}
      </div>
    </div>
  );
}