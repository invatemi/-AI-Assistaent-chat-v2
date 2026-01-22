import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface ChatState {
  messages: Message[];
  status: 'idle' | 'loading' | 'error';
  error: string | null;
}

const initialState: ChatState = {
  messages: [],
  status: 'idle',
  error: null,
};

export const sendMessageToAI = createAsyncThunk(
  'chat/sendMessageToAI',
  async (userMessage: string, { dispatch }) => {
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

const chatSlice = createSlice({
    name : 'chat',
    initialState,
    reducers : {
        addMessage: (state, action: PayloadAction<{ role: 'user' | 'assistant'; content: string }>) => {
        const now = Date.now();
        state.messages.push({
            id: now.toString(),
            role: action.payload.role,
            content: action.payload.content,
            timestamp: now,
        });
        },
        clearChat : (state) => {
            state.messages = []
        }
    },
    extraReducers : (builder) => {
        builder
        .addCase(sendMessageToAI.pending, (state) => {
            state.status = 'loading';
        })
        .addCase(sendMessageToAI.fulfilled, (state, action) => {
        const now = Date.now();
        state.messages.push({
            id: now.toString(),
            role: 'assistant',
            content: action.payload,
            timestamp: now,
        });
        state.status = 'idle'
        })
        .addCase(sendMessageToAI.rejected, (state, action) => {
            state.status = 'error';
            state.error = action.error.message || 'Ошибка при отправке сообщения';
        })
    }
})

export const { addMessage, clearChat } = chatSlice.actions;
export const chatReducer = chatSlice.reducer;