import { create } from 'zustand'

type ProfileUIState = {
  // Editing mode
  isEditing: boolean
  setIsEditing: (value: boolean) => void
  toggleEditing: () => void
  
  // Form data
  fullName: string
  setFullName: (name: string) => void
  
  // Password change
  showPasswordForm: boolean
  newPassword: string
  confirmPassword: string
  setShowPasswordForm: (value: boolean) => void
  setNewPassword: (password: string) => void
  setConfirmPassword: (password: string) => void
  resetPasswordForm: () => void
  
  // Avatar
  avatarFile: File | null
  avatarPreview: string | null
  setAvatarFile: (file: File | null) => void
  setAvatarPreview: (preview: string | null) => void
  resetAvatar: () => void
  
  // Reset all
  resetAll: () => void
}

export const useProfileUIStore = create<ProfileUIState>(set => ({
  isEditing: false,
  setIsEditing: value => set({ isEditing: value }),
  toggleEditing: () => set(state => ({ isEditing: !state.isEditing })),
  
  fullName: '',
  setFullName: name => set({ fullName: name }),
  
  showPasswordForm: false,
  newPassword: '',
  confirmPassword: '',
  setShowPasswordForm: value => set({ showPasswordForm: value }),
  setNewPassword: password => set({ newPassword: password }),
  setConfirmPassword: password => set({ confirmPassword: password }),
  resetPasswordForm: () => set({ 
    showPasswordForm: false, 
    newPassword: '', 
    confirmPassword: '' 
  }),
  
  avatarFile: null,
  avatarPreview: null,
  setAvatarFile: file => set({ avatarFile: file }),
  setAvatarPreview: preview => set({ avatarPreview: preview }),
  resetAvatar: () => set({ avatarFile: null, avatarPreview: null }),
  
  resetAll: () => set({
    isEditing: false,
    fullName: '',
    showPasswordForm: false,
    newPassword: '',
    confirmPassword: '',
    avatarFile: null,
    avatarPreview: null
  })
}))
