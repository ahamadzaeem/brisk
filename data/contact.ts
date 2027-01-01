export const FOOTBALL_LEVELS = [
  'Beginner',
  'Grassroots',
  'Academy Player',
  'School / College Level',
  'District Level',
  'State Level',
  'National Level',
  'Professional Level',
] as const;

export type FootballLevel = (typeof FOOTBALL_LEVELS)[number];

export const GENDER_OPTIONS = ['Male', 'Female'] as const;

export const QUICK_POSITIONS = [
  'Forward / Striker',
  'Winger',
  'Attacking Midfielder',
  'Central Midfielder',
  'Defensive Midfielder',
  'Full-Back / Wing-Back',
  'Centre-Back',
  'Goalkeeper',
] as const;

export const WEB3FORMS_ACCESS_KEY = '91b1c0fa-dabe-4a90-acba-3dd82083cb57';

/**
 * Official BRISK contact details displayed on /contact and used for
 * WhatsApp + Email enquiry redirection. Update these values anytime.
 */
export const BRISK_CONTACT = {
  contactNumbers: [
    { label: 'Official Contact', display: '+91 98472 03000', tel: '+919847203000' },
  ],
  whatsapp: {
    display: '+91 98472 03000',
    /** Digits only (country code + number, no + or spaces) for wa.me links */
    digits: '919847203000',
  },
  email: 'info@briskfootballmastery.com',
  address: {
    heading: 'BRISK Pro Football Mastery',
    lines: [
      'Player Development & Career Pathway Centre',
      'Kerala, India',
    ],
  },
};

export interface PlayerContactFormData {
  fullName: string;
  age: string;
  dob: string;
  gender: string;
  country: string;
  state: string;
  city: string;
  guardianName: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  footballLevel: string;
  yearsOfExperience: string;
  currentClubOrAcademy: string;
  playingPosition: string;
}

export function formatPlayerEnquiryText(data: PlayerContactFormData): string {
  return [
    '*BRISK PRO FOOTBALL MASTERY — PLAYER ENQUIRY*',
    '----------------------------------------',
    `*Player's Full Name:* ${data.fullName.trim()}`,
    `*Age:* ${data.age.trim()}`,
    `*Date of Birth:* ${data.dob.trim()}`,
    `*Gender:* ${data.gender.trim()}`,
    `*Country:* ${data.country.trim()}`,
    `*State:* ${data.state.trim()}`,
    `*City:* ${data.city.trim()}`,
    `*Parent / Guardian Name:* ${data.guardianName.trim() || 'N/A'}`,
    `*Contact Number:* ${data.contactNumber.trim()}`,
    `*WhatsApp Number:* ${data.whatsappNumber.trim()}`,
    `*Email Address:* ${data.email.trim()}`,
    '----------------------------------------',
    `*Current Football Level:* ${data.footballLevel.trim()}`,
    `*Years of Football Experience:* ${data.yearsOfExperience.trim()}`,
    `*Current Club / Academy:* ${data.currentClubOrAcademy.trim() || 'N/A'}`,
    `*Current Playing Position:* ${data.playingPosition.trim()}`,
  ].join('\n');
}

export function formatPlayerEnquiryPlainEmail(data: PlayerContactFormData): string {
  return [
    'BRISK PRO FOOTBALL MASTERY — PLAYER ENQUIRY',
    '===========================================',
    '',
    `Player's Full Name: ${data.fullName.trim()}`,
    `Age: ${data.age.trim()}`,
    `Date of Birth: ${data.dob.trim()}`,
    `Gender: ${data.gender.trim()}`,
    `Country: ${data.country.trim()}`,
    `State: ${data.state.trim()}`,
    `City: ${data.city.trim()}`,
    `Parent / Guardian Name: ${data.guardianName.trim() || 'Not Applicable'}`,
    `Contact Number: ${data.contactNumber.trim()}`,
    `WhatsApp Number: ${data.whatsappNumber.trim()}`,
    `Email Address: ${data.email.trim()}`,
    '',
    'FOOTBALL PROFILE',
    '----------------',
    `Current Football Level: ${data.footballLevel.trim()}`,
    `Years of Football Experience: ${data.yearsOfExperience.trim()}`,
    `Current Club / Academy: ${data.currentClubOrAcademy.trim() || 'Not Applicable'}`,
    `Current Playing Position: ${data.playingPosition.trim()}`,
  ].join('\r\n');
}
