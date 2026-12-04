import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {TextFx} from '../scenes/types';
import {FONT, type Palette} from '../theme';
import {CLAMP, autoSize, inkOn, rand, springAt} from './anim';

/** Palavras que "pulam" uma a uma (tipografia animada estilo Wrapped). */
export const PopWords: React.FC<{
	text: string;
	delay?: number;
	stagger?: number;
	fx?: TextFx;
	style?: React.CSSProperties;
}> = ({text, delay = 0, stagger = 2.5, fx = 'pop', style}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const words = text.split(' ');
	return (
		<span style={style}>
			{words.map((w, i) => {
				const d = delay + (fx === 'stamp' ? 0 : i * stagger);
				const s = springAt(frame, fps, d, fx === 'stamp' ? {damping: 11, stiffness: 260} : {damping: 12, stiffness: 200});
				const scale = fx === 'stamp' ? interpolate(s, [0, 1], [2.6, 1]) : interpolate(s, [0, 1], [0.2, 1]);
				const rot = fx === 'stamp' ? 0 : interpolate(s, [0, 1], [(rand(text, i) - 0.5) * 40, 0]);
				const shakeAmp = fx === 'shake' ? interpolate(frame - d, [0, 25], [14, 0], CLAMP) : 0;
				const sx = Math.sin((frame + i * 3) * 2.3) * shakeAmp;
				const sy = Math.cos((frame + i * 5) * 2.9) * shakeAmp;
				return (
					<span
						key={i}
						style={{
							display: 'inline-block',
							opacity: frame < d ? 0 : Math.min(1, s * 1.6),
							transform: `translate(${sx}px, ${sy}px) scale(${scale}) rotate(${rot}deg)`,
							marginRight: '0.24em',
							whiteSpace: 'pre',
						}}
					>
						{w}
					</span>
				);
			})}
		</span>
	);
};

/**
 * Onde a legenda fica na tela 16:9:
 * - bottom / top: faixa centralizada embaixo / em cima (fotos deitadas, tela cheia)
 * - right / left: coluna daquele lado, centralizada na vertical (foto em pé do outro lado)
 */
export type CaptionAlign = 'top' | 'bottom' | 'left' | 'right';

const alignStyle = (align: CaptionAlign): React.CSSProperties => {
	switch (align) {
		case 'bottom':
			return {justifyContent: 'flex-end', padding: '0 120px 80px'};
		case 'top':
			return {justifyContent: 'flex-start', padding: '90px 120px 0'};
		case 'right':
			return {justifyContent: 'center', left: 1000, right: 70, width: 'auto'};
		case 'left':
			return {justifyContent: 'center', left: 70, right: 1000, width: 'auto'};
	}
};

/** Bloco de legenda das cenas rápidas: "adesivo" colorido + subtítulo. */
export const CaptionBlock: React.FC<{
	caption: string;
	sub?: string;
	palette: Palette;
	fx?: TextFx;
	align?: CaptionAlign;
	delay?: number;
	subDelay?: number;
}> = ({caption, sub, palette, fx = 'pop', align = 'bottom', delay = 3, subDelay}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const box = springAt(frame, fps, delay - 2, {damping: 16, stiffness: 220});
	const column = align === 'left' || align === 'right';
	const size = column ? autoSize(caption, 130, 66, 520) : autoSize(caption, 120, 72, 620);
	const tilt = (rand(caption, 'tilt') - 0.5) * 6;
	const sd = subDelay ?? delay + 8 + caption.split(' ').length * 2.5;
	const subS = springAt(frame, fps, sd, {damping: 18});
	const maxWidth = column ? 800 : 1500;
	return (
		<AbsoluteFill
			style={{
				alignItems: 'center',
				...alignStyle(align),
			}}
		>
			<div
				style={{
					background: palette.accent,
					color: inkOn(palette.accent),
					fontFamily: FONT.display,
					fontSize: size,
					lineHeight: 1.02,
					textTransform: 'uppercase',
					textAlign: 'center',
					padding: '18px 34px 14px',
					borderRadius: 22,
					maxWidth,
					transform: `rotate(${tilt}deg) scale(${interpolate(box, [0, 1], [0.6, 1])})`,
					opacity: box,
					boxShadow: `10px 10px 0 ${palette.bg === '#14001F' ? '#FF3EA5' : '#14001F'}`,
				}}
			>
				<PopWords text={caption} delay={delay} fx={fx} />
			</div>
			{sub ? (
				<div
					style={{
						marginTop: 34,
						fontFamily: FONT.body,
						fontWeight: 800,
						fontSize: autoSize(sub, 52, 38, 300),
						color: '#fff',
						textAlign: 'center',
						maxWidth,
						borderRadius: column ? 28 : 999,
						background: 'rgba(10, 0, 20, 0.72)',
						padding: '14px 30px',
						opacity: subS,
						transform: `translateY(${interpolate(subS, [0, 1], [30, 0])}px)`,
					}}
				>
					{sub}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** Texto cinematográfico: surge do desfoque. */
export const CinemaLine: React.FC<{text: string; delay: number; em?: boolean; size?: number; color?: string}> = ({
	text,
	delay,
	em,
	size = 84,
	color = '#F3E9DC',
}) => {
	const frame = useCurrentFrame();
	const t = interpolate(frame, [delay, delay + 22], [0, 1], CLAMP);
	return (
		<div
			style={{
				fontFamily: FONT.serif,
				fontStyle: 'italic',
				fontWeight: em ? 700 : 500,
				fontSize: em ? size * 1.15 : size,
				lineHeight: 1.15,
				color,
				textAlign: 'center',
				opacity: t,
				filter: `blur(${(1 - t) * 12}px)`,
				transform: `translateY(${(1 - t) * 30}px)`,
				textShadow: '0 4px 30px rgba(0,0,0,0.6)',
			}}
		>
			{text}
		</div>
	);
};
