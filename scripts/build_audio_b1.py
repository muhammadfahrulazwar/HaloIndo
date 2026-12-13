"""Build and verify B1 recordings using the same pipeline and models as A1–A2."""
import argparse
from collections import Counter
from importlib.metadata import version
import json
import os

from build_audio import ROOT, VERSION, command, model_files, sha, synthesize, validate_mp3

OUTPUT = ROOT / "assets/audio/b1"
MANIFEST = ROOT / "src/audio-manifest-b1.js"
REPORT = ROOT / "docs/B1_AUDIO_BUILD.json"


def matching_metadata(path, clip):
    return path.stat().st_size == clip["bytes"] and sha(path) == clip["sha256"]


def provenance():
    a1 = json.loads((ROOT / "docs/A1_AUDIO_BUILD.json").read_text())
    a2 = json.loads((ROOT / "docs/A2_AUDIO_BUILD.json").read_text())
    if a1["sources"] != a2["sources"]:
        raise RuntimeError("Published A1 and A2 model provenance disagree")
    return a1


def verify_clip(path, text):
    clip = validate_mp3(path, text)
    bitrate = command("ffprobe", "-v", "error", "-select_streams", "a:0",
                      "-show_entries", "stream=bit_rate", "-of", "csv=p=0", str(path)).strip()
    if bitrate != "48000" or not 1024 <= clip["bytes"] <= 6000 * (clip["duration"] + 0.2):
        raise ValueError(f"Unexpected MP3 bitrate or size: {path}")
    return clip


def verify_reuse(data):
    reused = {}
    for row in data["texts"]:
        for voice, clip in row["reused"].items():
            path = ROOT / clip["path"]
            if not matching_metadata(path, clip):
                raise RuntimeError(f"Existing {voice} clip hash or size mismatch: {path}")
            reused[row["text"], voice] = clip
    return reused


