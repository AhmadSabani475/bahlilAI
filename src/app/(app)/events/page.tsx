'use client';

import { useState, type FormEvent } from 'react';
import { summarizeCurrentEvents } from '@/ai/flows/summarize-current-events';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot } from 'lucide-react';

export default function EventsPage() {
  const [query, setQuery] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsLoading(true);
    setSummary('');
    setError(null);

    try {
      const result = await summarizeCurrentEvents({ query });
      setSummary(result.summary);
    } catch (err) {
      console.error('Error summarizing events:', err);
      setError('Gagal membuat ringkasan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full">
      <Card>
        <CardHeader>
          <CardTitle>Perangkum Peristiwa Terkini</CardTitle>
          <CardDescription>
            Masukkan topik atau pertanyaan tentang peristiwa terkini di Indonesia untuk mendapatkan ringkasan singkat.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSummarize}>
          <CardContent>
            <Textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="cth., 'Apa saja proyek infrastruktur terbaru di Jakarta?'"
              rows={4}
              disabled={isLoading}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading || !query.trim()}>
              {isLoading ? 'Membuat...' : 'Buat Ringkasan'}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {error && (
         <Alert variant="destructive" className="mt-6">
            <AlertTitle>Kesalahan</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && (
        <Card className="mt-6">
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      )}

      {summary && !isLoading && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Ringkasan</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
