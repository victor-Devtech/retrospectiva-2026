import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {FONT} from '../theme';
import {CLAMP, autoSize, rand} from './anim';
import {aspect, Photo} from './Photo';

/** Polaroid com fita adesiva e legenda escrita à mão (que vai "sendo escrita"). */
export const Polaroid: React.FC<{
	file: string;
	width: number;
	caption?: string;
	captionDelay?: number;
	style?: React.CSSProperties;
	tape?: boolean;
}> = ({file, width, caption, captionDelay = 10, style, tape = true}) => {
	const frame = useCurrentFrame();
	const pad = Math.round(width * 0.045);
	const photoW = width - pad * 2;
	const photoH = photoW * Math.min(1.3, Math.max(0.78, aspect(file)));
	const fontSize = caption ? autoSize(caption, width * 0.085, width * 0.055, width * 0.45) : 0;
	// Estima quantas linhas a legenda vai ocupar (Caveat ≈ 0.42em por caractere).
	const charsPerLine = (width - pad * 4) / (fontSize * 0.42 || 1);
	const lines = caption ? Math.ceil(caption.length / charsPerLine) : 0;
	const bottom = caption ? Math.max(pad * 3, lines * fontSize * 1.1 + pad * 1.6) : pad * 3.2;
	const reveal = interpolate(frame, [captionDelay, captionDelay + 22], [100, 0], CLAMP);
	const tapeRot = (rand(file, 'tape') - 0.5) * 16;

	return (
		<div
			style={{
				width,
				padding: pad,
				paddingBottom: 0,
				background: '#FBF8F1',
				boxShadow: '0 30px 70px rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.3)',
				borderRadius: 6,
				position: 'relative',
				...style,
			}}
		>
			<Photo file={file} kenBurns={0.08} style={{width: photoW, height: photoH, background: '#222'}} />
			<div
				style={{
					height: bottom,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					textAlign: 'center',
					fontFamily: FONT.hand,
					fontWeight: 700,
					fontSize,
					lineHeight: 1.05,
					color: '#1E1A2E',
					padding: `0 ${pad}px`,
					clipPath: `inset(0 ${reveal}% 0 0)`,
				}}
			>
				{caption}
			</div>
			{tape ? (
				<div
					style={{
						position: 'absolute',
						top: -pad * 0.9,
						left: '50%',
						width: width * 0.32,
						height: pad * 1.9,
						transform: `translateX(-50%) rotate(${tapeRot}deg)`,
						background: 'rgba(255, 244, 200, 0.6)',
						boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
					}}
				/>
			) : null}
		</div>
	);
};