def write_json(path, payload, prefix="", suffix=""):
    temporary = path.with_suffix(path.suffix + ".tmp")
    try:
        encoded = json.dumps(payload, ensure_ascii=False, indent=2 if not prefix else None,
                             separators=(",", ":") if prefix else None)
        temporary.write_text(prefix + encoded + suffix + "\n", encoding="utf-8")
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--pilot", action="store_true", help="Synthesize and verify only the twenty pilot clips")
    mode.add_argument("--verify-existing", action="store_true",
                      help="Decode and verify a complete candidate without running inference")
    args = parser.parse_args()
    data = json.loads(command("node", "scripts/audio_catalog_b1.mjs"))
    original = provenance()
    reused = verify_reuse(data)
    sources = original["sources"]
    models = {}
    if not args.verify_existing:
        from piper import PiperVoice

        if version("piper-tts") != VERSION or version("onnxruntime") != "1.22.0" or version("numpy") != "2.2.6":
            raise RuntimeError("Install the pinned dependencies in scripts/requirements-audio.txt")
        for voice, info in data["voices"].items():
            model, config, source = model_files(voice, info)
            if source != sources[voice]:
                raise RuntimeError(f"{voice} model or configuration differs from published A1/A2")
            models[voice] = PiperVoice.load(model, config_path=config, use_cuda=False)

    keys = {row["text"]: row["key"] for row in data["texts"]}
    new = {}

    def build(text, voice):
        path = OUTPUT / voice / (keys[text] + ".mp3")
        if not path.is_file() and not args.verify_existing:
            synthesize(models[voice], text, path)
        clip = verify_clip(path, text)
        new.setdefault(text, {})[voice] = clip
        return clip

    pilot = [{"text": text, "voice": voice, **build(text, voice)}
             for text in data["pilot"] for voice in data["voices"]]
    print(f"B1 PILOT PASS: {len(pilot)} decoded, non-silent MP3s", flush=True)
    if args.pilot:
        return
    for index, text in enumerate(keys, 1):
        for voice in data["voices"]:
            if (text, voice) not in reused and voice not in new.get(text, {}):
                build(text, voice)
        if index % 40 == 0 or index == len(keys):
            print(f"Validated {index}/{len(keys)} B1 texts", flush=True)

    recordings = [clip for voices in new.values() for clip in voices.values()]
    expected = {ROOT / clip["path"] for clip in recordings}
    if set(OUTPUT.rglob("*.mp3")) != expected:
        raise RuntimeError("Missing or unreferenced B1 recordings")
    checksums = {clip["sha256"] for clip in recordings}
    if len(checksums) != len(recordings):
        raise RuntimeError("Duplicate B1 recording content")
    covered = recordings + list(reused.values())
    if len(covered) != len(keys) * len(data["voices"]):
        raise RuntimeError("Incomplete B1 audio coverage")

    manifest = {"schema": 1, "engine": "ArboTTS/Piper", "voices": data["voices"], "clips": new}
    counts = Counter(ref["kind"] for ref in data["references"])
    old_files = list((ROOT / "assets/audio/a1").rglob("*.mp3")) + list((ROOT / "assets/audio/a2").rglob("*.mp3"))
    job_run = os.environ.get("GITHUB_RUN_ID")
    report = {
        "engine": original["engine"], "piper_version": VERSION, "sources": sources,
        "attribution": "ArboTTS by ARBO-TEAM; see docs/A1_AUDIO.md",
        "synthesis": {"length_scale": 1.12, "volume": 0.8},
        "format": original["format"], "pilot": pilot,
        "units": data["units"], "lessons": data["lessons"], "vocabulary_entries": counts["vocabulary"],
        "dialogue_lines": counts["dialogue"], "quiz_questions": data["quiz_questions"],
        "practice_tasks": data["practice_tasks"], "references": len(data["references"]),
        "unique_texts": len(keys), "new_texts": len(new),
        "reused_texts": len({text for text, _ in reused}),
        "new_clips": len(recordings), "reused_clips": len(reused), "total_b1_clips": len(covered),
        "new_bytes": sum(clip["bytes"] for clip in recordings),
        "new_duration_seconds": round(sum(clip["duration"] for clip in recordings), 3),
        "b1_bytes_including_reuse": sum(clip["bytes"] for clip in covered),
        "b1_duration_seconds": round(sum(clip["duration"] for clip in covered), 3),
        "total_physical_clips": len(old_files) + len(recordings),
        "total_physical_bytes": sum(path.stat().st_size for path in old_files) + sum(clip["bytes"] for clip in recordings),
        "coverage_percent": 100, "native_speaker_review": "pending",
        "source_commit": command("git", "rev-parse", "HEAD").strip(),
        "actions_run": (f'{os.environ["GITHUB_SERVER_URL"]}/{os.environ["GITHUB_REPOSITORY"]}/actions/runs/{job_run}'
                        if job_run else None),
        "checks": ["A1/A2 model provenance", "reused clip size and SHA-256", "20-clip pilot",
                   "new MP3 decode, format, bitrate, duration, size, RMS, peak, clipping and SHA-256",
                   "exact coverage and unique physical B1 recordings"],
    }
    if args.verify_existing:
        published = json.loads(MANIFEST.read_text().split("export const b1AudioManifest = ", 1)[1].strip().removesuffix(";"))
        if published != manifest:
            raise RuntimeError("Existing manifest differs from independently measured audio metadata")
        expected_report = json.loads(REPORT.read_text())
        for field in ("source_commit", "actions_run"):
            report[field] = expected_report[field]
        if expected_report != report:
            raise RuntimeError("Existing report differs from independently measured audio metrics")
    else:
        write_json(MANIFEST, manifest, "// Generated by scripts/build_audio_b1.py.\nexport const b1AudioManifest = ", ";")
        write_json(REPORT, report)
    print(f"B1 FULL PASS: {len(recordings)} new MP3s, {len(reused)} reused, 100% coverage", flush=True)


if __name__ == "__main__":
    main()
