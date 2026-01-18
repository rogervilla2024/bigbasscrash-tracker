/**
 * Big Bass Crash Tracker - Game Configuration
 * Provider: Pragmatic Play
 *
 * WARNING: This game has a LOWER RTP (95.50%) compared to other crash games!
 * - Aviator: 97.0% RTP
 * - Spaceman: 96.5% RTP
 * - JetX: 97.0% RTP
 * - Big Bass Crash: 95.50% RTP (1.5-4.5% HIGHER house edge!)
 */

export const GAME_CONFIG = {
  // Basic Info
  id: 'bigbasscrash',
  name: 'Big Bass Crash',
  slug: 'big-bass-crash',
  provider: 'Pragmatic Play',
  providerWebsite: 'https://www.pragmaticplay.com',

  // Game Math - IMPORTANT: Lower RTP than competitors!
  rtp: 95.50,
  houseEdge: 4.50,  // Higher house edge = less favorable for players
  maxMultiplier: 10000,
  minBet: 0.20,
  maxBet: 100,

  // RTP Comparison (for warnings)
  rtpComparison: {
    aviator: 97.0,
    spaceman: 96.5,
    jetx: 97.0,
    bigBassCrash: 95.5,
  },

  // Branding
  domain: 'bigbasscrashtracker.com',
  trademark: 'Big Bass Crash is a trademark of Pragmatic Play Ltd. Part of the Big Bass series.',
  description: 'Fishing-themed crash game with Fish Bonus feature. Part of the popular Big Bass slot series.',

  // Theme - Water/Ocean Blue
  theme: {
    primary: '#0ea5e9',     // Sky blue
    secondary: '#0284c7',   // Ocean blue
    accent: '#22c55e',      // Green (catch success)
    gold: '#f59e0b',        // Fish Bonus gold
    gradient: 'from-sky-500 to-cyan-600',
    darkBg: '#0c1929',
    cardBg: '#0f2744',
  },

  // URLs
  demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=vs10bbcrash&websiteUrl=https%3A%2F%2Fwww.pragmaticplay.com&lang=en&cur=USD',
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8007',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  gameId: 'bigbasscrash',

  // Features - Big Bass Crash specific
  features: [
    'fishBonus',        // Fish Bonus multiplier feature
    'bigBassSeries',    // Part of popular slot series
    'provablyFair',     // Verifiable fairness
    'autoPlay',         // Auto betting
    'autoCashout',      // Auto cashout at target
    'underwaterTheme',  // Fishing/water visuals
  ],

  // Fish Bonus thresholds (special catches)
  fishCatches: {
    smallFry: { min: 1.0, max: 1.5, name: 'Small Fry', emoji: '' },
    regularBass: { min: 1.5, max: 3.0, name: 'Bass', emoji: '' },
    goodCatch: { min: 3.0, max: 5.0, name: 'Good Catch', emoji: '' },
    trophyBass: { min: 5.0, max: 10.0, name: 'Trophy Bass', emoji: '' },
    bigBass: { min: 10.0, max: 50.0, name: 'Big Bass', emoji: '' },
    legendaryCatch: { min: 50.0, max: Infinity, name: 'Legendary Catch', emoji: '' },
  },

  // Contact
  emails: {
    contact: 'contact@bigbasscrashtracker.com',
    business: 'business@bigbasscrashtracker.com',
    legal: 'legal@bigbasscrashtracker.com',
    privacy: 'privacy@bigbasscrashtracker.com',
  },

  // SEO
  seo: {
    title: 'Big Bass Crash Tracker - Live Statistics & Fish Bonus Analysis',
    description: 'Real-time Big Bass Crash statistics, Fish Bonus tracking, and crash history. WARNING: 95.50% RTP is lower than other crash games!',
    keywords: ['big bass crash', 'big bass crash game', 'big bass crash statistics', 'fish bonus', 'pragmatic play crash', 'fishing crash game'],
  },

  // Social
  social: {
    twitter: '',
    discord: '',
  },

  // Warning Messages
  warnings: {
    rtpWarning: 'Big Bass Crash has a 95.50% RTP - significantly lower than Aviator (97%) and other crash games. This means a higher house edge of 4.50%.',
    houseEdgeWarning: 'The 4.50% house edge is 50% higher than Aviator\'s 3% house edge. Over time, you will statistically lose more money playing Big Bass Crash.',
    responsibleGambling: 'Gambling involves risk. Never bet more than you can afford to lose. If you have a gambling problem, seek help.',
  },
}

// Fish catch thresholds for LiveFeed display
export const FISH_THRESHOLDS = {
  smallFry: 1.5,
  bass: 3.0,
  goodCatch: 5.0,
  trophy: 10.0,
  bigBass: 50.0,
  legendary: 100.0,
}

// Chart colors matching water theme
export const CHART_COLORS = [
  '#0ea5e9', '#0284c7', '#0369a1', '#075985',
  '#22c55e', '#16a34a', '#f59e0b', '#d97706', '#06b6d4'
]

export default GAME_CONFIG
