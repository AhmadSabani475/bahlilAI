'use client';

import Link from 'next/link';
import { useChatHistory } from '@/hooks/use-chat-history';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, History, MessageSquare } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function HistoryPage() {
  const { sessions, deleteSession, isLoaded } = useChatHistory();

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isLoaded) {
    return (
      <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-2">
                <div className="h-6 bg-muted rounded-md w-1/2 animate-pulse"></div>
                <div className="h-4 bg-muted rounded-md w-1/4 animate-pulse"></div>
              </div>
              <div className="h-8 w-8 bg-muted rounded-full animate-pulse"></div>
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full">
      {sessions.length === 0 ? (
        <Alert className="mt-10">
          <History className="h-4 w-4" />
          <AlertTitle>Belum Ada Riwayat Obrolan</AlertTitle>
          <AlertDescription>
            Mulai percakapan di halaman Obrolan dan riwayat Anda akan muncul di sini.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-4">
          {sessions.map((session) => (
            <Card key={session.id}>
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <Link href={`/chat?id=${session.id}`} className="flex-1 overflow-hidden">
                        <CardTitle className="truncate hover:underline">{session.title}</CardTitle>
                        <CardDescription>{formatDate(session.timestamp)}</CardDescription>
                    </Link>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 flex-shrink-0"
                                >
                                <Trash2 className="h-4 w-4 text-destructive" />
                                <span className="sr-only">Hapus Obrolan</span>
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Tindakan ini tidak dapat diurungkan. Ini akan menghapus riwayat obrolan secara permanen.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deleteSession(session.id)} className="bg-destructive hover:bg-destructive/90">Hapus</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
