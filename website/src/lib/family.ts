/**
 * The planned tiers exactly as published in the repository README.
 * Do not add specifications, dates or capabilities here: none exist.
 */
export const family = [
  { name: 'Doxa', greek: 'δόξα', meaning: 'Belief', tier: 'Lightweight' },
  { name: 'Logos', greek: 'λόγος', meaning: 'Reason', tier: 'Balanced' },
  { name: 'Gnosis', greek: 'γνῶσις', meaning: 'Knowledge', tier: 'High-capability' },
  { name: 'Sophia', greek: 'σοφία', meaning: 'Wisdom', tier: 'Flagship' },
] as const;
