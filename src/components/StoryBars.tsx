import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ACTS} from '../config';
import {TIMELINE} from '../timeline';

/** Barrinhas de progresso no topo, estilo Stories/Wrapped (uma por ato). */
export const StoryBars: React.FC = () => {
	const frame = useCurrentFrame();
	const {actStart, total} = TIMELINE;
	const acts = ACTS.filter((a) => actStart[a] !== undefined);
	const finalStart = actStart.final ?? total;
	if (frame >= finalStart) return null;
	const fade = interpolate(frame, [0, 20, finalStart - 15, finalStart], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: fade}}>
			<div style={{position: 'absolute', top: 54, left: 40, right: 40, display: 'flex', gap: 10}}>
				{acts.map((a, i) => {
					const start = actStart[a];
					const end = i + 1 < acts.length ? actStart[acts[i + 1]] : total;
					const p = interpolate(frame, [start, end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
					return (
						<div key={a} style={{flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.35)', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.3)'}}>
							<div style={{width: `${p * 100}%`, height: '100%', background: '#fff'}} />
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
