"""Original synthesized beats for Credit Architecture Reels (no samples, royalty-free).
Usage: python3 beat.py <variant 0-2> <seconds> <out.wav>
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR = 44100
rng = np.random.default_rng(7)

VARIANTS = [
    # bpm, root midi, chord progression (semitone offsets from root, minor-ish), name
    dict(bpm=96, root=45, prog=[[0, 3, 7, 10], [-4, 0, 3, 7], [-7, -3, 0, 3], [-2, 2, 5, 9]], name="blueprint"),
    dict(bpm=102, root=43, prog=[[0, 3, 7, 14], [5, 8, 12, 15], [-2, 2, 5, 9], [3, 7, 10, 14]], name="foundation"),
    dict(bpm=90, root=47, prog=[[0, 4, 7, 11], [-3, 0, 4, 7], [-8, -5, -1, 2], [-5, -1, 2, 5]], name="steel"),
]


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, cut):
    b, a = butter(2, cut / (SR / 2), "low")
    return lfilter(b, a, x)


def hp(x, cut):
    b, a = butter(2, cut / (SR / 2), "high")
    return lfilter(b, a, x)


def env(n, a=0.005, d=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / d)
    return e


def kick(n):
    t = np.arange(n) / SR
    f = 45 + 110 * np.exp(-t * 35)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 7) * 1.0


def snare(n):
    t = np.arange(n) / SR
    noise = hp(rng.standard_normal(n), 1500) * np.exp(-t * 18)
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25)
    return 0.45 * noise + 0.3 * tone


def hat(n, open_=False):
    t = np.arange(n) / SR
    noise = hp(rng.standard_normal(n), 7000)
    return noise * np.exp(-t * (12 if open_ else 60)) * 0.18


def pad_note(freq, n):
    t = np.arange(n) / SR
    s = np.zeros(n)
    for det in (-0.12, 0.0, 0.12):
        f = freq * 2 ** (det / 12)
        s += 2 * ((t * f) % 1) - 1  # saw
    s = lp(s / 3, 1400)
    a = np.minimum(1, t / 0.25) * np.minimum(1, (n / SR - t) / 0.3)
    return s * a


def bass_note(freq, n):
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(4 * np.pi * freq * t)
    return s * env(n, 0.01, 0.35)


def pluck(freq, n):
    t = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * freq * t)) * 0.5 + np.sin(2 * np.pi * freq * t)
    return lp(s, 3000) * env(n, 0.002, 0.18)


def add(buf, x, start):
    if start >= len(buf):
        return
    end = min(len(buf), start + len(x))
    buf[start:end] += x[: end - start]


def render(v, seconds):
    bpm = v["bpm"]
    beat = 60 / bpm
    step = beat / 4  # 16th
    n = int(seconds * SR) + SR
    drums = np.zeros(n)
    music = np.zeros(n)
    bass = np.zeros(n)
    total_steps = int(seconds / step) + 1
    bar_steps = 16
    root = v["root"]
    prog = v["prog"]
    # melody motif (scale degrees offsets from chord root)
    motif = [12, None, 15, None, 19, None, 17, 15, None, 12, None, 10, 12, None, None, None]

    for s in range(total_steps):
        t0 = int(s * step * SR)
        pos = s % bar_steps
        bar = s // bar_steps
        chord = prog[bar % len(prog)]
        intro = s < bar_steps // 2  # first half-bar: hats + pad only (hook lands clean)
        # drums
        if not intro:
            if pos in (0, 7, 10):
                add(drums, kick(int(0.5 * SR)), t0)
            if pos in (4, 12):
                add(drums, snare(int(0.3 * SR)), t0)
        if pos % 2 == 0 or (pos in (13, 15) and not intro):
            add(drums, hat(int(0.12 * SR), open_=(pos == 14)), t0)
        # pad once per bar
        if pos == 0:
            dur = int(bar_steps * step * SR)
            for c in chord:
                add(music, pad_note(mtof(root + 12 + c), dur) * 0.09, t0)
        # bass
        if not intro and pos in (0, 3, 8, 11):
            add(bass, bass_note(mtof(root - 12 + chord[0]), int(step * 3 * SR)) * 0.5, t0)
        # pluck melody from bar 2
        m = motif[pos]
        if bar >= 1 and m is not None:
            add(music, pluck(mtof(root + chord[0] + m), int(0.4 * SR)) * 0.12, t0)

    # sidechain-ish pump on music from kick steps
    pump = np.ones(n)
    for s in range(total_steps):
        if s % bar_steps in (0, 7, 10) and s >= bar_steps // 2:
            t0 = int(s * step * SR)
            L = int(0.25 * SR)
            seg = 1 - 0.45 * np.exp(-np.arange(L) / SR * 14)
            e = min(n, t0 + L)
            pump[t0:e] = np.minimum(pump[t0:e], seg[: e - t0])
    mix = drums * 0.8 + (music + bass) * pump
    mix = mix[: int(seconds * SR)]
    # simple stereo widening: delayed copy of music on right
    d = int(0.012 * SR)
    mus = (music * pump)[: len(mix)]
    left = mix
    right = mix - mus + np.concatenate([np.zeros(d), mus[:-d]])
    st = np.stack([left, right], 1)
    # fades
    fi = int(0.05 * SR)
    fo = int(1.2 * SR)
    st[:fi] *= np.linspace(0, 1, fi)[:, None]
    st[-fo:] *= np.linspace(1, 0, fo)[:, None]
    st = np.tanh(st * 1.6) / np.tanh(1.6)
    st *= 0.89 / np.max(np.abs(st))
    return (st * 32767).astype(np.int16)


if __name__ == "__main__":
    v = VARIANTS[int(sys.argv[1]) % len(VARIANTS)]
    secs = float(sys.argv[2])
    wavfile.write(sys.argv[3], SR, render(v, secs))
