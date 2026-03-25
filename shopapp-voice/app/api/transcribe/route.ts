import { forwardToWhisper, WhisperRequestError } from '@/lib/transcribeClient';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const audio = formData.get('audio');

    if (!(audio instanceof File)) {
      return Response.json({ error: 'No audio file' }, { status: 400 });
    }

    const result = await forwardToWhisper(audio);
    return Response.json(result);
  } catch (caught) {
    if (caught instanceof WhisperRequestError) {
      return Response.json({ error: caught.message }, { status: caught.status });
    }
    const message = caught instanceof Error ? caught.message : 'Transcription failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
