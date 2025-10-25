'use client';

import { useBookmarks } from '@/hooks/use-bookmarks';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bookmark, Trash2, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function BookmarksPage() {
  const { bookmarks, toggleBookmark, isLoaded } = useBookmarks();

  if (!isLoaded) {
    return (
        <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-4">
            {[...Array(3)].map((_, i) => (
                <Card key={i}>
                    <CardHeader className="flex flex-row items-center justify-between">
                         <div className="h-6 bg-muted rounded-md w-1/4 animate-pulse"></div>
                         <div className="h-8 w-8 bg-muted rounded-md animate-pulse"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="h-4 bg-muted rounded-md w-full animate-pulse mb-2"></div>
                        <div className="h-4 bg-muted rounded-md w-3/4 animate-pulse"></div>
                    </CardContent>
                </Card>
            ))}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full">
      {bookmarks.length === 0 ? (
        <Alert className="mt-10">
            <Bookmark className="h-4 w-4" />
            <AlertTitle>Belum Ada Markah</AlertTitle>
            <AlertDescription>
            Anda dapat menandai pesan penting dari AI di obrolan. Pesan tersebut akan muncul di sini untuk akses mudah.
            </AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((message) => (
            <Card key={message.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <span>Respon AI</span>
                </CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleBookmark(message)}
                  className="h-8 w-8"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                  <span className="sr-only">Hapus Markah</span>
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{message.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
