export type UserRole = 'student' | 'teacher' | 'admin'

export type User = {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  role: UserRole
  created_at: string
}

export type AuthUser = {
  id: string
  email: string
}
