# ShopApp Voice System

Production deploy target: Hostinger VPS docker project `shopapp_voice`.

## Environment Variables

- `WHISPER_URL` (default `http://whisper:8080`)
- `DATABASE_URL` (recommended `file:/data/shopapp.db`)

## Runtime Ports

- Web app: `3000` inside container, mapped to host `80`
- Whisper service: `8080` internal only

## API Contracts

### `POST /api/transcribe`

Returns:

```json
{
  "text_original": "...",
  "text_en": "...",
  "detected_language": "...",
  "duration_ms": 1234
}
```

### `POST /api/parse`

Request:

```json
{
  "text_original": "...",
  "text_en": "..."
}
```

Response:

```json
{
  "parsed": {
    "formType": "salary",
    "extractedFields": {},
    "confidence": "high"
  },
  "transcript": {
    "original": "...",
    "en": "...",
    "language": "ml"
  }
}
```
