import React from 'react';

export const TypingIndicator: React.FC = () => {
    return (
        <div className="flex items-start gap-3 justify-start">
             <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                M
            </div>
            <div className="px-4 py-3 rounded-2xl max-w-md md:max-w-lg lg:max-w-2xl bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none flex items-center space-x-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
        </div>
    );
}
