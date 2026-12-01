import { getInvitationTheme, INVITATION_THEMES, normalizeThemeId } from './invitationThemes';

describe('invitation theme catalog', () => {
  it('contains the six selectable themes and resolves each to the same preview theme', () => {
    expect(INVITATION_THEMES.map(({ id }) => id)).toEqual([
      'jaipur', 'diya', 'lotus', 'elephant', 'thread', 'garland',
    ]);
    for (const theme of INVITATION_THEMES) {
      expect(normalizeThemeId(theme.id)).toBe(theme.id);
      expect(getInvitationTheme(theme.id).id).toBe(theme.id);
    }
  });

  it('keeps older saved theme names mapped to a valid current theme', () => {
    expect(normalizeThemeId('royal-palace')).toBe('jaipur');
    expect(normalizeThemeId('midnight diya')).toBe('diya');
    expect(normalizeThemeId('not-a-theme')).toBe('elephant');
    expect(normalizeThemeId(null)).toBe('elephant');
  });
});
