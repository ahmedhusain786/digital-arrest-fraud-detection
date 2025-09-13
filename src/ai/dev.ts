import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-scam-report.ts';
import '@/ai/flows/generate-protective-advice.ts';
import '@/ai/flows/explain-scam-detection.ts';