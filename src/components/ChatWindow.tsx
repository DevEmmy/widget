import { useEffect, useState } from 'react';
import type { Message } from '../types';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { Messages1, CloseCircle } from 'iconsax-react';

interface ChatWindowProps {
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (content: string) => void;
  onClose: () => void;
  companyName?: string;
}

export const ChatWindow = ({
  messages,
  isTyping,
  onSendMessage,
  onClose,
  companyName = 'Support Chat',
}: ChatWindowProps) => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    // Prevent body scroll when chat window is open
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    
    // Handle visual viewport changes (keyboard appearance)
    const handleResize = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const visualViewport = (window as any).visualViewport as VisualViewport | undefined;
      if (visualViewport) {
        const viewportHeight = visualViewport.height;
        const windowHeight = window.innerHeight;
        const heightDifference = windowHeight - viewportHeight;
        setKeyboardHeight(heightDifference > 50 ? heightDifference : 0);
      }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const visualViewport = (window as any).visualViewport as VisualViewport | undefined;
    if (visualViewport) {
      visualViewport.addEventListener('resize', handleResize);
      handleResize(); // Initial check
    }
    
    return () => {
      document.body.style.overflow = originalStyle;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const visualViewport = (window as any).visualViewport as VisualViewport | undefined;
      if (visualViewport) {
        visualViewport.removeEventListener('resize', handleResize);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-white flex flex-col z-50 animate-in overflow-hidden chat-window">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-5 py-4 flex justify-between items-center flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Messages1 color="#ffffff" className="h-5 w-5" variant="Bold" />
          </div>
          <div>
            <h3 className="font-semibold text-base">{companyName}</h3>
            <p className="text-xs text-indigo-100 font-normal">We're here to help</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white/90 hover:text-white hover:bg-white/20 rounded-full p-1.5 transition-all duration-200"
          aria-label="Close chat"
        >
          <CloseCircle color="#ffffff" className="h-5 w-5" variant="Bold" />
        </button>
      </div>

      {/* Messages - scrollable area */}
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: keyboardHeight > 0 ? `${keyboardHeight}px` : '0' }}>
        <MessageList messages={messages} isTyping={isTyping} />
      </div>

      {/* Input and Footer - fixed at bottom, above keyboard */}
      <div 
        className="flex-shrink-0 bg-white fixed left-0 right-0 transition-all duration-200"
        style={{ bottom: keyboardHeight > 0 ? `${keyboardHeight}px` : '0' }}
      >
        <MessageInput onSendMessage={onSendMessage} disabled={isTyping} />
        <div className="border-t border-gray-100 px-4 py-2 bg-gray-50/50">
          <p className="text-xs text-gray-400 text-center">
            Powered by <span className="font-semibold text-indigo-600">Ventrr</span>
          </p>
        </div>
      </div>
    </div>
  );
};

