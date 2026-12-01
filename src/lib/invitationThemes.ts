export const INVITATION_THEMES = [
  { id: 'jaipur', tag: 'ROYAL', title: 'Jaipur Palace Arch', subtitle: 'A ceremonial palace arch, parchment details, and warm antique gold.', symbol: '🏵️', image: '/themes/original/mandap.jpg' },
  { id: 'diya', tag: 'MIDNIGHT', title: 'Midnight Diya', subtitle: 'A grand night celebration with deep tones and regal lights.', symbol: '🪔', image: '/themes/original/couple_realistic.jpeg' },
  { id: 'lotus', tag: 'TEMPLE', title: 'Lotus Mandala', subtitle: 'Blush lotus petals, sacred-water details, and a soft rose palette.', symbol: '🪷', image: '/themes/original/flowers.jpg' },
  { id: 'elephant', tag: 'ROYAL', title: 'Royal Elephant', subtitle: 'A majestic decorated elephant, carved sandstone, and royal marigolds.', symbol: '🐘', image: '/themes/original/royal-elephant.svg' },
  { id: 'thread', tag: 'SACRED', title: 'Mangal Sutra Thread', subtitle: 'A sacred thread, auspicious knot, and vermilion-gold details.', symbol: '🔔', image: '/themes/original/couple2.jpg' },
  { id: 'garland', tag: 'MARIGOLD', title: 'Floral Garland', subtitle: 'A marigold varmala, leafy strands, and a festive floral palette.', symbol: '🌸', image: '/themes/original/flowers.jpg' },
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
