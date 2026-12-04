import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {EntryType} from '../scenes/types';
import {CLAMP, rand, springAt} from './anim';

/** Transição de entrada da cena (os cortes são secos, na batida; a "energia" vem daqui). */
export const Entry: React.FC<{type: EntryType; bg?: string; children: React.ReactNode}> = ({type, bg, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s = springAt(frame, fps, 0, {damping: 18, stiffness: 210});
	let style: React.CSSProperties = {};
	let flash = 0;

	switch (type) {
		case 'flash':
			flash = interpolate(frame, [0, 7], [0.95, 0], CLAMP);
			style = {transform: `scale(${interpolate(frame, [0, 10], [1.14, 1], {...CLAMP, easing: Easing.out(Easing.cubic)})})`};
			break;
		case 'zoom':
			style = {
				transform: `scale(${interpolate(s, [0, 1], [1.5, 1])})`,
				filter: `blur(${interpolate(frame, [0, 8], [16, 0], CLAMP)}px)`,
			};
			break;
		case 'slide': {
			const t = interpolate(frame, [0, 9], [1, 0], {...CLAMP, easing: Easing.out(Easing.exp)});
			style = {transform: `translateX(${t * 55}%) scale(${1 + t * 0.25})`, filter: `blur(${t * 24}px)`};
			break;
		}
		case 'whip': {
			const t = interpolate(frame, [0, 8], [1, 0], {...CLAMP, easing: Easing.out(Easing.exp)});
			style = {transform: `translateX(${-t * 60}%) skewX(${t * 14}deg) scale(${1 + t * 0.3})`, filter: `blur(${t * 30}px)`};
			break;
		}
		case 'drop':
			style = {transform: `translateY(${interpolate(s, [0, 1], [-45, 0])}%) rotate(${interpolate(s, [0, 1], [-7, 0])}deg) scale(${interpolate(s, [0, 1], [1.3, 1])})`};
			break;
		case 'glitch': {
			const on = frame < 9;
			style = on
				? {
						transform: `translate(${(rand('gx', frame) - 0.5) * 90}px, ${(rand('gy', frame) - 0.5) * 40}px) scale(1.05)`,
						filter: `hue-rotate(${rand('gh', frame) * 360}deg) saturate(2.2) contrast(1.3)`,
					}
				: {};
			flash = frame < 3 ? 0.55 : 0;
			break;
		}
		case 'fade':
			style = {opacity: interpolate(frame, [0, 12], [0, 1], CLAMP)};
			break;
		case 'none':
			break;
	}

	return (
		<AbsoluteFill style={{overflow: 'hidden', opacity: style.opacity}}>
			{bg ? <AbsoluteFill style={{background: bg}} /> : null}
			<AbsoluteFill style={{...style, opacity: undefined}}>{children}</AbsoluteFill>
			{flash > 0 ? <AbsoluteFill style={{background: 'white', opacity: flash}} /> : null}
		</AbsoluteFill>
	);
};
