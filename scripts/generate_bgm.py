#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera un colchón musical atmosférico oscuro para el tráiler usando síntesis aditiva + FFmpeg."""

import json
import math
import struct
import subprocess
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = json.loads((ROOT / "src" / "voiceManifest.json").read_text(encoding="utf-8"))
DUR = float(MANIFEST["totalFrames"]) / float(MANIFEST["fps"]) + 0.5
SR = 44100
OUT_WAV = ROOT / "public" / "audio" / "_bgm_raw.wav"
OUT_MP3 = ROOT / "public" / "audio" / "bgm.mp3"


def main():
    n = int(DUR * SR)
    samples = bytearray()
    # D minor dark tactical pulse: D2 (73.42), A2 (110.0), F2 (87.31), Bb1 (58.27)
    roots = [73.42, 73.42, 65.41, 58.27]
    for i in range(n):
        t = i / SR
        bar = int(t / 4.0) % len(roots)
        f0 = roots[bar]
        # Warm sub pad + fifth + slow pulse
        pulse = 0.65 + 0.35 * math.sin(2.0 * math.pi * (t * 0.5))
        tick = 0.0
        beat_pos = t % 0.5
        if beat_pos < 0.04:
            tick = math.sin(2.0 * math.pi * 110.0 * beat_pos) * math.exp(-beat_pos * 55.0) * 0.14
        pad = (
            0.45 * math.sin(2.0 * math.pi * f0 * t)
            + 0.22 * math.sin(2.0 * math.pi * (f0 * 1.5) * t)
            + 0.14 * math.sin(2.0 * math.pi * (f0 * 2.0) * t + 0.5 * math.sin(0.8 * t))
        ) * pulse
        env = min(1.0, t / 1.8) * min(1.0, max(0.0, (DUR - t) / 2.2))
        val = max(-0.95, min(0.95, (pad * 0.16 + tick * 0.45) * env))
        samples += struct.pack("<h", int(val * 32767))

    with wave.open(str(OUT_WAV), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(samples)

    subprocess.run(
        ["ffmpeg", "-y", "-i", str(OUT_WAV), "-codec:a", "libmp3lame", "-b:a", "192k", str(OUT_MP3)],
        check=True,
        capture_output=True,
    )
    OUT_WAV.unlink(missing_ok=True)
    print(f"BGM generado: {OUT_MP3} ({DUR:.2f}s)")


if __name__ == "__main__":
    main()
