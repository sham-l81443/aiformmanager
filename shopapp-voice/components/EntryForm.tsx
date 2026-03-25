'use client';

import { useMemo, useState } from 'react';
import { useVoiceInput } from '@/hooks/useVoiceInput';
import type { Confidence, FormType, ParsedVoiceResult, TranscriptionResponse } from '@/types/voice';

type FieldType = 'text' | 'number' | 'date' | 'textarea' | 'select';

interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  options?: Array<{ label: string; value: string }>;
}

interface EntryFormProps {
  title: string;
  endpoint: '/api/salary' | '/api/expense' | '/api/advance' | '/api/sales' | '/api/bank';
  expectedFormType: FormType;
  fields: FieldConfig[];
}

function confidenceClass(confidence: Confidence) {
  if (confidence === 'high') {
    return 'badge high';
  }
  if (confidence === 'medium') {
    return 'badge medium';
  }
  return 'badge low';
}

export function EntryForm({ title, endpoint, expectedFormType, fields }: EntryFormProps) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.key, '']))
  );
  const [reviewed, setReviewed] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [lastParsed, setLastParsed] = useState<ParsedVoiceResult | null>(null);
  const [lastTranscription, setLastTranscription] = useState<TranscriptionResponse | null>(null);

  const voice = useVoiceInput({
    maxSeconds: 8,
    onResult: ({ transcription, parsed }) => {
      setLastTranscription(transcription);
      setLastParsed(parsed);
      setReviewed(false);

      setValues((current) => {
        const next = { ...current };

        for (const [key, raw] of Object.entries(parsed.extractedFields)) {
          if (!(key in next)) {
            continue;
          }
          if (raw === null || raw === undefined) {
            continue;
          }
          next[key] = String(raw);
        }

        return next;
      });
    }
  });

  const formMismatch = useMemo(() => {
    if (!lastParsed) {
      return false;
    }
    return lastParsed.formType !== expectedFormType;
  }, [expectedFormType, lastParsed]);

  const submit = async () => {
    setStatusMessage('');

    if (!reviewed) {
      setStatusMessage('Review the values and tick confirmation before saving.');
      return;
    }

    if (!lastTranscription || !lastParsed) {
      setStatusMessage('Use voice input first, then review and save.');
      return;
    }

    const payload = {
      ...values,
      metadata: {
        transcript_original: lastTranscription.text_original,
        transcript_en: lastTranscription.text_en,
        detected_language: lastTranscription.detected_language,
        confidence: lastParsed.confidence
      }
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorPayload = (await response.json().catch(() => ({ error: 'Save failed' }))) as {
        error?: string;
      };
      setStatusMessage(errorPayload.error ?? 'Save failed');
      return;
    }

    setStatusMessage('Entry saved.');
  };

  return (
    <div>
      <h1>{title}</h1>
      <p className="small">
        Voice is assistive only. Always review and confirm fields before saving.
      </p>

      <div className="card">
        <div className="form-row">
          <button
            type="button"
            onClick={voice.state === 'recording' ? voice.stop : voice.start}
            disabled={voice.state === 'processing'}
          >
            {voice.state === 'recording'
              ? 'Stop Recording'
              : voice.state === 'processing'
                ? 'Processing...'
                : 'Start Voice Input'}
          </button>
        </div>

        {voice.error ? <p className="small">Error: {voice.error}</p> : null}

        {lastTranscription ? (
          <div className="small">
            <p>
              <span className="badge">Language: {lastTranscription.detected_language}</span>
              <span className={confidenceClass(lastParsed?.confidence ?? 'low')}>
                Confidence: {lastParsed?.confidence ?? 'low'}
              </span>
            </p>
            <p>Original: {lastTranscription.text_original}</p>
            <p>Normalized English: {lastTranscription.text_en}</p>
            {formMismatch ? (
              <p>
                Detected form type <b>{lastParsed?.formType}</b> does not match this page. Edit manually before save.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="card">
        <div className="grid">
          {fields.map((field) => (
            <div key={field.key} className="form-row">
              <label>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  value={values[field.key]}
                  onChange={(event) => {
                    setReviewed(false);
                    setValues((current) => ({ ...current, [field.key]: event.target.value }));
                  }}
                />
              ) : field.type === 'select' ? (
                <select
                  value={values[field.key]}
                  onChange={(event) => {
                    setReviewed(false);
                    setValues((current) => ({ ...current, [field.key]: event.target.value }));
                  }}
                >
                  <option value="">Select</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={values[field.key]}
                  onChange={(event) => {
                    setReviewed(false);
                    setValues((current) => ({ ...current, [field.key]: event.target.value }));
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="form-row">
          <label>
            <input
              style={{ width: 'auto', marginRight: 8 }}
              type="checkbox"
              checked={reviewed}
              onChange={(event) => setReviewed(event.target.checked)}
            />
            I reviewed and confirmed these values.
          </label>
        </div>

        <div className="form-row">
          <button className="success" type="button" onClick={() => void submit()}>
            Save Entry
          </button>
        </div>

        {statusMessage ? <p className="small">{statusMessage}</p> : null}
      </div>

      <div className="card">
        <a href="/">Back to forms</a>
      </div>
    </div>
  );
}
