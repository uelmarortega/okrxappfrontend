import type { Badge } from "./Badge"
import type { Organization } from "./Organization"
import type { Stats } from "./Stats"
import type { User } from "./User"

type Performance = {
  badge: Badge
  organization: Organization
  session_history: []
  stats: Stats
  user: User
}

const defaultPerformance: Performance = {
  badge: {} as Badge,
  organization: {} as Organization,
  session_history: [],
  stats: {} as Stats,
  user: {} as User,
};


export type { Performance }
export { defaultPerformance };