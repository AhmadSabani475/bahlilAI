'use client';

import { Bot, User, Bookmark } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatMessageProps {
  message: Message;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export function ChatMessage({ message, isBookmarked, onToggleBookmark }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';
  const botAvatar = PlaceHolderImages.find((p) => p.id === 'bot-avatar');

  return (
    <div
      className={cn(
        'group flex items-start gap-4',
        !isAssistant && 'flex-row-reverse'
      )}
    >
      <Avatar className={cn('mt-1', isAssistant ? 'bg-primary/20' : 'bg-accent/20')}>
        {isAssistant && botAvatar && (
          <AvatarImage src={botAvatar.imageUrl} alt={botAvatar.description} data-ai-hint={botAvatar.imageHint} />
        )}
        <AvatarFallback className={cn('text-primary', isAssistant ? 'bg-primary/20' : 'bg-accent/20 text-accent-foreground')}>
          {isAssistant ? <Bot /> : <User />}
        </AvatarFallback>
      </Avatar>

      <div className={cn("relative rounded-lg px-4 py-3 max-w-[80%]", isAssistant ? "bg-card" : "bg-primary text-primary-foreground")}>
        <div className="prose prose-sm max-w-none text-current" dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />
        {isAssistant && (
            <Button
              size="icon"
              variant="ghost"
              className={cn(
                'absolute -top-3 h-7 w-7 rounded-full bg-card hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity',
                isBookmarked ? 'opacity-100' : 'opacity-0',
                isAssistant ? '-right-3' : '-left-3'
              )}
              onClick={onToggleBookmark}
            >
              <Bookmark
                className={cn(
                  'h-4 w-4 text-muted-foreground',
                  isBookmarked && 'fill-accent text-accent'
                )}
              />
              <span className="sr-only">Bookmark</span>
            </Button>
          )}
      </div>
    </div>
  );
}
