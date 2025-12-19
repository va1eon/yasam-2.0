import { create } from 'zustand'

type AuthUIState = {
  // Login page
  isSignUp: boolean
  setIsSignUp: (value: boolean) => void
  toggleMode: () => void
  
  // Auth form data
  email: string
  password: string
  fullName: string
  setEmail: (email: string) => void
  setPassword: (password: string) => void
  setFullName: (fullName: string) => void
  resetForm: () => void
}

export const useAuthUIStore = create<AuthUIState>(set => ({
  isSignUp: false,
  setIsSignUp: value => set({ isSignUp: value }),
  toggleMode: () => set(state => ({ isSignUp: !state.isSignUp })),
  
  email: '',
  password: '',
  fullName: '',
  setEmail: email => set({ email }),
  setPassword: password => set({ password }),
  setFullName: fullName => set({ fullName }),
  resetForm: () => set({ email: '', password: '', fullName: '' })
}))
