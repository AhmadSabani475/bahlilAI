'use client';
import { useState, useEffect, useCallback } from 'react';

export interface BookmarkedMessage {
  id: string;
  role: 'assistant';
  content: string;
}

const BOOKMARKS_STORAGE_KEY = 'bahlil-ai-bookmarks';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState<BookmarkedMessage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const items = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (items) {
        setBookmarks(JSON.parse(items));
      }
    } catch (error) {
      console.error('Failed to load bookmarks from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const saveBookmarks = (newBookmarks: BookmarkedMessage[]) => {
    try {
      setBookmarks(newBookmarks);
      window.localStorage.setItem(
        BOOKMARKS_STORAGE_KEY,
        JSON.stringify(newBookmarks)
      );
    } catch (error) {
      console.error('Failed to save bookmarks to localStorage', error);
    }
  };
  
  const isBookmarked = useCallback(
    (messageId: string) => {
      return bookmarks.some((b) => b.id === messageId);
    },
    [bookmarks]
  );

  const addBookmark = useCallback(
    (message: BookmarkedMessage) => {
      if (!isBookmarked(message.id)) {
        saveBookmarks([...bookmarks, message]);
      }
    },
    [bookmarks, isBookmarked]
  );

  const removeBookmark = useCallback(
    (messageId: string) => {
      saveBookmarks(bookmarks.filter((b) => b.id !== messageId));
    },
    [bookmarks]
  );

  const toggleBookmark = useCallback((message: BookmarkedMessage) => {
    if (isBookmarked(message.id)) {
        removeBookmark(message.id);
    } else {
        addBookmark(message);
    }
  }, [addBookmark, removeBookmark, isBookmarked]);


  return { bookmarks, toggleBookmark, isBookmarked, isLoaded };
};
