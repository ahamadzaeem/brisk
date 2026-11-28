export interface HeroContent {
  label: string;
  headlineTop: string;
  headlineHighlight: string;
  headlineBottom: string;
  supportingLine: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
  imageAlt: string;
}

export const HERO_CONTENT: HeroContent = {
  label: 'BRISK PRO FOOTBALL MASTERY',
  headlineTop: 'DREAMING OF BECOMING A',
  headlineHighlight: 'PROFESSIONAL',
  headlineBottom: 'FOOTBALLER...?',
  supportingLine: 'Your journey starts here.',
  primaryCta: 'Join the Programme',
  secondaryCta: 'Watch Our Story',
  image: '/images/hero/player-cutout.png',
  imageAlt: 'BRISK Pro Football Athlete looking toward the stadium lights',
};

export interface PeoplePanel {
  title: string;
  description: string;
  iconName: 'users' | 'clipboard';
}

export const PEOPLE_CONTENT = {
  label: 'THE PEOPLE BEHIND THE GAME',
  headlineTop: 'LEARN FROM THE GAME.',
  headlineAccent: 'GROW BEYOND IT.',
  supportingCopy:
    'BRISK is built around a wider community of professional football players, experienced coaches, technical experts, performance specialists and other contributors who share a connection to the game.',
  cta: 'Meet the Players & Coaches',
  image: '/images/people/people-huddle.png',
  imageAlt: 'BRISK coach addressing players in a team huddle on the pitch',
  panels: [
    {
      title: 'Professional Players & Community',
      description:
        'Verified player mentorship and real-world perspectives from those who live the game.',
      iconName: 'users' as const,
    },
    {
      title: 'Coaches & Contributors',
      description:
        'Experienced technical coaches, performance specialists, and approved football contributors.',
      iconName: 'clipboard' as const,
    },
  ],
};

export interface StoryItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  isFeatured?: boolean;
}

export const STORIES_CONTENT = {
  label: 'PLAYER STORIES & EXPERIENCES',
  headlineTop: 'REAL JOURNEYS.',
  headlineAccent: 'REAL PROGRESS.',
  supportingCopy:
    'Discover the experiences of players developing their skills, building confidence and growing through BRISK.',
  cta: 'Explore Player Stories',
  image: '/images/stories/stories-triptych.png',
  imageAlt: 'BRISK player training journeys and development experiences',
  placeholderNotice:
    'Development environment placeholder — approved player stories and verified video features will be published here once supplied.',
  stories: [
    {
      id: 'story-featured',
      tag: 'PLACEHOLDER • FEATURED JOURNEY',
      title: 'Building Technical Consistency Online',
      summary:
        'Placeholder slot for an approved player development story documenting structured drills, coach feedback, and weekly progression.',
      isFeatured: true,
    },
    {
      id: 'story-2',
      tag: 'PLACEHOLDER • STAGE 01',
      title: 'Structured Practice & Video Review',
      summary:
        'Placeholder slot for player reflections on submitting drills and applying coaching corrections.',
    },
    {
      id: 'story-3',
      tag: 'PLACEHOLDER • STAGE 02',
      title: 'Balancing Football & Education',
      summary:
        'Placeholder slot for approved player experiences combining disciplined training with academic growth.',
    },
  ] as StoryItem[],
};

export interface BeyondCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  iconName: 'graduation' | 'dumbbell' | 'handshake' | 'star';
}

export const BEYOND_CONTENT = {
  label: 'BEYOND THE PITCH',
  headlineTop: 'A COMPREHENSIVE PATHWAY',
  headlineAccent: 'FOR A FOOTBALL CAREER.',
  supportingCopy:
    "More than training — BRISK supports a player's overall growth, opportunities and long-term football journey.",
  disclaimer:
    'Support and opportunities are subject to eligibility, performance and applicable arrangements.',
  cards: [
    {
      id: 'education',
      title: 'Education Support',
      image: '/images/beyond-the-pitch/education-support.png',
      imageAlt: 'Academic books and study desk representing Education Support',
      iconName: 'graduation',
    },
    {
      id: 'fitness',
      title: 'Fitness & Wellbeing',
      image: '/images/beyond-the-pitch/fitness-wellbeing.png',
      imageAlt: 'Strength and conditioning equipment representing Fitness and Wellbeing',
      iconName: 'dumbbell',
    },
    {
      id: 'scouting',
      title: 'Scouting & Trial Opportunities',
      image: '/images/beyond-the-pitch/scouting-trials.png',
      imageAlt: 'Stadium pitch under floodlights representing Scouting and Trial Opportunities',
      iconName: 'handshake',
    },
    {
      id: 'career',
      title: 'Endorsement & Career Support',
      image: '/images/beyond-the-pitch/career-support.png',
      imageAlt: 'BRISK match jersey representing Endorsement and Career Support',
      iconName: 'star',
    },
  ] as BeyondCard[],
};

export const AMBITION_CONTENT = {
  label: 'OUR ULTIMATE AMBITION',
  headlineTop: 'TO DEVELOP INDIAN FOOTBALLERS',
  headlineAccent: 'FOR THE GLOBAL STAGE.',
  supportingCopy:
    'To create a generation of Indian players who can compete in top international leagues and represent India at the FIFA World Cup.',
  primaryCta: 'Start Your Journey',
  secondaryCta: 'Watch Our Story',
  image: '/images/ambition/ultimate-ambition.png',
  imageAlt: 'BRISK football on the stadium pitch at sunset',
};

