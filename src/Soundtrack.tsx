import React from 'react';
import {Audio} from '@remotion/media';
import {interpolate, Sequence} from 'remotion';
import {DUCK_LEVEL, FPS, MUSIC_TRACKS} from './config';
import {src} from './media';
import {TIMELINE} from './timeline';

const CROSSFADE = Math.round(FPS * 1.5);
const DUCK_RAMP = 8;

/** Janelas em que a música deve abaixar: vídeos com fala/risada e efeitos pontuais. */
const duckWindows = (() => {
	const w: {from: number; to: number; level: number}[] = [];
	for (const t of TIMELINE.scenes) {
		const s = t.scene;
		if (s.type === 'video' && s.audio === 'duck') {
			w.push({from: t.from, to: t.from + t.slotFrames, level: s.look === 'meme' ? 0.03 : DUCK_LEVEL});
		}
		if (s.musicDip) {
			const from = t.from + Math.round(s.musicDip.atBeat * t.beat);
			w.push({from, to: from + Math.round(s.musicDip.beats * t.beat), level: s.musicDip.level});
		}
	}
	return w;
})();

/** Multiplicador de volume no quadro absoluto `f` (1 = sem ducking). */
export const duckAt = (f: number) => {
	let v = 1;
	for (const w of duckWindows) {
		const env = interpolate(f, [w.from - DUCK_RAMP, w.from, w.to, w.to + DUCK_RAMP], [1, w.level, w.level, 1], {
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		});
		v = Math.min(v, env);
	}
	return v;
};

/** Trilha sonora: faixas em sequência com crossfade entre atos, ducking e fade final. */
export const Soundtrack: React.FC = () => {
	if (MUSIC_TRACKS.length === 0) return null;
	const {trackStart, total} = TIMELINE;
	return (
		<>
			{MUSIC_TRACKS.map((track, i) => {
				const from = trackStart[i];
				const isLast = i === MUSIC_TRACKS.length - 1;
				const to = isLast ? total : Math.min(total, trackStart[i + 1] + CROSSFADE);
				const dur = to - from;
				const base = track.volume ?? 0.9;
				return (
					<Sequence key={`${track.file}-${i}`} from={from} durationInFrames={dur} name={`Música: ${track.file}`}>
						<Audio
							src={src(track.file)}
							trimBefore={Math.round((track.startFromSeconds ?? 0) * FPS)}
							volume={(f) => {
								const fadeIn = i === 0 ? interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp'}) : interpolate(f, [0, CROSSFADE], [0, 1], {extrapolateRight: 'clamp'});
								const fadeOut = isLast
									? interpolate(f, [dur - FPS * 3, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
									: interpolate(f, [dur - CROSSFADE, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
								return base * fadeIn * fadeOut * duckAt(from + f);
							}}
						/>
					</Sequence>
				);
			})}
		</>
	);
};
