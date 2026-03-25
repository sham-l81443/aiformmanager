from faster_whisper import WhisperModel
from flask import Flask, jsonify, request
import os
import subprocess
import tempfile
import time

app = Flask(__name__)

model_name = os.getenv("WHISPER_MODEL", "turbo")
device = os.getenv("WHISPER_DEVICE", "cpu")
compute_type = os.getenv("WHISPER_COMPUTE_TYPE", "int8")
max_audio_bytes = int(os.getenv("MAX_AUDIO_BYTES", "6000000"))
max_audio_seconds = float(os.getenv("MAX_AUDIO_SECONDS", "10"))

model = WhisperModel(model_name, device=device, compute_type=compute_type)


def _duration_seconds(path: str) -> float:
    output = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(output)


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/transcribe", methods=["POST"])
def transcribe():
    if "audio" not in request.files:
        return jsonify({"error": "No audio file"}), 400

    audio = request.files["audio"]
    if request.content_length and request.content_length > max_audio_bytes:
        return jsonify({"error": "Audio payload too large"}), 413

    with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as temp_file:
        audio.save(temp_file.name)
        temp_path = temp_file.name

    try:
        duration = _duration_seconds(temp_path)
        if duration > max_audio_seconds:
            return (
                jsonify(
                    {
                        "error": f"Audio too long. Max {max_audio_seconds}s allowed.",
                        "duration_seconds": duration,
                    }
                ),
                400,
            )

        start = time.time()
        # Single-pass mode: translate in one run (no second transcription call).
        segments, info = model.transcribe(
            temp_path,
            task="translate",
            beam_size=3,
            vad_filter=True,
        )
        text_en = " ".join([segment.text.strip() for segment in segments]).strip()
        detected_language = info.language or "unknown"
        # In single-pass mode we do not compute a separate source-language transcript.
        text_original = text_en

        elapsed = int((time.time() - start) * 1000)

        return jsonify(
            {
                "text_original": text_original,
                "text_en": text_en,
                "detected_language": detected_language,
                "duration_ms": elapsed,
            }
        )
    finally:
        os.unlink(temp_path)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)
