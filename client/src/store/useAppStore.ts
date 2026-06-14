import { create } from 'zustand';
import { documents, familyMembers, type DocumentItem, type FamilyMember } from '@/data/mock';

type ViewMode = 'grid' | 'list';

type AppState = {
  documents: DocumentItem[];
  familyMembers: FamilyMember[];
  activeMemberId: string;
  viewMode: ViewMode;
  searchQuery: string;
  setActiveMemberId: (memberId: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setSearchQuery: (query: string) => void;
};

export const useAppStore = create<AppState>((set) => ({
  documents,
  familyMembers,
  activeMemberId: 'all',
  viewMode: 'grid',
  searchQuery: '',
  setActiveMemberId: (activeMemberId) => set({ activeMemberId }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSearchQuery: (searchQuery) => set({ searchQuery })
}));