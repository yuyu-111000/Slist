/**
 * Shared navigation configuration for desktop sidebar and mobile bottom nav.
 * Defines the four primary entry points: Today, Plan, Projects, Review.
 */

import { TODAY_TAG } from '../features/tag/tag.const';
import { T } from '../t.const';

export type NavEntryId = 'today' | 'plan' | 'projects' | 'review';

export interface NavEntry {
  id: NavEntryId;
  label: string;
  icon: string;
  svgIcon?: string;
  route: string;
  featureConfigKey?: string;
}

/**
 * Four primary navigation entries.
 * Desktop sidebar and mobile bottom nav both derive from this list.
 */
export const PRIMARY_NAV_ENTRIES: NavEntry[] = [
  {
    id: 'today',
    label: T.MH.TODAY,
    icon: 'wb_sunny',
    route: `/tag/${TODAY_TAG.id}/tasks`,
  },
  {
    id: 'plan',
    label: T.MH.PLAN,
    icon: 'edit_calendar',
    route: '/plan',
  },
  {
    id: 'projects',
    label: T.MH.PROJECTS,
    icon: 'folder',
    route: '/projects',
  },
  {
    id: 'review',
    label: T.MH.REVIEW,
    icon: 'analytics',
    route: '/review',
  },
];

/**
 * Get nav entry by ID.
 */
export function getNavEntry(id: NavEntryId): NavEntry | undefined {
  return PRIMARY_NAV_ENTRIES.find((entry) => entry.id === id);
}
