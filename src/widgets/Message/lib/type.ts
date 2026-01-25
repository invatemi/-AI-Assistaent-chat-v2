export interface IMessageProps {
  message : {
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
  },
  theme? : 'light' | 'dark'
}