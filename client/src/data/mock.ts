export type DocumentStatus = 'safe' | 'soon' | 'expired';

export type DocumentItem = {
  id: string;
  title: string;
  category: string;
  familyMember: string;
  expiryDate?: string;
  status: DocumentStatus;
  tags: string[];
  thumbnail: string;
  docNumber: string;
};

export type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  color: string;
};

export const familyMembers: FamilyMember[] = [
  { id: 'self', name: 'Aman', relation: 'Self', color: '#FF9933' },
  { id: 'mother', name: 'Priya', relation: 'Mother', color: '#138808' },
  { id: 'father', name: 'Rakesh', relation: 'Father', color: '#60A5FA' },
  { id: 'grandma', name: 'Sita', relation: 'Grandmother', color: '#F59E0B' }
];

export const documents: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'Aadhaar Card',
    category: 'Identity Documents',
    familyMember: 'Aman',
    expiryDate: '2030-01-01',
    status: 'safe',
    tags: ['identity', 'aadhaar'],
    thumbnail: '/placeholders/aadhaar.svg',
    docNumber: 'XXXX XXXX 9012'
  },
  {
    id: 'doc-2',
    title: 'Passport',
    category: 'Identity Documents',
    familyMember: 'Priya',
    expiryDate: '2026-10-12',
    status: 'soon',
    tags: ['travel', 'renewal'],
    thumbnail: '/placeholders/passport.svg',
    docNumber: 'N1234567'
  },
  {
    id: 'doc-3',
    title: 'Property Deed',
    category: 'Property & House',
    familyMember: 'Rakesh',
    status: 'safe',
    tags: ['home', 'legal'],
    thumbnail: '/placeholders/property.svg',
    docNumber: 'PD-2024-018'
  },
  {
    id: 'doc-4',
    title: 'Vehicle Insurance',
    category: 'Vehicle',
    familyMember: 'Aman',
    expiryDate: '2026-07-20',
    status: 'soon',
    tags: ['car', 'policy'],
    thumbnail: '/placeholders/insurance.svg',
    docNumber: 'POL-77841'
  }
];

export const reminders = [
  { label: 'Passport renewal', due: '12 days', urgency: 'soon' },
  { label: 'Vehicle insurance', due: '36 days', urgency: 'soon' },
  { label: 'PUC certificate', due: '91 days', urgency: 'safe' }
];

export const categories = [
  'Identity Documents',
  'Property & House',
  'Medical & Hospital',
  'Banking & Finance',
  'Education',
  'Vehicle',
  'Income & Tax',
  'Other / Custom'
];