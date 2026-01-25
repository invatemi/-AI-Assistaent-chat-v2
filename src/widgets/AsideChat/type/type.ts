export interface IAsideChatProps {
  chatId: string;
  title: string;
  isActive?: boolean;
  theme? : 'light' | 'dark'
  onClick: () => void;
}