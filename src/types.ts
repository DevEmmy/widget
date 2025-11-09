export type MessageSender = 'user' | 'support';
export type SupportType = 'ai' | 'human';

export interface Message {
  id: string;
  sender: MessageSender;
  content: string;
  timestamp: Date;
  supportType?: SupportType; // Only relevant when sender is 'support'
}

