import { create } from 'zustand'

type UserMenuUIState = {
  isOpen: boolean
  setIsOpen: (value: boolean) => void
  toggle: () => void
  close: () => void
}

export const useUserMenuUIStore = create<UserMenuUIState>(set => ({
  isOpen: false,
  setIsOpen: value => set({ isOpen: value }),
  toggle: () => set(state => ({ isOpen: !state.isOpen })),
  close: () => set({ isOpen: false })
}))
