export * from './colors';
export * from './typography';
export * from './spacing';
export * from './themes';

export const ARTWORK_MEDIUMS = [
  'oil',
  'acrylic',
  'watercolor',
  'digital',
  'mixed',
];

export const ARTWORK_CATEGORIES = [
  'portrait',
  'landscape',
  'abstract',
  'figurative',
];

export const EXHIBITION_STATUS = {
  UPCOMING: 'upcoming',
  ONGOING: 'ongoing',
  PAST: 'past',
};

export const APP_NAME = 'Doni Kaloci';
export const API_BASE_URL = 'https://api.donikaloci.com';
export const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
