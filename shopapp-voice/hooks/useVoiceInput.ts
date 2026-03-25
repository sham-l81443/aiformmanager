'use client';

import { useCallback, useRef, useState } from 'react';
import type { ParseResponse, TranscriptionResponse } from '@/types/voice';

type VoiceState = 'idle' | 'recording' | 'processing' | 'done' | 'error';

interface UseVoiceInputOptions {
  maxSeconds?: number;
  onResult?: (payload: { transcription: TranscriptionResponse; parsed: ParseResponse['parsed'] }) => void;
}

export function useVoiceInput({ maxSeconds = 8, onResult }: UseVoiceInputOptions) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timeoutRef = useRef<number | null>(null);

  const [state, setState] = useState<VoiceState>('idle');
  const [error, setError] = useState<string>('');
  const [transcription, setTranscription] = useState<TranscriptionResponse | null>(null);

  const cleanup = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const processRecording = useCallback(async () => {
    try {
      setState('processing');
      setError('');

      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const audio = new File([blob], 'audio.webm', { type: 'audio/webm' });

      const transcribeForm = new FormData();
      transcribeForm.append('audio', audio, audio.name);

      const transcribeResponse = await fetch('/api/transcribe', {
        method: 'POST',
        body: transcribeForm
      });

      if (!transcribeResponse.ok) {
        throw new Error('Transcription failed');
      }

      const transcribed = (await transcribeResponse.json()) as TranscriptionResponse;
      setTranscription(transcribed);

      const parseResponse = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text_original: transcribed.text_original,
          text_en: transcribed.text_en,
          detected_language: transcribed.detected_language
        })
      });

      if (!parseResponse.ok) {
        throw new Error('Parsing failed');
      }

      const parsed = (await parseResponse.json()) as ParseResponse;
      setState('done');
      onResult?.({ transcription: transcribed, parsed: parsed.parsed });
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Voice processing failed';
      setState('error');
      setError(message);
    } finally {
      cleanup();
    }
  }, [cleanup, onResult]);

  const stop = useCallback(() => {
    recorderRef.current?.stop();
  }, []);

  const start = useCallback(async () => {
    try {
      setError('');
      setTranscription(null);
      chunksRef.current = [];

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        void processRecording();
      };

      recorder.start();
      setState('recording');

      timeoutRef.current = window.setTimeout(() => {
        recorder.stop();
      }, maxSeconds * 1000);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Microphone access failed';
      setState('error');
      setError(message);
      cleanup();
    }
  }, [cleanup, maxSeconds, processRecording]);

  return {
    state,
    error,
    transcription,
    start,
    stop
  };
}
