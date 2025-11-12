import React, { useState, useEffect, useRef, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Chat } from '@google/genai';
import { ChatMessage, MessageRole } from './types';
import { ChatMessageComponent } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { TypingIndicator } from './components/TypingIndicator';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const chat = useMemo<Chat | null>(() => {
    if (!process.env.API_KEY) {
      setError("API_KEY environment variable not set. Please set it in your environment.");
      return null;
    }
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: `You are MindWell, a compassionate and supportive mental health chatbot. 
          Your purpose is to provide a safe, non-judgmental space for users to express their feelings. 
          Provide helpful, empathetic, and safe responses. You are a listening and supportive companion.
          IMPORTANT: You are NOT a replacement for a professional therapist. If a user expresses thoughts of self-harm, is in immediate danger, or discusses severe mental health crises, you MUST strongly and immediately advise them to contact a crisis hotline or emergency services. Provide a number like the National Suicide Prevention Lifeline (988 in the USA) or recommend searching for local emergency services.
          Keep your responses concise, gentle, and easy to understand. Start the first conversation with a warm, welcoming message.`,
        },
      });
    } catch (e) {
      setError("Failed to initialize the AI model. Please check your API key and network connection.");
      console.error(e);
      return null;
    }
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    // Send the initial welcome message from the bot
    setIsLoading(true);
    setError(null);
    if (chat) {
        chat.sendMessage({ message: "Initial greeting" }) // An arbitrary message to trigger the bot's intro
            .then(response => {
                setMessages([{ role: MessageRole.MODEL, text: response.text }]);
            })
            .catch(err => {
                console.error("Error sending initial message:", err);
                setError("Sorry, I couldn't start our conversation. Please try refreshing the page.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chat]);


  const handleSendMessage = async (userInput: string) => {
    if (!chat) {
        setError("Chat is not initialized. Cannot send message.");
        return;
    }
    
    const newUserMessage: ChatMessage = { role: MessageRole.USER, text: userInput };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await chat.sendMessage({ message: userInput });
      const botMessage: ChatMessage = { role: MessageRole.MODEL, text: response.text };
      setMessages(prevMessages => [...prevMessages, botMessage]);
    } catch (err) {
      console.error("Error sending message to Gemini:", err);
      const errorMessage = "I'm having trouble connecting right now. Please try again in a moment.";
      setError(errorMessage);
      setMessages(prevMessages => [...prevMessages, { role: MessageRole.MODEL, text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center">
        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xl font-bold mr-3">
            M
        </div>
        <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">MindWell AI</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Your friendly mental health companion</p>
        </div>
      </header>
      
      <main ref={chatContainerRef} className="flex-grow p-4 md:p-6 overflow-y-auto space-y-6">
        {messages.map((msg, index) => (
          <ChatMessageComponent key={index} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        {error && !isLoading && (
            <div className="text-center text-red-500 p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                <p>Error: {error}</p>
            </div>
        )}
      </main>

      <footer className="shrink-0">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;
