import type { TranscriptionResponse } from '@/types/voice';

const fallbackWhisperUrl = 'http://whisper:8080';

export class WhisperRequestError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'WhisperRequestError';
    this.status = status;
  }
}

function normalizeWhisperUrl(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed.replace(/\/+$/, '');
  }
  return `http://${trimmed.replace(/\/+$/, '')}`;
}

export async function forwardToWhisper(
  audio: File,
  whisperUrl = process.env.WHISPER_URL ?? fallbackWhisperUrl,
  fetchImpl: typeof fetch = fetch
): Promise<TranscriptionResponse> {
  const baseUrl = normalizeWhisperUrl(whisperUrl);
  const form = new FormData();
  form.append('audio', audio, audio.name || 'audio.webm');

  const response = await fetchImpl(`${baseUrl}/transcribe`, {
    method: 'POST',
    body: form
  });

  if (!response.ok) {
    let message = `Whisper service returned ${response.status}`;
    try {
      const payload = (await response.json()) as { error?: string };
      if (payload.error) {
        message = payload.error;
      }
    } catch {
      // Ignore non-JSON responses from upstream.
    }
    throw new WhisperRequestError(response.status, message);
  }

  const payload = (await response.json()) as Partial<TranscriptionResponse>;

  if (!payload.text_en || !payload.detected_language || payload.duration_ms === undefined) {
    throw new Error('Whisper response missing required fields');
  }

  return {
    text_original: payload.text_original ?? payload.text_en,
    text_en: payload.text_en,
    detected_language: payload.detected_language,
    duration_ms: payload.duration_ms
  };
}
