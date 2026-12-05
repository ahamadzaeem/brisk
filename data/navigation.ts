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
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Stages', href: '/stages' },
  { label: 'Programmes', href: '#online-development', hasDropdown: true },
  { label: 'The Pathway', href: '#the-pathway' },
  { label: 'Team', href: '#people-behind-brisk' },
  { label: 'Facilities', href: '#residential-development' },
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
      { label: 'Player Stories', href: '#stories' },
      { label: 'Beyond The Pitch', href: '#beyond-the-pitch' },
      { label: 'Apply Now', href: '#apply' },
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

