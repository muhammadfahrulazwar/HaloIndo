"""Synthesize A1 audio with released native Indonesian VITS models, offline after model download."""
import argparse
import hashlib
import json
import math
from pathlib import Path
import subprocess
import urllib.request
import wave

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / ".audio-build"
OUTPUT = ROOT / "assets" / "audio" / "a1"
MANIFEST = ROOT / "src" / "audio-manifest.js"
REPORT = ROOT / "docs" / "A1_AUDIO_BUILD.json"
BASE = "https://github.com/ARBO-TEAM/arboTTS/releases/download"
PREFIX = "export const audioManifest = "
VERSION = "1.5.0"


def command(*args):
    return subprocess.check_output(args, cwd=ROOT, text=True)


def catalog():
    return json.loads(command("node", "scripts/audio_catalog.mjs"))


def sha(path):
    return hashlib.file_digest(path.open("rb"), "sha256").hexdigest()


def download(url, path):
    if path.is_file():
        return path
    print(f"Downloading {url}", flush=True)
    tmp = path.with_suffix(path.suffix + ".part")
    try:
        with urllib.request.urlopen(url, timeout=120) as response, tmp.open("wb") as dst:
            while chunk := response.read(1024 * 1024):
                dst.write(chunk)
        tmp.replace(path)
    finally:
        tmp.unlink(missing_ok=True)
    return path


def model_files(voice, info):
    WORK.mkdir(exist_ok=True)
    name = f"arbotts_v2_{voice}_fp32.onnx"
    url = f"{BASE}/{info['release']}/{name}"
    model = download(url, WORK / name)
    config = download(url + ".json", WORK / (name + ".json"))
    cfg = json.loads(config.read_text())
    if cfg["espeak"]["voice"] != "id" or cfg["audio"]["sample_rate"] != 22050:
        raise RuntimeError("Unexpected model config")
    if model.stat().st_size < 1_000_000:
        raise RuntimeError("Unexpected model file")
    return model, config, {"model": url, "sha256": sha(model), "config_sha256": sha(config)}


def validate_mp3(path, text, *, check_encoding=False):
    import numpy as np
    info = json.loads(command("ffprobe", "-v", "error", "-show_streams",
                              "-show_format", "-of", "json", str(path)))
    stream = info["streams"][0]
    duration = float(info["format"]["duration"])
    if stream["codec_name"] != "mp3" or int(stream["sample_rate"]) != 22050 or stream["channels"] != 1:
        raise ValueError(f"Invalid format {path}")
    if not 0.18 <= duration <= max(8, len(text) * 0.35):
        raise ValueError(f"Invalid duration {duration:.2f}: {text}")
    size = path.stat().st_size
    if check_encoding and (stream.get("bit_rate") != "48000" or not 1024 <= size <= 6000 * (round(duration, 3) + 0.2)):
        raise ValueError(f"Unexpected MP3 bitrate or size: {path}")
    pcm = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-"])
    samples = np.frombuffer(pcm, dtype="<f4")
    if not len(samples) or not np.isfinite(samples).all():
        raise ValueError(f"Invalid PCM {path}")
    rms = float(np.sqrt(np.mean(samples ** 2)))
    peak = float(np.max(np.abs(samples)))
    if rms < 0.008 or peak < 0.04 or np.mean(np.abs(samples) >= 0.999) > 0.01:
        raise ValueError(f"Silent/clipped {path}: rms={rms:.4f}, peak={peak:.4f}")
    return {"path": path.relative_to(ROOT).as_posix(), "bytes": size,
            "duration": round(duration, 3), "sha256": sha(path)}


def synthesize(voice, text, output):
    from piper import SynthesisConfig
    # Preserve printed Indonesian content; no voice cloning or online TTS.
    wav = WORK / "utterance.wav"
    with wave.open(str(wav), "wb") as file:
        voice.synthesize_wav(text, file, syn_config=SynthesisConfig(length_scale=1.12, volume=0.8))
    output.parent.mkdir(parents=True, exist_ok=True)
    tmp = output.with_suffix(".tmp.mp3")
    subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y",
                    "-i", str(wav), "-map_metadata", "-1", "-ac", "1", "-ar", "22050",
                    "-c:a", "libmp3lame", "-b:a", "48k", str(tmp)], check=True)
    tmp.replace(output)
    wav.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pilot", action="store_true", help="Generate only the 20 pilot clips; do not publish a manifest")
    args = parser.parse_args()
    from piper import PiperVoice

    data = catalog()
    texts = {row["text"]: row["key"] for row in data["texts"]}
    clips = {text: {} for text in texts}
    sources = {}
    voice_models = {}
    for voice, info in data["voices"].items():
        model, config, sources[voice] = model_files(voice, info)
        voice_models[voice] = PiperVoice.load(model, config_path=config, use_cuda=False)

    def build(text, voice):
        output = OUTPUT / voice / (texts[text] + ".mp3")
        if not output.is_file():
            synthesize(voice_models[voice], text, output)
        meta = validate_mp3(output, text)
        clips[text][voice] = meta
        return meta

    # All 10 units, both voices, gate on genuine MP3 decoding and acoustic signals.
    pilot_metrics = []
    for text in data["pilot"]:
        for voice in data["voices"]:
            meta = build(text, voice)
            pilot_metrics.append({"text": text, "voice": voice, **meta})
    print(f"PILOT PASS: {len(pilot_metrics)} valid, non-silent MP3s", flush=True)
    if args.pilot:
        return
    for i, text in enumerate(texts, 1):
        for voice in data["voices"]:
            if voice not in clips[text]:
                build(text, voice)
        if i % 40 == 0 or i == len(texts):
            print(f"Generated/validated {i}/{len(texts)} texts", flush=True)
    manifest = {"schema": 1, "engine": "ArboTTS/Piper", "voices": data["voices"], "clips": clips}
    MANIFEST.write_text("// Generated by scripts/build_audio.py. Do not edit.\n" + PREFIX + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    entries = [clip for voices in clips.values() for clip in voices.values()]
    expected = {ROOT / clip["path"] for clip in entries}
    if set(OUTPUT.rglob("*.mp3")) != expected:
        raise RuntimeError("Unexpected/missing audio files; clean stale artifacts")
    report = {"engine": "ArboTTS (Nina/Omar FP32) via Piper", "piper_version": VERSION,
              "sources": sources, "references": len(data["references"]), "unique_texts": len(texts),
              "units": 10, "clips": len(entries), "bytes": sum(e["bytes"] for e in entries),
              "duration_seconds": round(sum(e["duration"] for e in entries), 1),
              "format": "MP3 48 kbps mono 22050 Hz", "pilot": pilot_metrics,
              "checks": ["all files decoded", "duration bounds", "non-silence", "clipping", "manifest coverage"],
              "native_speaker_review": "pending"}
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"FULL PASS: {len(entries)} audio files, {report['bytes']} bytes", flush=True)


if __name__ == "__main__":
    main()
