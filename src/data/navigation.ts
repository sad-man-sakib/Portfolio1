import type { NavItem, SocialLink } from '@/types/components';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/sadmansakib', icon: 'Github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sadmansakib', icon: 'Linkedin' },
  { label: 'Twitter', href: 'https://x.com/sadmansakib', icon: 'Twitter' },
];
