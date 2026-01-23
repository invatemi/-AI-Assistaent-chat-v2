// src/app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { chatReducer } from '@/feature/ChatInput/model';
import { useDispatch } from 'react-redux';

let saveTimeout: ReturnType<typeof setTimeout> | null = null;

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
});

store.subscribe(() => {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const state = store.getState().chat;
    try {
      localStorage.setItem('chats', JSON.stringify(state.chats));
      localStorage.setItem('chatList', JSON.stringify(state.chatList));
      localStorage.setItem('activeChatId', JSON.stringify(state.activeChatId));
    } catch (error) {
      console.warn('Не удалось сохранить в localStorage', error);
    }
  }, 300);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();