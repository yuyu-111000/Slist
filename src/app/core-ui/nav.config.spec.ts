import { PRIMARY_NAV_ENTRIES, getNavEntry } from './nav.config';

describe('shared navigation config', () => {
  it('defines the four primary destinations in order', () => {
    expect(PRIMARY_NAV_ENTRIES.map((entry) => entry.id)).toEqual([
      'today',
      'plan',
      'projects',
      'review',
    ]);
  });

  it('returns a destination by id', () => {
    expect(getNavEntry('plan')?.route).toBe('/plan');
  });

  it('uses unique routes and ids', () => {
    expect(new Set(PRIMARY_NAV_ENTRIES.map((entry) => entry.id)).size).toBe(4);
    expect(new Set(PRIMARY_NAV_ENTRIES.map((entry) => entry.route)).size).toBe(4);
  });
});
