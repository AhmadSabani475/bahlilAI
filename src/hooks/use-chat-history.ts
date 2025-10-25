'use client';
import { useState, useEffect, useCallback } from 'react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  timestamp: number;
}

const CHAT_HISTORY_STORAGE_KEY = 'bahlil-ai-chat-history';

export const useChatHistory = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const items = window.localStorage.getItem(CHAT_HISTORY_STORAGE_KEY);
      if (items) {
        setSessions(JSON.parse(items));
      }
    } catch (error) {
      console.error('Failed to load chat history from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const saveToLocalStorage = (newSessions: ChatSession[]) => {
    try {
      const sortedSessions = newSessions.sort((a, b) => b.timestamp - a.timestamp);
      setSessions(sortedSessions);
      window.localStorage.setItem(CHAT_HISTORY_STORAGE_KEY, JSON.stringify(sortedSessions));
    } catch (error) {
      console.error('Failed to save chat history to localStorage', error);
    }
  };

  const getSession = useCallback((sessionId: string | null): ChatSession | undefined => {
    if (!sessionId) return undefined;
    return sessions.find((s) => s.id === sessionId);
  }, [sessions]);

  const saveSession = useCallback((session: ChatSession) => {
    const existingIndex = sessions.findIndex((s) => s.id === session.id);
    let newSessions;
    if (existingIndex !== -1) {
      newSessions = [...sessions];
      newSessions[existingIndex] = session;
    } else {
      newSessions = [session, ...sessions];
    }
    saveToLocalStorage(newSessions);
  }, [sessions]);
  
  const createNewSession = useCallback((firstMessageContent: string): ChatSession => {
    const newSession: ChatSession = {
      id: crypto.randomUUID(),
      title: firstMessageContent.substring(0, 40) + (firstMessageContent.length > 40 ? '...' : ''),
      messages: [],
      timestamp: Date.now(),
    };
    // Don't save it yet, wait for the first message exchange
    return newSession;
  }, []);

  const deleteSession = useCallback((sessionId: string) => {
    const newSessions = sessions.filter(s => s.id !== sessionId);
    saveToLocalStorage(newSessions);
  }, [sessions]);


  return { sessions, isLoaded, getSession, saveSession, createNewSession, deleteSession };
};
