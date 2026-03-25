import nlp from 'compromise';
import * as chrono from 'chrono-node';
import type { Confidence, FormType, ParsedVoiceResult } from '@/types/voice';

const wordNumbers: Record<string, number> = {
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
  hundred: 100,
  thousand: 1000,
  lakh: 100000
};

function extractAmount(text: string): number | null {
  const digitMatch = text.match(/\b(\d[\d,]*(?:\.\d+)?)(k|K)?\b/);
  if (digitMatch) {
    let value = Number.parseFloat(digitMatch[1].replaceAll(',', ''));
    if (digitMatch[2]) {
      value *= 1000;
    }
    return Number.isFinite(value) ? value : null;
  }

  const words = text.toLowerCase().split(/\s+/);
  let total = 0;
  let current = 0;

  for (const word of words) {
    const numeric = wordNumbers[word];
    if (numeric === undefined) {
      continue;
    }

    if (numeric === 100) {
      current = (current || 1) * 100;
      continue;
    }

    if (numeric >= 1000) {
      total += (current || 1) * numeric;
      current = 0;
      continue;
    }

    current += numeric;
  }

  const result = total + current;
  return result > 0 ? result : null;
}

function detectFormType(text: string): FormType {
  const lower = text.toLowerCase();

  if (/salary|wage|pay\s+staff|pay\s+employee/.test(lower)) {
    return 'salary';
  }
  if (/advance|loan|given\s+to|advance\s+to/.test(lower)) {
    return 'advance';
  }
  if (/sale|sold|customer\s+paid|received\s+from/.test(lower)) {
    return 'sales';
  }
  if (/bank|transfer|deposit|withdraw|neft|upi/.test(lower)) {
    return 'bank';
  }
  if (/expense|spent|paid\s+for|bill|purchase|rent|fuel|diesel|petrol/.test(lower)) {
    return 'expense';
  }

  return 'unknown';
}

function extractName(text: string): string | null {
  const people = nlp(text).people().out('array');
  if (people.length > 0) {
    return people[0] ?? null;
  }

  const fallback = text.match(/\b(?:to|from|for)\s+([A-Z][a-z]+)/);
  return fallback ? fallback[1] : null;
}

function extractDate(text: string): string {
  const results = chrono.parse(text);
  if (results.length > 0) {
    return results[0].start.date().toISOString().split('T')[0] ?? new Date().toISOString().split('T')[0];
  }

  return new Date().toISOString().split('T')[0] ?? '';
}

function extractCategory(text: string): string {
  const lower = text.toLowerCase();
  if (/rent/.test(lower)) {
    return 'Rent';
  }
  if (/electric|power|eb/.test(lower)) {
    return 'Electricity';
  }
  if (/fuel|petrol|diesel/.test(lower)) {
    return 'Fuel';
  }
  if (/phone|mobile|internet/.test(lower)) {
    return 'Communication';
  }
  if (/repair|maintenance/.test(lower)) {
    return 'Maintenance';
  }
  if (/stationary|paper|pen/.test(lower)) {
    return 'Stationery';
  }

  return 'General';
}

function extractBankType(text: string): 'credit' | 'debit' {
  return /received|deposit|credit|incoming/.test(text.toLowerCase()) ? 'credit' : 'debit';
}

function confidenceFrom(required: Array<string | number | null>): Confidence {
  const populated = required.filter(Boolean).length;
  if (populated >= required.length) {
    return 'high';
  }
  if (populated > 0) {
    return 'medium';
  }
  return 'low';
}

export function parseVoiceInput(transcriptEn: string): ParsedVoiceResult {
  const formType = detectFormType(transcriptEn);
  const amount = extractAmount(transcriptEn);
  const date = extractDate(transcriptEn);
  const name = extractName(transcriptEn);

  if (formType === 'salary') {
    return {
      formType,
      extractedFields: { name, amount, date },
      confidence: confidenceFrom([name, amount])
    };
  }

  if (formType === 'advance') {
    return {
      formType,
      extractedFields: { name, amount, date },
      confidence: confidenceFrom([name, amount])
    };
  }

  if (formType === 'expense') {
    return {
      formType,
      extractedFields: {
        category: extractCategory(transcriptEn),
        amount,
        date,
        description: transcriptEn
      },
      confidence: confidenceFrom([amount])
    };
  }

  if (formType === 'sales') {
    return {
      formType,
      extractedFields: {
        customerName: name,
        amount,
        date
      },
      confidence: confidenceFrom([amount])
    };
  }

  if (formType === 'bank') {
    return {
      formType,
      extractedFields: {
        type: extractBankType(transcriptEn),
        amount,
        date,
        description: transcriptEn
      },
      confidence: confidenceFrom([amount])
    };
  }

  return {
    formType: 'unknown',
    extractedFields: {
      amount,
      date,
      note: transcriptEn
    },
    confidence: confidenceFrom([amount]),
    rawText: transcriptEn
  };
}
