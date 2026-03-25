import { describe, expect, it, vi } from 'vitest';
import { forwardToWhisper } from '@/lib/transcribeClient';

describe('forwardToWhisper', () => {
  it('returns typed response payload', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          text_original: 'namaste salary',
          text_en: 'salary',
          detected_language: 'hi',
          duration_ms: 1234
        }),
        { status: 200 }
      )
    );

    const file = new File([new Blob(['x'])], 'audio.webm', { type: 'audio/webm' });
    const result = await forwardToWhisper(file, 'http://whisper:8080', fetchMock as unknown as typeof fetch);

    expect(result.detected_language).toBe('hi');
    expect(result.text_en).toBe('salary');
  });
});
