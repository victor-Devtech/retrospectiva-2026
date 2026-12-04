"""Estima o BPM (e a primeira batida forte) de uma música para preencher MUSIC_TRACKS em src/config.ts.

Uso:  python scripts/detect_bpm.py public/midia/minha-musica.mp3 [--energia]
Usa o ffmpeg que vem junto com o Remotion (npx remotion ffmpeg), então não precisa instalar nada.
Com --energia, imprime também a energia a cada 2 s (ajuda a achar refrão/drop).
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

SR = 11025
HOP = 128


def decode(path: str) -> np.ndarray:
    tmp = os.path.join(tempfile.mkdtemp(), 'audio.wav')
    npx = 'npx.cmd' if os.name == 'nt' else 'npx'
    subprocess.run([npx, 'remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', path, '-ac', '1', '-ar', str(SR), tmp], check=True)
    with wave.open(tmp) as w:
        data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
    return data / 32768.0


def onset_envelope(x: np.ndarray) -> np.ndarray:
    win = np.hanning(1024)
    frames = np.lib.stride_tricks.sliding_window_view(x, 1024)[::HOP] * win
    mag = np.log1p(np.abs(np.fft.rfft(frames, axis=1)))
    flux = np.maximum(0, np.diff(mag, axis=0)).sum(axis=1)
    flux -= np.convolve(flux, np.ones(32) / 32, mode='same')
    return np.maximum(flux, 0)


def comb_score(env: np.ndarray, period: float) -> tuple[float, float]:
    """Melhor alinhamento de uma grade de batidas com `period` quadros; devolve (score, fase)."""
    n = int((len(env) - 1) / period)
    k = np.arange(n) * period
    best, best_phase = -1.0, 0.0
    for phase in np.arange(0, period, 0.5):
        idx = np.round(k + phase).astype(int)
        idx = idx[idx < len(env)]
        s = env[idx].mean()
        if s > best:
            best, best_phase = s, phase
    return best, best_phase


def main() -> None:
    path = sys.argv[1]
    x = decode(path)
    env = onset_envelope(x)
    fps = SR / HOP
    # 1) Estimativa grossa por autocorrelação.
    ac = np.correlate(env, env, mode='full')[len(env) - 1:]
    lags = np.arange(len(ac))
    bpms = 60 * fps / np.maximum(lags, 1)
    mask = (bpms >= 70) & (bpms <= 180)
    weight = np.exp(-0.5 * (np.log2(bpms / 120) / 0.9) ** 2)
    lag = int(np.argmax(np.where(mask, ac * weight, 0)))
    coarse = 60 * fps / lag
    # 2) Refinamento: grade de batidas sobre a música inteira, em passos de 0,05 BPM.
    best = (-1.0, coarse, 0.0)
    for bpm in np.arange(coarse * 0.96, coarse * 1.04, 0.05):
        s, ph = comb_score(env, 60 * fps / bpm)
        if s > best[0]:
            best = (s, bpm, ph)
    _, bpm, phase = best
    first = phase / fps
    print(f'Duração: {len(x) / SR:.1f}s')
    print(f'BPM: {bpm:.2f}  (grosso: {coarse:.1f}; se o ritmo parecer lento/rápido demais, tente {bpm / 2:.2f} ou {bpm * 2:.2f})')
    print(f'Primeira batida em ~{first:.3f}s  → startFromSeconds: {first:.3f} (ou + múltiplos de {60 / bpm:.4f}s)')
    if '--energia' in sys.argv:
        seg = SR * 2
        rms = [float(np.sqrt(np.mean(x[i:i + seg] ** 2))) for i in range(0, len(x) - seg, seg)]
        top = max(rms)
        for i, r in enumerate(rms):
            print(f'{i * 2:4d}s {"#" * int(40 * r / top)}')


if __name__ == '__main__':
    main()
