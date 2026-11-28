export interface CapabilityItem {
  id: string;
  label: string;
  iconName: 'target' | 'layers' | 'dumbbell' | 'apple' | 'brain' | 'shield';
}

export const CAPABILITIES: CapabilityItem[] = [
  { id: 'talent-id', label: 'Talent Identification', iconName: 'target' },
  { id: 'individualized', label: 'Individualized Development', iconName: 'layers' },
  { id: 'strength', label: 'Strength & Conditioning', iconName: 'dumbbell' },
  { id: 'nutrition', label: 'Sports Nutrition', iconName: 'apple' },
  { id: 'mental', label: 'Mental Performance', iconName: 'brain' },
  { id: 'recovery', label: 'Injury Prevention & Recovery', iconName: 'shield' },
];

export interface OnlineFeature {
  number: string;
  title: string;
  description: string;
}

export const STAGE_ONE_CONTENT = {
  badge: 'STAGE 01 — ONLINE DEVELOPMENT',
  headlineTop: 'DEVELOP ONLINE.',
  headlineAccent: 'BUILD YOUR GAME.',
  supportingCopy:
    'Start your BRISK journey online, wherever you are. Build your game through personalized development, structured practice, expert feedback and continuous improvement.',
  individualizedNote:
    'Every player receives a development pathway tailored to their individual needs, age, position, playing experience, physical profile, goals and development requirements.',
  cycle: ['ASSESSMENT', 'PLAN', 'TRAIN', 'SUBMIT', 'ANALYSE', 'CORRECT', 'IMPROVE'],
  cta: 'Start Online Development',
  footerNote: 'Training schedules, fees and access details will be shared after enquiry.',
  image: '/images/online-development/stage1-online.png',
  imageAlt: 'BRISK online football training setup on laptop overlooking training pitch',
  features: [
    {
      number: '01',
      title: 'Player Assessment',
      description:
        "Understand the player's current level, strengths, weaknesses and development needs.",
    },
    {
      number: '02',
      title: 'Individualized Development Plan',
      description: "Create a football development plan according to the player's requirements.",
    },
    {
      number: '03',
      title: 'Professional Demonstration Videos',
      description: 'Individualized training drills demonstrated by professional footballers.',
    },
    {
      number: '04',
      title: 'BRISK Training Hub',
      description:
        'Football drills, position-specific exercises, demonstration videos and weekly objectives.',
    },
    {
      number: '05',
      title: 'Strength & Conditioning',
      description: 'Customized physical development programmes and technique guidance.',
    },
    {
      number: '06',
      title: 'Sports Nutrition',
      description: 'Individualized nutrition plans and two-week meal cycles.',
    },
    {
      number: '07',
      title: 'Coach Feedback',
      description:
        'Players submit their practice recordings for coach review, analysis and correction.',
    },
    {
      number: '08',
      title: 'Professional Mentorship',
      description:
        'Professional footballer mentorship through interactive online sessions and selected meet-ups.',
    },
    {
      number: '09',
      title: 'Football Intelligence',
      description:
        'Football IQ, tactical principles, positional understanding, decision-making and match analysis when ready.',
    },
  ] as OnlineFeature[],
};

export interface ResidentialPillar {
  title: string;
  items: string[];
}

export const STAGE_TWO_CONTENT = {
  badge: 'STAGE 02 — RESIDENTIAL DEVELOPMENT',
  headlineTop: 'PREPARE AT OUR',
  headlineAccent: 'RESIDENTIAL CENTRE.',
  supportingCopy:
    'For eligible, high-performing players, residential development offers a more immersive environment combining football, education, performance and personal development.',
  cta: 'Understand Residential Development',
  footerNote: 'Upcoming programme. Further details will be shared when confirmed.',
  image: '/images/residential-development/stage2-residential.png',
  imageAlt: 'BRISK Residential Football Development Centre at sunset',
  eligibility: [
    'Invitation based on performance and eligibility.',
    'Residential participation is optional.',
    'Football training alongside school support and broader player development.',
  ],
  pillars: [
    {
      title: 'Football Development',
      items: [
        'Technical development',
        'Tactical understanding',
        'Position-specific training',
        'Match preparation',
      ],
    },
    {
      title: 'Academic Education',
      items: [
        'Regular academic schooling',
        'Classroom learning',
        'Study support',
        'Academic progress',
      ],
    },
    {
      title: 'Strength & Conditioning',
      items: ['Strength', 'Speed', 'Agility', 'Endurance', 'Football-specific conditioning'],
    },
    {
      title: 'Sports Science & Recovery',
      items: [
        'Recovery',
        'Mobility',
        'Injury prevention',
        'Performance monitoring',
        'Physiotherapy support',
      ],
    },
    {
      title: 'Sports Nutrition',
      items: [
        'Daily nutrition',
        'Training-day nutrition',
        'Match-day nutrition',
        'Recovery nutrition',
      ],
    },
    {
      title: 'Professional Exposure',
      items: [
        'Professional coaching',
        'Mentorship',
        'Training interactions',
        'High-level competition where opportunities are available',
      ],
    },
    {
      title: 'Football Intelligence',
      items: ['Football IQ', 'Tactical education', 'Match analysis', 'Decision-making'],
    },
  ] as ResidentialPillar[],
};

export const STAGE_THREE_CONTENT = {
  badge: 'STAGE 03 — LAUNCH & ADVANCE',
  headlineTop: 'FROM DEVELOPMENT TO',
  headlineAccent: 'THE PROFESSIONAL GAME.',
  supportingCopy:
    'For eligible players who demonstrate the required technical ability, tactical understanding, physical readiness, mentality and professional discipline, BRISK aims to create opportunities to progress towards professional football.',
  cta: 'Explore the Professional Pathway',
  image: '/images/professional-pathway/stage3-pathway.png',
  imageAlt: 'Aspiring Indian footballer looking toward professional stadium stage',
  progression: [
    'PLAYER READINESS ASSESSMENT',
    'EXCLUSIVE BRISK TRIAL OPPORTUNITIES',
    'INDIA CLUB EXPOSURE',
    'INTERNATIONAL EXPOSURE',
    'PROFESSIONAL CLUB TRANSITION',
    'CAREER DEVELOPMENT',
  ],
  supportingPoints: [
    'Player readiness assessment',
    'Eligible BRISK-athlete-only trial opportunities where designated',
    'Club scouting and assessments',
    'Position-specific evaluations',
    'Practice matches where available',
    'International exposure where suitable partnerships and opportunities exist',
    'Transition and performance support where appropriate',
  ],
  disclaimer:
    'All progression opportunities depend on eligibility, performance, availability, club requirements and selection.',
};

