import type { NavItem } from '@/types/site';

export const ROUTES = {
  home: '/',
  about: '/about/',
  services: '/services/',
  buying: '/buying/',
  selling: '/selling/',
  mortgage: '/mortgage/',
  contact: '/contact/',
  privacy: '/privacy-policy/',
  terms: '/terms-of-use/',
  quiz: '/quiz/',
  firstTimeGuide: '/first-time-homebuyer-guide/',
  selfEmployedGuide: '/self-employed-borrower-guide/',
} as const;

export const MAIN_NAV: readonly NavItem[] = [
  { label: 'About', href: ROUTES.about },
  { label: 'Buying', href: ROUTES.buying },
  { label: 'Selling', href: ROUTES.selling },
  { label: 'Mortgage', href: ROUTES.mortgage },
  { label: 'Contact', href: ROUTES.contact },
];

export const GUIDE_NAV: readonly NavItem[] = [
  { label: 'First-time buyer guide', href: ROUTES.firstTimeGuide },
  { label: 'Self-employed borrower guide', href: ROUTES.selfEmployedGuide },
  { label: 'Purchase & refinance quiz', href: ROUTES.quiz },
];
