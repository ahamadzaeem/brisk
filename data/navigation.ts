export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'The Journey', href: '/journey' },
  { label: 'People', href: '/people' },
  { label: 'The Pathway', href: '/#the-pathway' },
  { label: 'Facilities', href: '/#residential-development' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'EXPLORE',
    links: [
      { label: 'About Us', href: '#home' },
      { label: 'The Pathway', href: '#professional-pathway' },
      { label: 'Facilities', href: '#residential-development' },
      { label: 'Team', href: '#people' },
    ],
  },
  {
    heading: 'PROGRAMMES',
    links: [
      { label: 'Online Development', href: '#online-development' },
      { label: 'Residential Development', href: '#residential-development' },
      { label: 'Professional Pathway', href: '#professional-pathway' },
    ],
  },
  {
    heading: 'SUPPORT',
    links: [
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Beyond The Pitch', href: '/#beyond-the-pitch' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Apply Now', href: '/contact' },
    ],
  },
  {
    heading: 'SOCIAL',
    links: [
      { label: 'Instagram', href: '#footer' },
      { label: 'YouTube', href: '#footer' },
      { label: 'LinkedIn', href: '#footer' },
    ],
  },
];

