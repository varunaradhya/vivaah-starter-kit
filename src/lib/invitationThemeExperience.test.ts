import { INVITATION_THEMES } from '@/lib/invitationThemes';
import { getThemeExperienceCopy, INVITATION_LANGUAGES } from '@/lib/invitationThemeExperience';

describe('invitation theme experience copy', () => {
  it('provides localized opening and scroll copy for all six themes', () => {
    for (const language of INVITATION_LANGUAGES) {
      for (const theme of INVITATION_THEMES) {
        const experience = getThemeExperienceCopy(theme.id, language);
        expect(experience.action).toBeTruthy();
        expect(experience.opening).toBeTruthy();
        expect(experience.scrollCue).toBeTruthy();
        expect(experience.union).toBeTruthy();
        expect(experience.bellHelp).toBeTruthy();
      }
    }
  });

  it('keeps the English rituals and scroll stories distinct by theme', () => {
    const actions = INVITATION_THEMES.map(({ id }) => getThemeExperienceCopy(id, 'English').action);
    const cues = INVITATION_THEMES.map(({ id }) => getThemeExperienceCopy(id, 'English').scrollCue);
    expect(new Set(actions).size).toBe(INVITATION_THEMES.length);
    expect(new Set(cues).size).toBe(INVITATION_THEMES.length);
  });

  it('falls back to English for unknown languages', () => {
    expect(getThemeExperienceCopy('diya', 'Unsupported'))
      .toEqual(getThemeExperienceCopy('diya', 'English'));
  });
});
