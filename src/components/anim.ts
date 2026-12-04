import {createContext, useContext} from 'react';
import {Easing, interpolate, random, spring} from 'remotion';

export const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type SceneCtx = {durationInFrames: number; slotFrames: number; beat: number; index: number; seed: string};
export const SceneContext = createContext<SceneCtx>({durationInFrames: 1, slotFrames: 1, beat: 15, index: 0, seed: 's'});
export const useScene = () => useContext(SceneContext);

export const springAt = (
	frame: number,
	fps: number,
	delay = 0,
	config: Partial<{damping: number; stiffness: number; mass: number}> = {},
) => spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 170, mass: 0.8, ...config}});

export const ease = (frame: number, input: [number, number], output: [number, number], easing = Easing.out(Easing.cubic)) =>
	interpolate(frame, input, output, {...CLAMP, easing});

/** Pulso curto a cada batida (para "respirar" no ritmo). */
export const beatPulse = (frame: number, beat: number, amount = 0.025) => {
	const p = (frame % beat) / beat;
	return 1 + amount * Math.exp(-p * 7);
};

export const rand = (seed: string | number, i: number | string = 0) => random(`${seed}-${i}`);

/** Escolhe texto escuro ou claro conforme a luminância do fundo. */
export const inkOn = (hex: string) => {
	const n = parseInt(hex.slice(1), 16);
	const r = (n >> 16) & 255;
	const g = (n >> 8) & 255;
	const b = n & 255;
	return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#14001F' : '#FFFFFF';
};

/** Tamanho de fonte que encolhe conforme o texto cresce. */
export const autoSize = (text: string, max: number, min: number, k: number) =>
	Math.max(min, Math.min(max, k / Math.sqrt(Math.max(1, text.length))));
