import type { User } from "../User"
import type { Permission } from "./Permission"

type Role = {
  role_id: number
  
  name: string
  description: string

  is_system_generated: boolean,
  created_at: string,
  updated_at: string,

  // Relationships
  users_count: number,
  permissions: Permission[],
  limited_users: User[],
}

export type { Role }
