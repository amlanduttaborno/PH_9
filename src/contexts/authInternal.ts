import { createContext } from 'react'
import type { User } from '../types'

export type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, photoURL?: string, password?: string) => Promise<void>
  resetPassword?: (email: string) => Promise<void>
  logout: () => Promise<void>
  googleSignIn: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
