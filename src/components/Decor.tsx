import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEIGHT, WIDTH} from '../config';
import {FUTURE, type Palette} from '../theme';
import {CLAMP, rand} from './anim';

/** Fundo Wrapped: cor chapada + formas geométricas em movimento. */
export const Backdrop: React.FC<{palette: Palette; seed: string}> = ({palette, seed}) => {
	const frame = useCurrentFrame();
	const t = frame / 30;
	const shapes = [0, 1, 2, 3].map((i) => {
		const x = rand(seed, `x${i}`) * WIDTH;
		const y = rand(seed, `y${i}`) * HEIGHT;
		const size = 320 + rand(seed, `s${i}`) * 420;
		const kind = Math.floor(rand(seed, `k${i}`) * 3);
		return {
			x: x + Math.sin(t * 0.7 + i) * 70,
			y: y + Math.cos(t * 0.5 + i * 2) * 90,
			size,
			kind,
			rot: t * (i % 2 ? 14 : -10) + i * 40,
		};
	});
	return (
		<AbsoluteFill style={{background: palette.bg, overflow: 'hidden'}}>
			{shapes.map((s, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: s.x - s.size / 2,
						top: s.y - s.size / 2,
						width: s.size,
						height: s.size,
						transform: `rotate(${s.rot}deg)`,
						borderRadius: s.kind === 0 ? '50%' : s.kind === 1 ? '22%' : '50%',
						background: s.kind === 2 ? 'transparent' : palette.accent,
						border: s.kind === 2 ? `46px solid ${palette.accent}` : undefined,
						opacity: 0.85,
					}}
				/>
			))}
		</AbsoluteFill>
	);
};

/** Granulação de filme. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.14}) => {
	const frame = useCurrentFrame();
	const id = 'grain-filter';
	return (
		<AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
			<svg width={WIDTH} height={HEIGHT}>
				<filter id={id}>
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(frame / 2) % 60} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter={`url(#${id})`} />
			</svg>
		</AbsoluteFill>
	);
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.65}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`, pointerEvents: 'none'}} />
);

/** Tarjas pretas de cinema. */
export const Letterbox: React.FC<{size?: number}> = ({size = 120}) => {
	const frame = useCurrentFrame();
	const h = interpolate(frame, [0, 14], [0, size], CLAMP);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{position: 'absolute', top: 0, left: 0, right: 0, height: h, background: '#000'}} />
			<div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: h, background: '#000'}} />
		</AbsoluteFill>
	);
};

/** Vazamento de luz quente (vibe filme analógico). */
export const LightLeak: React.FC<{seed: string}> = ({seed}) => {
	const frame = useCurrentFrame();
	const x = 30 + Math.sin(frame / 40 + rand(seed, 'l') * 6) * 40;
	const y = 20 + Math.cos(frame / 55) * 25;
	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(circle at ${x}% ${y}%, rgba(255,170,80,0.32), rgba(255,90,60,0.12) 35%, rgba(0,0,0,0) 60%)`,
				mixBlendMode: 'screen',
				pointerEvents: 'none',
			}}
		/>
	);
};

/** Confete determinístico (mesmo resultado em todo render). */
export const Confetti: React.FC<{start: number; count?: number; x?: number; y?: number; colors?: string[]; seed?: string; spread?: number}> = ({
	start,
	count = 90,
	x = WIDTH / 2,
	y = HEIGHT / 2,
	colors = ['#FFC94A', '#FF3EA5', '#C6F432', '#4DE8FF', '#FFFFFF', '#8B3DFF'],
	seed = 'c',
	spread = 1,
}) => {
	const frame = useCurrentFrame();
	const t = frame - start;
	if (t < 0) return null;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{new Array(count).fill(0).map((_, i) => {
				const ang = -Math.PI / 2 + (rand(seed, `a${i}`) - 0.5) * Math.PI * 1.5 * spread;
				const speed = 28 + rand(seed, `v${i}`) * 42;
				const k = 0.055;
				const travel = (1 - Math.exp(-k * t)) / k;
				const px = x + Math.cos(ang) * speed * travel;
				const py = y + Math.sin(ang) * speed * travel + 0.35 * t * t * 0.5 + t * 2;
				const size = 14 + rand(seed, `s${i}`) * 16;
				const rot = rand(seed, `r${i}`) * 360 + t * (8 + rand(seed, `w${i}`) * 14);
				const op = interpolate(t, [70, 110], [1, 0], CLAMP);
				const circle = rand(seed, `c${i}`) > 0.7;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: px,
							top: py,
							width: size,
							height: circle ? size : size * 0.45,
							borderRadius: circle ? '50%' : 3,
							background: colors[i % colors.length],
							transform: `rotate(${rot}deg) rotateY(${t * 12 + i * 20}deg)`,
							opacity: op,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};

/** Partículas douradas subindo (atos de futuro e final). */
export const Sparkles: React.FC<{count?: number; color?: string; seed?: string}> = ({count = 40, color = FUTURE.gold, seed = 'sp'}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{new Array(count).fill(0).map((_, i) => {
				const speed = 1.2 + rand(seed, `v${i}`) * 3;
				const x = rand(seed, `x${i}`) * WIDTH + Math.sin(frame / 30 + i) * 20;
				const span = HEIGHT + 180;
				const y = (((rand(seed, `y${i}`) * span - frame * speed) % span) + span) % span - 90;
				const size = 4 + rand(seed, `s${i}`) * 9;
				const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / (8 + (i % 7)) + i));
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							width: size,
							height: size,
							borderRadius: '50%',
							background: color,
							opacity: tw,
							boxShadow: `0 0 ${size * 3}px ${color}`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
