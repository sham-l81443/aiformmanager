import { describe, expect, it } from 'vitest';
import { parseVoiceInput } from '@/lib/voiceParser';

describe('voice parser', () => {
  it('extracts salary fields', () => {
    const parsed = parseVoiceInput('Pay salary to Rajan five thousand today');

    expect(parsed.formType).toBe('salary');
    expect(parsed.extractedFields.name).toBe('Rajan');
    expect(parsed.extractedFields.amount).toBe(5000);
    expect(parsed.confidence).toBe('high');
  });

  it('extracts amount for k suffix', () => {
    const parsed = parseVoiceInput('Expense fuel 5k today');

    expect(parsed.formType).toBe('expense');
    expect(parsed.extractedFields.amount).toBe(5000);
  });

  it('parses translated Arabic/Hindi/Malayalam style text', () => {
    const parsed = parseVoiceInput('Bank deposit twenty thousand');

    expect(parsed.formType).toBe('bank');
    expect(parsed.extractedFields.type).toBe('credit');
    expect(parsed.extractedFields.amount).toBe(20000);
  });
});
