'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Send, Bot, User, Loader2, PlusCircle } from 'lucide-react';
import { answerIndonesianQuestions } from '@/ai/flows/answer-indonesian-questions';
import { useBookmarks, type BookmarkedMessage } from '@/hooks/use-bookmarks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { ChatMessage } from '@/components/chat-message';
import { useChatHistory, type ChatSession } from '@/hooks/use-chat-history';
import { useSearchParams, useRouter } from 'next/navigation';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chatId = searchParams.get('id');
  
  const { getSession, saveSession, createNewSession } = useChatHistory();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(chatId);
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toggleBookmark, isBookmarked, isLoaded } = useBookmarks();
  
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const session = getSession(chatId);
    if (session) {
      setMessages(session.messages);
      setCurrentChatId(session.id);
    } else {
      setMessages([]);
      setCurrentChatId(null);
    }
  }, [chatId, getSession]);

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

    let newChatId = currentChatId;
    if (!newChatId) {
      const newSession = createNewSession(input);
      newChatId = newSession.id;
      setCurrentChatId(newChatId);
      router.push(`/chat?id=${newChatId}`);
    }

    const userMessage: Message = { id: crypto.randomUUID(), role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const { answer } = await answerIndonesianQuestions({ question: input });
      const assistantMessage: Message = { id: crypto.randomUUID(), role: 'assistant', content: answer };
      const finalMessages = [...updatedMessages, assistantMessage];
      setMessages(finalMessages);
      if (newChatId) {
        saveSession({
          id: newChatId,
          title: newChatId === currentChatId ? getSession(currentChatId)?.title || input : input,
          messages: finalMessages,
          timestamp: Date.now(),
        });
      }
    } catch (error) {
      console.error('Error getting answer:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Maaf, terjadi kesalahan. Silakan coba lagi.',
      };
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
       if (newChatId) {
        saveSession({
          id: newChatId,
          title: newChatId === currentChatId ? getSession(currentChatId)?.title || input : input,
          messages: finalMessages,
          timestamp: Date.now(),
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    router.push('/chat');
  };
  
  const botAvatar = PlaceHolderImages.find(p => p.id === 'bot-avatar');

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-4rem)] bg-background">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="max-w-4xl mx-auto w-full space-y-6">
          {messages.length === 0 && !isLoading && (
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
        <div className="relative max-w-4xl mx-auto">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2"
          >
             <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={handleNewChat}
              className="h-12 w-12"
            >
              <PlusCircle className="h-6 w-6" />
              <span className="sr-only">Obrolan Baru</span>
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ajukan pertanyaan tentang Indonesia..."
              className="pr-12 h-12 text-base flex-1"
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
    </div>
  );
}
