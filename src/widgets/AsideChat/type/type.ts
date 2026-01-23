export interface IAsideChat {
  chatId: string;
  title: string;
  isActive?: boolean;
  onClick: () => void;
}