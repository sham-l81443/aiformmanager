import { parseVoiceInput } from '@/lib/voiceParser';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      text_original?: string;
      text_en?: string;
      detected_language?: string;
    };

    if (!payload.text_en || payload.text_en.trim().length === 0) {
      return Response.json({ error: 'text_en is required' }, { status: 400 });
    }

    const parsed = parseVoiceInput(payload.text_en);

    return Response.json({
      parsed,
      transcript: {
        original: payload.text_original,
        en: payload.text_en,
        language: payload.detected_language
      }
    });
  } catch (caught) {
    const message = caught instanceof Error ? caught.message : 'Parse failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
