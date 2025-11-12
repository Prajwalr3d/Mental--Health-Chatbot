import React from 'react';
import { ChatMessage, MessageRole } from '../types';

interface ChatMessageProps {
  message: ChatMessage;
}

const BotIcon = () => (
    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
        M
    </div>
);

const UserIcon = () => (
    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
        Y
    </div>
);

export const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  const messageContainerClasses = `flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`;
  const messageBubbleClasses = `px-4 py-3 rounded-2xl max-w-md md:max-w-lg lg:max-w-2xl break-words ${
    isUser
      ? 'bg-blue-500 text-white rounded-br-none'
      : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
  }`;

  return (
    <div className={messageContainerClasses}>
      {!isUser && <BotIcon />}
      <div className={messageBubbleClasses}>
        <p className="text-sm">{message.text}</p>
      </div>
      {isUser && <UserIcon />}
    </div>
  );
};
