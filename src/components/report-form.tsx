'use client';

import { useState } from 'react';
import { summarizeScamReport } from '@/ai/flows/summarize-scam-report';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type ReportFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ReportForm({ open, onOpenChange }: ReportFormProps) {
  const [reportText, setReportText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) {
      setError('Please enter a message to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await summarizeScamReport({ reportText });
      setResult(response.summary);
    } catch (err) {
      setError('Failed to analyze the report. Please try again.');
      console.error(err);
    }
    setIsLoading(false);
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state after a delay to allow for exit animation
    setTimeout(() => {
      setReportText('');
      setResult(null);
      setError(null);
      setIsLoading(false);
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Report a Suspicious Message</DialogTitle>
          <DialogDescription>
            Paste the suspicious content below. Our AI will analyze it for scam
            patterns.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="message">Message Content</Label>
            <Textarea
              id="message"
              placeholder="Paste the SMS, email, or chat message here..."
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              rows={6}
              disabled={isLoading || !!result}
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </form>

        {result && (
          <Alert>
            <Wand2 className="h-4 w-4" />
            <AlertTitle>AI Analysis Summary</AlertTitle>
            <AlertDescription>{result}</AlertDescription>
          </Alert>
        )}

        <DialogFooter>
          {result ? (
            <Button onClick={handleClose}>Close</Button>
          ) : (
            <Button type="submit" onClick={handleSubmit} disabled={isLoading}>
              {isLoading && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {isLoading ? 'Analyzing...' : 'Submit for Analysis'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
