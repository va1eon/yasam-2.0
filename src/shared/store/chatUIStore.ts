import { create } from 'zustand'

type ChatUIState = {
  draft: string
  setDraft: (v: string) => void
}

export const useChatUIStore = create<ChatUIState>(set => ({
  draft: '',
  setDraft: draft => set({draft})
}))