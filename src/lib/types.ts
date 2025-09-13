export type Alert = {
  id: string;
  type: 'sms' | 'email' | 'call' | 'video';
  sender: string;
  content: string;
  timestamp: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  isScam: boolean;
  scamType: string;
  detectedTactics: string[];
  flaggedReason: string;
  deepfakeMetrics?: {
    blinkRate: 'Normal' | 'Inconsistent';
    lipSync: 'Matched' | 'Mismatched';
  };
};
