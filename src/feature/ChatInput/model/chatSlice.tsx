import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '@/app/store';

// ===== ТИПЫ =====
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  createdAt: number;
}

export interface ChatState {
  chats: Record<string, Message[]>;
  chatList: Chat[];
  activeChatId: string | null;
  status: 'idle' | 'loading' | 'error';
  error: string | null;
}

// ===== ЗАГРУЗКА ИЗ LOCALSTORAGE =====
const loadFromLocalStorage = (): Omit<ChatState, 'status' | 'error'> => {
  try {
    const chats = localStorage.getItem('chats');
    const chatList = localStorage.getItem('chatList');
    const activeChatId = localStorage.getItem('activeChatId');

    return {
      chats: chats ? JSON.parse(chats) : {},
      chatList: chatList ? JSON.parse(chatList) : [],
      activeChatId: activeChatId || null,
    };
  } catch (e) {
    console.warn('Ошибка загрузки из localStorage', e);
    return {
      chats: {},
      chatList: [],
      activeChatId: null,
    };
  }
};

// ===== INITIAL STATE =====
const initialState: ChatState = {
  ...loadFromLocalStorage(),
  status: 'idle',
  error: null,
};

// ===== ASYNC THUNK =====
export const sendMessageToAI = createAsyncThunk(
  'chat/sendMessageToAI',
  async (userMessage: string, { dispatch, getState }) => {
    const state = getState() as RootState;

    if (!state.chat.activeChatId) {
      const title = userMessage.substring(0, 30) + (userMessage.length > 30 ? '...' : '');
      dispatch(createChat({ title }));
    }

    dispatch(addMessage({ role: 'user', content: userMessage }));

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'phi3',
        prompt: userMessage,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error('Ошибка при обращении к Ollama');
    }

    const data = await response.json();
    return data.response;
  }
);

// ===== SLICE =====
const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    createChat: (state, action: PayloadAction<{ title: string }>) => {
      const newChatId = Date.now().toString();
      const newChat: Chat = {
        id: newChatId,
        title: action.payload.title,
        createdAt: Date.now(),
      };

      state.chats[newChatId] = [];
      state.chatList.unshift(newChat);
      state.activeChatId = newChatId;
    },

    deleteChat: (state, action: PayloadAction<string>) => {
      const chatId = action.payload;
      delete state.chats[chatId];
      state.chatList = state.chatList.filter((chat) => chat.id !== chatId);

      if (state.activeChatId === chatId) {
        state.activeChatId = state.chatList.length > 0 ? state.chatList[0].id : null;
      }
    },

    setActiveChat: (state, action: PayloadAction<string>) => {
      state.activeChatId = action.payload;
    },

    addMessage: (state, action: PayloadAction<{ role: 'user' | 'assistant'; content: string }>) => {
      if (!state.activeChatId) return;

      const now = Date.now();
      const message: Message = {
        id: now.toString(),
        role: action.payload.role,
        content: action.payload.content,
        timestamp: now,
      };

      state.chats[state.activeChatId].push(message);

      const chat = state.chatList.find((c) => c.id === state.activeChatId);
      if (chat && chat.title === 'Новый чат' && action.payload.role === 'user') {
        chat.title = action.payload.content.substring(0, 30) + (action.payload.content.length > 30 ? '...' : '');
      }
    },

    clearChat: (state) => {
      if (!state.activeChatId) return;
      state.chats[state.activeChatId] = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessageToAI.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(sendMessageToAI.fulfilled, (state, action) => {
        if (!state.activeChatId) return;

        const now = Date.now();
        state.chats[state.activeChatId].push({
          id: now.toString(),
          role: 'assistant',
          content: action.payload,
          timestamp: now,
        });
        state.status = 'idle';
      })
      .addCase(sendMessageToAI.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message || 'Ошибка при отправке сообщения';
      });
  },
});

// ===== ЭКСПОРТ =====
export const { addMessage, clearChat, createChat, deleteChat, setActiveChat } = chatSlice.actions;
export const chatReducer = chatSlice.reducer;