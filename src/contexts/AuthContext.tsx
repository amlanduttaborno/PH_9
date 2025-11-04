import { useState } from 'react'
import type { ReactNode } from 'react'
import type { User } from '../types'
import { auth, googleProvider, enabled as firebaseEnabled } from '../firebase/firebase.config'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile as fbUpdateProfile,
} from 'firebase/auth'
import { AuthContext, type AuthContextValue } from './authInternal'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  // If Firebase is configured, use it. Otherwise fall back to the in-memory stub.
  const login = async (email: string, password?: string) => {
    if (firebaseEnabled && auth) {
      // use Firebase email/password sign in
      await signInWithEmailAndPassword(auth, email, password || '')
      const u = auth.currentUser
      setUser({ displayName: u?.displayName || u?.email?.split('@')[0], email: u?.email || email, photoURL: u?.photoURL || '' })
      return
    }

    // stub
    setUser({ displayName: email.split('@')[0], email, photoURL: '' })
  }

  const signup = async (name: string, email: string, photoURL?: string, password?: string) => {
    if (firebaseEnabled && auth) {
      await createUserWithEmailAndPassword(auth, email, password || '')
      if (auth.currentUser) {
        await fbUpdateProfile(auth.currentUser, { displayName: name, photoURL: photoURL || '' })
        const u = auth.currentUser
        setUser({ displayName: u.displayName || name, email: u.email || email, photoURL: u.photoURL || photoURL || '' })
      }
      return
    }

    setUser({ displayName: name, email, photoURL: photoURL || '' })
  }

  const logout = async () => {
    if (firebaseEnabled && auth) {
      await signOut(auth)
      setUser(null)
      return
    }
    setUser(null)
  }

  const googleSignIn = async () => {
    if (firebaseEnabled && auth && googleProvider) {
      await signInWithPopup(auth, googleProvider)
      const u = auth.currentUser
      setUser({ displayName: u?.displayName || 'Google User', email: u?.email || 'unknown', photoURL: u?.photoURL || '' })
      return
    }
    setUser({ displayName: 'Google User', email: 'google.user@example.com', photoURL: '' })
  }

  const resetPassword = async (email: string) => {
    if (firebaseEnabled && auth) {
      await sendPasswordResetEmail(auth, email)
    }
    // noop for stub otherwise
  }

  const updateProfile = async (data: Partial<User>) => {
    if (firebaseEnabled && auth && auth.currentUser) {
      await fbUpdateProfile(auth.currentUser, { displayName: data.displayName, photoURL: data.photoURL })
      const u = auth.currentUser
      setUser({ displayName: u.displayName || data.displayName, email: u.email || '', photoURL: u.photoURL || data.photoURL || '' })
      return
    }
    setUser((prev: User | null) => ({ ...(prev || {}), ...data }))
  }

  const value: AuthContextValue = { user, login, signup, logout, googleSignIn, updateProfile, resetPassword }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

