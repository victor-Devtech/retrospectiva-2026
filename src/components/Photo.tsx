import React from 'react';
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import {HEIGHT, WIDTH} from '../config';
import {info, src} from '../media';
import {CLAMP, rand, useScene} from './anim';

/** Foto com movimento de câmera (Ken Burns: zoom lento + pan). */
export const Photo: React.FC<{
	file: string;
	fit?: 'cover' | 'contain';
	kenBurns?: number;
	style?: React.CSSProperties;
	imgStyle?: React.CSSProperties;
}> = ({file, fit = 'cover', kenBurns = 0.1, style, imgStyle}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useScene();
	const p = interpolate(frame, [0, durationInFrames], [0, 1], CLAMP);
	const zoomIn = rand(file, 'z') > 0.35;
	const scale = zoomIn ? 1 + kenBurns * p : 1 + kenBurns * (1 - p);
	const dx = (rand(file, 'x') - 0.5) * kenBurns * 300 * p;
	const dy = (rand(file, 'y') - 0.5) * kenBurns * 200 * p;
	return (
		<div style={{overflow: 'hidden', position: 'relative', ...style}}>
			<Img
				src={src(file)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: fit,
					objectPosition: 'center 35%',
					transform: `translate(${dx}px, ${dy}px) scale(${kenBurns ? scale + 0.02 : 1})`,
					...imgStyle,
				}}
			/>
		</div>
	);
};

/** Fundo com a própria foto desfocada (preenche a tela sem cortar ninguém). */
export const BlurBg: React.FC<{file: string; dim?: number; warm?: boolean}> = ({file, dim = 0.55, warm}) => (
	<AbsoluteFill>
		<Img
			src={src(file)}
			style={{
				width: '100%',
				height: '100%',
				objectFit: 'cover',
				transform: 'scale(1.3)',
				filter: `blur(48px) brightness(${dim}) saturate(${warm ? 0.9 : 1.4})${warm ? ' sepia(0.35)' : ''}`,
			}}
		/>
	</AbsoluteFill>
);

/** Altura / largura. */
export const aspect = (file: string) => {
	const m = info(file);
	return m.height / m.width;
};

/** Fotos deitadas (16:9, 4:3) ocupam a TV inteira; as em pé ficam de lado, com a legenda ao lado. */
export const photoLayout = (file: string): 'full' | 'side' => (aspect(file) <= 0.8 ? 'full' : 'side');

/** Em layout "side", a foto alterna de lado a cada cena (esquerda/direita) para dar ritmo. */
export const useSide = (): 'left' | 'right' => (useScene().index % 2 === 0 ? 'left' : 'right');

/** Centro horizontal da metade em que a foto fica. */
export const sideCenter = (side: 'left' | 'right') => (side === 'left' ? WIDTH * 0.3 : WIDTH * 0.7);

/**
 * Foto principal das cenas rápidas: fotos deitadas ocupam a tela inteira;
 * fotos em pé entram numa moldura de um lado, sobre o fundo desfocado.
 */
export const FramedPhoto: React.FC<{file: string; accent: string; side?: 'left' | 'right'}> = ({file, accent, side = 'left'}) => {
	const a = aspect(file);
	if (photoLayout(file) === 'full') {
		return (
			<AbsoluteFill>
				<Photo file={file} kenBurns={0.1} style={{width: '100%', height: '100%'}} />
				<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)'}} />
			</AbsoluteFill>
		);
	}
	const maxW = 860;
	const maxH = 900;
	let h = maxH;
	let w = h / a;
	if (w > maxW) {
		w = maxW;
		h = w * a;
	}
	const tilt = (rand(file, 't') - 0.5) * 5;
	return (
		<AbsoluteFill>
			<BlurBg file={file} />
			<div
				style={{
					position: 'absolute',
					left: sideCenter(side) - w / 2,
					top: (HEIGHT - h) / 2,
					width: w,
					height: h,
					transform: `rotate(${tilt}deg)`,
					borderRadius: 26,
					border: `12px solid ${accent}`,
					boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
					overflow: 'hidden',
				}}
			>
				<Photo file={file} kenBurns={0.1} style={{width: '100%', height: '100%'}} />
			</div>
		</AbsoluteFill>
	);
};

/** Largura de Polaroid para que ela tenha mais ou menos `height` de altura. */
export const polaroidWidthFor = (file: string, height: number) => {
	const a = Math.min(1.3, Math.max(0.78, aspect(file)));
	return Math.round(height / (0.91 * a + 0.16));
};
