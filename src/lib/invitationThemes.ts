export const INVITATION_THEMES = [
  { id: 'jaipur', tag: 'ROYAL', title: 'Royal Palace', subtitle: 'Soft pastels and palace architecture, made for royalty.', symbol: '🏵️', image: '/samples/couple1.jpg' },
  { id: 'diya', tag: 'MIDNIGHT', title: 'Midnight Diya', subtitle: 'A grand night celebration with deep tones and regal lights.', symbol: '🪔', image: '/samples/couple2.jpg' },
  { id: 'lotus', tag: 'TEMPLE', title: 'Temple Lotus', subtitle: 'Minimal, refined, and quietly luxurious temple gates.', symbol: '🪷', image: '/samples/couple_realistic.png' },
  { id: 'elephant', tag: 'ROYAL', title: 'Royal Elephant', subtitle: 'Carved sandstone windows, lush marigolds, and peacocks.', symbol: '🦚', image: '/samples/couple_realistic.png' },
  { id: 'thread', tag: 'SACRED', title: 'Sacred Knot', subtitle: 'Classic red and yellow cotton tassels with swinging bells.', symbol: '🔔', image: '/samples/flowers.jpg' },
  { id: 'garland', tag: 'MARIGOLD', title: 'Marigold Garland', subtitle: 'Lush orange-yellow flowers, mango leaves, and paper diyas.', symbol: '🌸', image: '/samples/flowers.jpg' },
] as const;

export type InvitationThemeId = (typeof INVITATION_THEMES)[number]['id'];

const themeAliases: Record<string, InvitationThemeId> = {
  'royal-palace': 'jaipur',
  'midnight-diya': 'diya',
  'temple-lotus': 'lotus',
  'royal-elephant': 'elephant',
  'sacred-knot': 'thread',
  'marigold-garland': 'garland',
  royal: 'elephant',
  'royal invitation': 'elephant',
};

export function normalizeThemeId(value: unknown): InvitationThemeId {
  if (typeof value !== 'string') return 'elephant';
  const normalized = value.trim().toLowerCase().replace(/\s+/g, '-');
  if (INVITATION_THEMES.some((theme) => theme.id === normalized)) return normalized as InvitationThemeId;
  return themeAliases[normalized] ?? 'elephant';
}

export function getInvitationTheme(value: unknown) {
  const id = normalizeThemeId(value);
  return INVITATION_THEMES.find((theme) => theme.id === id) ?? INVITATION_THEMES[3];
}
