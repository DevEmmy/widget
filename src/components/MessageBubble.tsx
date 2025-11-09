import type { Message } from '../types';
import { Profile, Cpu } from 'iconsax-react';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.sender === 'user';
  const isAI = message.sender === 'support' && message.supportType === 'ai';
  const formattedTime = new Date(message.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3 px-1 gap-2 items-end`}>
      {/* Avatar icon for support messages */}
      {!isUser && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isAI ? 'bg-indigo-100' : 'bg-gray-200'
        }`}>
          {isAI ? (
            <Cpu color="#4f46e5" className="w-5 h-5" variant="Bold" />
          ) : (
            <Profile color="#6b7280" className="w-5 h-5" variant="Bold" />
          )}
        </div>
      )}
      
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
          isUser
            ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-br-md'
            : 'bg-gray-50 text-gray-800 rounded-bl-md border border-gray-100'
        }`}
      >
        {/* Sender label for support messages */}
        {!isUser && (
          <div className="flex items-center gap-1.5 mb-1">
            {isAI ? (
              <>
                <Cpu color="#4f46e5" className="w-3 h-3" variant="Bold" />
                <span className="text-xs font-medium text-indigo-600">AI Assistant</span>
              </>
            ) : (
              <>
                <Profile color="#6b7280" className="w-3 h-3" variant="Bold" />
                <span className="text-xs font-medium text-gray-600">Support Agent</span>
              </>
            )}
          </div>
        )}
        
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
        <span
          className={`text-xs mt-1.5 block ${
            isUser ? 'text-indigo-100' : 'text-gray-400'
          }`}
        >
          {formattedTime}
        </span>
      </div>

      {/* Avatar icon for user messages */}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
          <Profile color="#ffffff" className="w-5 h-5" variant="Bold" />
        </div>
      )}
    </div>
  );
};

