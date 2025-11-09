import { useState, useRef, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Send2 } from 'iconsax-react';

interface MessageInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
}

export const MessageInput = ({ onSendMessage, disabled = false }: MessageInputProps) => {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const inputElement = inputRef.current;
    if (!inputElement) return;

    const preventPageScroll = (e: TouchEvent) => {
      // Prevent any touch events from causing page scroll
      e.stopPropagation();
    };

    inputElement.addEventListener('touchstart', preventPageScroll, { passive: false });
    inputElement.addEventListener('touchmove', preventPageScroll, { passive: false });

    return () => {
      inputElement.removeEventListener('touchstart', preventPageScroll);
      inputElement.removeEventListener('touchmove', preventPageScroll);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-gray-100 p-4 bg-white">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          disabled={disabled}
          className="flex-1 px-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 disabled:bg-gray-50 disabled:cursor-not-allowed text-sm transition-all"
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-full hover:from-indigo-700 hover:to-indigo-800 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed transition-all duration-200 font-medium text-sm shadow-sm hover:shadow-md disabled:shadow-none flex items-center justify-center"
        >
          <Send2 color="#ffffff" className="h-5 w-5" variant="Bold" />
        </button>
      </div>
    </form>
  );
};

