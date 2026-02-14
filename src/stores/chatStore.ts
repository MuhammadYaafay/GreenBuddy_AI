import { create } from 'zustand';
import type { ChatMessage } from '@/src/features/assistant/data/chatMessages.mock';
import { chatMessagesData } from '@/src/features/assistant/data/chatMessages.mock';

interface ChatStore {
  messages: ChatMessage[];
  addMessage: (message: Omit<ChatMessage, 'id'>) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: chatMessagesData,

  addMessage: (message) => {
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          id: Date.now().toString(),
        } as ChatMessage,
      ],
    }));
  },

  clearMessages: () => {
    set({ messages: [] });
  },
}));
