'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { answerIndonesianQuestions } from '@/ai/flows/answer-indonesian-questions';
import { useBookmarks, type BookmarkedMessage } from '@/hooks/use-bookmarks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { ChatMessage } from '@/components/chat-message';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toggleBookmark, isBookmarked, isLoaded } = useBookmarks();
  
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { answer } = await answerIndonesianQuestions({ question: input });
      const assistantMessage: Message = { id: crypto.randomUUID(), role: 'assistant', content: answer };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error getting answer:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Maaf, terjadi kesalahan. Silakan coba lagi.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const botAvatar = PlaceHolderImages.find(p => p.id === 'bot-avatar');

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-4rem)] bg-background">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="max-w-4xl mx-auto w-full space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground pt-20">
              <Avatar className="w-24 h-24 mb-4">
                  {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt={botAvatar.description} data-ai-hint={botAvatar.imageHint} />}
                  <AvatarFallback>
                      <Bot className="w-12 h-12" />
                  </AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-semibold">Selamat Datang di Bahlil AI</h2>
              <p className="mt-2">Tanyakan apa saja tentang Indonesia!</p>
            </div>
          )}
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isBookmarked={isLoaded && isBookmarked(message.id)}
              onToggleBookmark={() => toggleBookmark(message as BookmarkedMessage)}
            />
          ))}
          {isLoading && (
            <div className="flex items-start gap-4">
              <Avatar>
                {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt={botAvatar.description} data-ai-hint={botAvatar.imageHint} />}
                <AvatarFallback>
                  <Bot />
                </AvatarFallback>
              </Avatar>
              <div className="flex items-center space-x-2 pt-2">
                 <Loader2 className="h-5 w-5 animate-spin text-primary" />
                 <span className="text-sm text-muted-foreground">Bahlil AI sedang berpikir...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-background p-4">
        <form
          onSubmit={handleSendMessage}
          className="relative max-w-4xl mx-auto"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ajukan pertanyaan tentang Indonesia..."
            className="pr-12 h-12 text-base"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9"
            disabled={isLoading || !input.trim()}
          >
            <Send className="h-5 w-5" />
            <span className="sr-only">Kirim</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
