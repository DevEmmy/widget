import { useState, useEffect } from 'react';
import type { Message } from '../types';
import { ChatButton } from './ChatButton';
import { ChatWindow } from './ChatWindow';

const STORAGE_KEY = 'support_chat_history';

// Default welcome messages
const DEFAULT_MESSAGES: Message[] = [
  {
    id: 'welcome-1',
    sender: 'support',
    content: '👋 Hi! How can we help you today?',
    timestamp: new Date(),
    supportType: 'ai',
  },
  {
    id: 'welcome-2',
    sender: 'support',
    content: 'Our team typically replies within a few minutes.',
    timestamp: new Date(Date.now() + 1000),
    supportType: 'ai',
  },
];

// Canned responses for dummy AI
const CANNED_RESPONSES = [
  "Thanks for reaching out! Can you tell me more about your issue?",
  "Sure! Let me check that for you.",
  "I understand your concern. Let me help you with that.",
  "You can reach our support via email at support@example.com if needed.",
  "That's a great question! Let me find the best solution for you.",
  "I'm here to help! Could you provide a bit more detail?",
  "Absolutely! I can assist you with that.",
  "Thanks for your patience. Let me look into this for you.",
];

interface SupportWidgetProps {
  companyName?: string;
}

export const SupportWidget = ({ companyName }: SupportWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Load messages from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem(STORAGE_KEY);
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        const messagesWithDates = parsed.map((msg: Omit<Message, 'timestamp'> & { timestamp: string }) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
        setMessages(messagesWithDates);
      } catch (error) {
        console.error('Failed to load chat history:', error);
        setMessages(DEFAULT_MESSAGES);
      }
    } else {
      setMessages(DEFAULT_MESSAGES);
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const getRandomResponse = (): string => {
    return CANNED_RESPONSES[Math.floor(Math.random() * CANNED_RESPONSES.length)];
  };

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response after 2 seconds
    // Randomly choose between AI and human support (70% AI, 30% human for demo)
    const isAIResponse = Math.random() > 0.3;
    setTimeout(() => {
      const supportMessage: Message = {
        id: `support-${Date.now()}`,
        sender: 'support',
        content: getRandomResponse(),
        timestamp: new Date(),
        supportType: isAIResponse ? 'ai' : 'human',
      };

      setMessages((prev) => [...prev, supportMessage]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <>
      <ChatButton onClick={() => setIsOpen(true)} isOpen={isOpen} />
      {isOpen && (
        <ChatWindow
          messages={messages}
          isTyping={isTyping}
          onSendMessage={handleSendMessage}
          onClose={() => setIsOpen(false)}
          companyName={companyName}
        />
      )}
    </>
  );
};

