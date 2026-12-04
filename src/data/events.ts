export type EventAccent = 'cyan' | 'magenta' | 'purple';

export interface PratibhaEvent {
  /** Unique identifier for routing/selection state */
  id: string;
  /** Cinematic reel/chapter number */
  number: '01' | '02' | '03';
  /** Display name of the event — replace [EVENT_NAME_X] before launch */
  name: string;
  /** Short theatrical tagline shown on the card and detail header */
  tagline: string;
  /** Concise one-line summary for the event card */
  shortDescription: string;
  /** Full event overview shown in the Event Details View */
  description: string;
  /** Event category badge */
  category: string;
  /** Scheduled event date */
  date: string;
  /** Scheduled event time */
  time: string;
  /** Campus or auditorium venue */
  venue: string;
  /** Participant eligibility criteria */
  eligibility: string;
  /** Important rules or participation instructions */
  instructions: string[];
  /** Path to the event poster image (place custom posters in /public/posters/) */
  posterUrl: string;
  /** Dedicated Google Form registration URL for this specific event */
  googleFormUrl: string;
  /** Theme accent token */
  accent: EventAccent;
  /** Hex colour used for dynamic neon highlights */
  accentHex: string;
  /** Decorative 35mm film frame code */
  frameCode: string;
}

/**
 * ============================================================================
 * CENTRAL EVENT CONFIGURATION
 * ============================================================================
 * Update all three PRATIBHA × CYBERNETICS events here without modifying any
 * UI components. Make sure each event keeps its own dedicated Google Form URL.
 */
export const EVENTS: PratibhaEvent[] = [
  {
    id: 'event-01',
    number: '01',
    name: '[EVENT_NAME_1]',
    tagline: '[EVENT_TAGLINE_1]',
    shortDescription: '[EVENT_SHORT_DESCRIPTION_1]',
    description: '[EVENT_DESCRIPTION_1]',
    category: '[EVENT_CATEGORY_1]',
    date: '[EVENT_DATE_1]',
    time: '[EVENT_TIME_1]',
    venue: '[EVENT_VENUE_1]',
    eligibility: '[EVENT_ELIGIBILITY_1]',
    instructions: [
      '[EVENT_INSTRUCTION_1A]',
      '[EVENT_INSTRUCTION_1B]',
      '[EVENT_INSTRUCTION_1C]',
    ],
    posterUrl: '/posters/event-01.jpg',
    googleFormUrl: '[GOOGLE_FORM_LINK_1]',
    accent: 'cyan',
    accentHex: '#00E5FF',
    frameCode: 'REEL-01 // 35MM-CYBER',
  },
  {
    id: 'event-02',
    number: '02',
    name: '[EVENT_NAME_2]',
    tagline: '[EVENT_TAGLINE_2]',
    shortDescription: '[EVENT_SHORT_DESCRIPTION_2]',
    description: '[EVENT_DESCRIPTION_2]',
    category: '[EVENT_CATEGORY_2]',
    date: '[EVENT_DATE_2]',
    time: '[EVENT_TIME_2]',
    venue: '[EVENT_VENUE_2]',
    eligibility: '[EVENT_ELIGIBILITY_2]',
    instructions: [
      '[EVENT_INSTRUCTION_2A]',
      '[EVENT_INSTRUCTION_2B]',
      '[EVENT_INSTRUCTION_2C]',
    ],
    posterUrl: '/posters/event-02.jpg',
    googleFormUrl: '[GOOGLE_FORM_LINK_2]',
    accent: 'magenta',
    accentHex: '#FF2D95',
    frameCode: 'REEL-02 // NOIR-ARCADE',
  },
  {
    id: 'event-03',
    number: '03',
    name: '[EVENT_NAME_3]',
    tagline: '[EVENT_TAGLINE_3]',
    shortDescription: '[EVENT_SHORT_DESCRIPTION_3]',
    description: '[EVENT_DESCRIPTION_3]',
    category: '[EVENT_CATEGORY_3]',
    date: '[EVENT_DATE_3]',
    time: '[EVENT_TIME_3]',
    venue: '[EVENT_VENUE_3]',
    eligibility: '[EVENT_ELIGIBILITY_3]',
    instructions: [
      '[EVENT_INSTRUCTION_3A]',
      '[EVENT_INSTRUCTION_3B]',
      '[EVENT_INSTRUCTION_3C]',
    ],
    posterUrl: '/posters/event-03.jpg',
    googleFormUrl: '[GOOGLE_FORM_LINK_3]',
    accent: 'purple',
    accentHex: '#8B5CF6',
    frameCode: 'REEL-03 // PRISM-STAGE',
  },
];

export const isValidExternalUrl = (url: string): boolean => {
  return /^https?:\/\/.+/i.test(url.trim());
};
