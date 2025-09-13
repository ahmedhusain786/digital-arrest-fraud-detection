'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Alert as AlertType } from '@/lib/types';
import {
  explainScamDetection,
  ExplainScamDetectionOutput,
} from '@/ai/flows/explain-scam-detection';
import {
  generateProtectiveAdvice,
  GenerateProtectiveAdviceOutput,
} from '@/ai/flows/generate-protective-advice';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  AlertCircle,
  Shield,
  Lightbulb,
  Bot,
  Video,
  Loader2,
} from 'lucide-react';

type AlertDetailsProps = {
  alert: AlertType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type AIResult = {
  explanation: ExplainScamDetectionOutput;
  advice: GenerateProtectiveAdviceOutput;
};

function HighlightedContent({
  content,
  tactics,
}: {
  content: string;
  tactics: string[];
}) {
  const keywords = useMemo(() => {
    const commonWords = [
      'urgent', 'immediately', 'verify', 'account', 'compromised',
      'suspension', 'warrant', 'arrest', 'tax', 'federal', 'agent',
      'virus', 'security', 'support', 'won', 'prize', 'claim',
      'processing fee'
    ];
    return [...new Set([...commonWords, ...tactics.flatMap(t => t.toLowerCase().split(' '))])];
  }, [tactics]);

  const parts = useMemo(() => {
    const regex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
    return content.split(regex);
  }, [content, keywords]);

  return (
    <p className="text-sm text-foreground/80 leading-relaxed">
      {parts.map((part, index) =>
        keywords.includes(part.toLowerCase()) ? (
          <mark
            key={index}
            className="bg-accent/40 text-accent-foreground rounded-md px-1 py-0.5"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </p>
  );
}

export function AlertDetails({ alert, open, onOpenChange }: AlertDetailsProps) {
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (alert && open) {
      const fetchAIData = async () => {
        setIsLoading(true);
        setAiResult(null);
        try {
          const [explanation, advice] = await Promise.all([
            explainScamDetection({
              text: alert.content,
              flaggedReason: alert.flaggedReason,
            }),
            generateProtectiveAdvice({
              scamType: alert.scamType,
              detectedTactics: alert.detectedTactics,
            }),
          ]);
          setAiResult({ explanation, advice });
        } catch (error) {
          console.error('Failed to fetch AI analysis:', error);
          // Set fallback data
          setAiResult({
            explanation: { explanation: 'AI analysis could not be completed.' },
            advice: { advice: 'Please be cautious. Do not share personal information or send money.' },
          });
        }
        setIsLoading(false);
      };

      fetchAIData();
    }
  }, [alert, open]);

  const riskColor =
    alert?.riskLevel === 'High'
      ? 'destructive'
      : alert?.riskLevel === 'Medium'
      ? 'secondary'
      : 'default';

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg w-full overflow-y-auto">
        {alert && (
          <>
            <SheetHeader className="mb-4">
              <SheetTitle className="flex items-center gap-2 text-xl">
                <AlertCircle className="text-accent" />
                Alert Details
              </SheetTitle>
              <SheetDescription>
                Analysis of potential scam attempt from {alert.sender}.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Summary</h3>
                <div className="flex items-center space-x-4">
                  <Badge variant={riskColor}>{alert.riskLevel} Risk</Badge>
                  <span className="text-sm text-muted-foreground">
                    {alert.scamType}
                  </span>
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Original Content</h3>
                <div className="rounded-md border bg-muted/50 p-4">
                  <HighlightedContent content={alert.content} tactics={alert.detectedTactics} />
                </div>
              </div>
              <Separator />

              {isLoading && (
                <div className="flex items-center justify-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <span className="ml-4">Running AI Analysis...</span>
                </div>
              )}

              {aiResult && (
                <div className="space-y-6">
                   <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Bot className="text-primary" /> Why was this flagged?
                    </h3>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {aiResult.explanation.explanation}
                    </p>
                  </div>

                  {alert.type === 'video' && alert.deepfakeMetrics && (
                    <div>
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Video className="text-primary" /> Deepfake Analysis
                      </h3>
                      <div className="flex space-x-4 text-sm">
                        <span>Blink Rate: <Badge variant={alert.deepfakeMetrics.blinkRate === 'Inconsistent' ? 'destructive' : 'default'}>{alert.deepfakeMetrics.blinkRate}</Badge></span>
                        <span>Lip Sync: <Badge variant={alert.deepfakeMetrics.lipSync === 'Mismatched' ? 'destructive' : 'default'}>{alert.deepfakeMetrics.lipSync}</Badge></span>
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Shield className="text-green-500" /> Protective Advice
                    </h3>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {aiResult.advice.advice}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
