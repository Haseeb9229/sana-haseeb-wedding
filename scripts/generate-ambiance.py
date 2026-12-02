"""Generate a soft royalty-free ambient WAV for the wedding invitation."""
from __future__ import annotations

import math
import os
import struct
import wave

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "wedding-ambiance.wav")
SR = 44100
DURATION = 28.0
N = int(SR * DURATION)

VOICES = [
    # freq, amp, phase, tremolo_hz, tremolo_depth
    (130.81, 0.10, 0.0, 0.07, 0.25),
    (164.81, 0.08, 0.3, 0.09, 0.22),
    (196.00, 0.07, 0.7, 0.06, 0.20),
    (261.63, 0.06, 1.1, 0.08, 0.28),
    (329.63, 0.045, 1.6, 0.11, 0.25),
    (392.00, 0.03, 2.0, 0.05, 0.18),
    (523.25, 0.018, 0.5, 0.13, 0.3),
]

FADE = int(SR * 1.5)


def main() -> None:
    frames = bytearray()
    for i in range(N):
        t = i / SR
        breath = 0.72 + 0.28 * math.sin(2 * math.pi * 0.035 * t)
        sample = 0.0
        for freq, amp, phase, trem_hz, trem_depth in VOICES:
            trem = 1.0 - trem_depth * 0.5 * (1 + math.sin(2 * math.pi * trem_hz * t + phase))
            detune = 1.0 + 0.0015 * math.sin(2 * math.pi * 0.04 * t + phase)
            sample += amp * trem * math.sin(2 * math.pi * freq * detune * t + phase)

        noise = ((i * 1103515245 + 12345) & 0x7FFFFFFF) / 0x7FFFFFFF - 0.5
        sample = sample * breath + noise * 0.008

        env = 1.0
        if i < FADE:
            env = i / FADE
        elif i > N - FADE:
            env = (N - i) / FADE

        sample = math.tanh(sample * env * 0.55 * 1.2)
        val = max(-1.0, min(1.0, sample))
        frames.extend(struct.pack("<h", int(val * 32767)))

    out = os.path.abspath(OUT)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with wave.open(out, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(frames)

    print(f"wrote {out} ({os.path.getsize(out)} bytes)")


if __name__ == "__main__":
    main()
