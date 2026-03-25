export type FormType = 'salary' | 'expense' | 'advance' | 'sales' | 'bank' | 'unknown';

export type Confidence = 'high' | 'medium' | 'low';

export interface ParsedVoiceResult {
  formType: FormType;
  extractedFields: Record<string, string | number | null>;
  confidence: Confidence;
  rawText?: string;
}

export interface TranscriptionResponse {
  text_original: string;
  text_en: string;
  detected_language: string;
  duration_ms: number;
}

export interface ParseResponse {
  parsed: ParsedVoiceResult;
  transcript: {
    original?: string;
    en: string;
    language?: string;
  };
}
