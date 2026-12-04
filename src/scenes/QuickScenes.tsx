import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {HEIGHT, WIDTH} from '../config';
import {CLAMP, beatPulse, ease, inkOn, rand, springAt, useScene} from '../components/anim';
import {Backdrop, Confetti} from '../components/Decor';
import {Entry} from '../components/Entry';
import {FramedPhoto, Photo, photoLayout, sideCenter, useSide} from '../components/Photo';
import {Polaroid} from '../components/Polaroid';
import {CaptionBlock, PopWords, type CaptionAlign} from '../components/Text';
import {FONT, pal, type Palette} from '../theme';
import type {SceneDef} from './types';

type Of<T extends SceneDef['type']> = Extract<SceneDef, {type: T}>;

/** Onde vai a legenda de uma cena com uma foto principal. */
const useCaptionAlign = (file: string): CaptionAlign => {
	const side = useSide();
	if (photoLayout(file) === 'full') return 'bottom';
	return side === 'left' ? 'right' : 'left';
};

// ───────────────────────── ABERTURA ─────────────────────────
export const IntroScene: React.FC<{scene: Of<'intro'>}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const b = Math.floor(frame / beat);
	// Troca a foto do fundo a cada 2 batidas (mais tempo para reconhecer cada momento).
	const flashFile = scene.flashes[Math.floor(frame / (beat * 2)) % scene.flashes.length];
	const words = ['RETRO', 'SPEC', 'TIVA'];
	const pulse = beatPulse(frame, beat, 0.04);
	const yearS = springAt(frame, fps, beat * 7, {damping: 10, stiffness: 180});
	const subS = springAt(frame, fps, beat * 9, {damping: 16});
	const badge = springAt(frame, fps, beat * 11, {damping: 9, stiffness: 160});

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* Flashes de fotos na batida, com cor por cima (duotone). */}
			{frame >= beat ? (
				<AbsoluteFill style={{opacity: 0.75}}>
					<Photo file={flashFile} kenBurns={0.06} style={{width: '100%', height: '100%'}} imgStyle={{filter: 'grayscale(0.4) contrast(1.15)'}} />
					<AbsoluteFill style={{background: pal(Math.floor(frame / (beat * 2)) % 6).bg, mixBlendMode: 'color', opacity: 0.6}} />
					<AbsoluteFill style={{background: 'rgba(0,0,0,0.38)'}} />
				</AbsoluteFill>
			) : null}
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${pulse})`}}>
				<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -40}}>
					<div style={{display: 'flex', alignItems: 'baseline'}}>
						{words.map((w, i) => {
							const s = springAt(frame, fps, beat * (1 + i), {damping: 11, stiffness: 240});
							return (
								<div
									key={w}
									style={{
										fontFamily: FONT.display,
										fontSize: 250,
										lineHeight: 0.95,
										color: pal(b + i).accent,
										opacity: frame < beat * (1 + i) ? 0 : 1,
										transform: `scale(${interpolate(s, [0, 1], [2.4, 1])}) rotate(${(i - 1) * -3}deg)`,
										textShadow: '0 12px 0 rgba(0,0,0,0.35)',
									}}
								>
									{w}
								</div>
							);
						})}
					</div>
					<div
						style={{
							fontFamily: FONT.display,
							fontSize: 300,
							lineHeight: 1,
							color: 'transparent',
							WebkitTextStroke: '8px #fff',
							opacity: frame < beat * 7 ? 0 : 1,
							transform: `scale(${interpolate(yearS, [0, 1], [0.3, 1])})`,
						}}
					>
						2026
					</div>
					<div
						style={{
							marginTop: 6,
							fontFamily: FONT.body,
							fontWeight: 900,
							fontSize: 54,
							letterSpacing: 12,
							color: '#fff',
							opacity: subS,
							transform: `translateY(${interpolate(subS, [0, 1], [40, 0])}px)`,
						}}
					>
						DE UMA AMIZADE
					</div>
				</div>
			</AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					right: 120,
					bottom: 110,
					background: '#FFD60A',
					color: '#14001F',
					fontFamily: FONT.display,
					fontSize: 96,
					padding: '10px 36px',
					borderRadius: 999,
					transform: `rotate(${interpolate(badge, [0, 1], [-200, -10])}deg) scale(${badge})`,
					boxShadow: '8px 8px 0 #FF3EA5',
				}}
			>
				3M + V
			</div>
		</AbsoluteFill>
	);
};

// ───────────────────────── STATS ─────────────────────────
export const StatsScene: React.FC<{scene: Of<'stats'>; palette: Palette}> = ({scene, palette}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const ink = inkOn(palette.bg);
	return (
		<Entry type={scene.entry ?? 'zoom'} bg={palette.bg}>
			<Backdrop palette={{...palette, accent: '#ffffff22'}} seed={scene.id} />
			{/* Título à esquerda */}
			<div style={{position: 'absolute', left: 130, top: 0, bottom: 0, width: 620, display: 'flex', alignItems: 'center'}}>
				<div style={{fontFamily: FONT.display, fontSize: 130, color: ink, lineHeight: 1.02, textTransform: 'uppercase'}}>
					<PopWords text={scene.title} delay={4} />
				</div>
			</div>
			{/* Números à direita */}
			<div style={{position: 'absolute', left: 820, right: 80, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
				{scene.rows.map((r, i) => {
					const d = beat * (1.5 + i * 2.2);
					const s = springAt(frame, fps, d, {damping: 13});
					const num = Number(r.value);
					const shown = Number.isFinite(num) && num > 3 ? Math.round(ease(frame, [d, d + beat * 1.5], [0, num])) : r.value;
					return (
						<div
							key={i}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 34,
								marginBottom: 14,
								opacity: frame < d ? 0 : 1,
								transform: `translateX(${interpolate(s, [0, 1], [500, 0])}px)`,
							}}
						>
							<div
								style={{
									fontFamily: FONT.display,
									fontSize: 140,
									lineHeight: 1.05,
									minWidth: 210,
									textAlign: 'center',
									color: ['#C6F432', '#FFD60A', '#FFFFFF', '#4DE8FF', '#FF3EA5'][i % 5],
									textShadow: '6px 6px 0 #14001F',
								}}
							>
								{shown}
							</div>
							<div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 52, color: ink, lineHeight: 1.1}}>{r.label}</div>
						</div>
					);
				})}
			</div>
		</Entry>
	);
};

// ───────────────────────── FOTO + LEGENDA (cortes rápidos) ─────────────────────────
export const PunchScene: React.FC<{scene: Of<'punch'>; palette: Palette}> = ({scene, palette}) => {
	const frame = useCurrentFrame();
	const {beat} = useScene();
	const side = useSide();
	const align = useCaptionAlign(scene.file);
	return (
		<AbsoluteFill>
			<Entry type={scene.entry ?? 'flash'} bg={palette.bg}>
				<AbsoluteFill style={{transform: `scale(${beatPulse(frame, beat, 0.015)})`}}>
					<FramedPhoto file={scene.file} accent={palette.accent} side={side} />
				</AbsoluteFill>
			</Entry>
			<CaptionBlock caption={scene.caption} sub={scene.sub} palette={palette} fx={scene.fx} align={scene.align ?? align} />
		</AbsoluteFill>
	);
};

// ───────────────────────── CONTADOR "SÓ UMA" ─────────────────────────
export const CounterScene: React.FC<{scene: Of<'counter'>; palette: Palette}> = ({scene, palette}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const side = useSide();
	const full = photoLayout(scene.file) === 'full';
	// Centro da área livre: a tela toda (foto deitada) ou o lado oposto à foto.
	const cx = full ? WIDTH / 2 : sideCenter(side === 'left' ? 'right' : 'left');
	const stepIdx = Math.min(scene.steps.length - 1, Math.floor(frame / beat));
	const stepStart = stepIdx * beat;
	const s = springAt(frame, fps, stepStart, {damping: 9, stiffness: 260});
	const last = stepIdx === scene.steps.length - 1;
	return (
		<AbsoluteFill>
			<Entry type={scene.entry ?? 'slide'} bg={palette.bg}>
				<FramedPhoto file={scene.file} accent={palette.accent} side={side} />
				<AbsoluteFill style={{background: `rgba(10,0,20,${interpolate(frame, [0, beat], [0, 0.45], CLAMP)})`}} />
			</Entry>
			<div style={{position: 'absolute', left: cx - 700, width: 1400, top: 70, display: 'flex', justifyContent: 'center'}}>
				<div
					style={{
						fontFamily: FONT.display,
						fontSize: 120,
						textTransform: 'uppercase',
						background: palette.accent,
						color: inkOn(palette.accent),
						padding: '10px 36px 6px',
						borderRadius: 22,
						transform: 'rotate(-3deg)',
						boxShadow: '10px 10px 0 #14001F',
					}}
				>
					<PopWords text={scene.caption} delay={3} fx="stamp" />
				</div>
			</div>
			<div style={{position: 'absolute', left: cx - 500, width: 1000, top: 0, bottom: 0, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
				<div
					style={{
						fontFamily: FONT.display,
						fontSize: last ? 470 : 420,
						lineHeight: 1,
						color: last ? '#FF3EA5' : '#fff',
						WebkitTextStroke: last ? '10px #fff' : '10px #14001F',
						transform: `scale(${interpolate(s, [0, 1], [2.2, 1])}) rotate(${(rand('cnt', stepIdx) - 0.5) * 24}deg)`,
						textShadow: '0 20px 60px rgba(0,0,0,0.6)',
						marginTop: 60,
					}}
				>
					{scene.steps[stepIdx]}
				</div>
			</div>
			{last ? (
				<div style={{position: 'absolute', left: cx - 700, width: 1400, bottom: 70, display: 'flex', justifyContent: 'center'}}>
					<div style={{fontFamily: FONT.body, fontWeight: 900, fontSize: 60, color: '#fff', background: '#14001F', padding: '14px 34px', borderRadius: 999}}>
						<PopWords text={scene.punchline} delay={stepStart + 4} />
					</div>
				</div>
			) : null}
		</AbsoluteFill>
	);
};

// ───────────────────────── "SEU GÊNERO DO ANO" ─────────────────────────
export const GenreScene: React.FC<{scene: Of<'genre'>}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const landAt = beat * 3.5;
	const landed = frame >= landAt;
	const cycle = Math.floor(frame / 4);
	const p = landed ? pal(0) : pal(cycle + 1);
	const word = landed ? scene.answer : scene.fakes[cycle % scene.fakes.length];
	const s = springAt(frame, fps, landAt, {damping: 8, stiffness: 220});
	const titleS = springAt(frame, fps, 2, {damping: 15});
	return (
		<Entry type={scene.entry ?? 'flash'} bg={p.bg}>
			<Backdrop palette={p} seed={landed ? 'genre-land' : `genre-${cycle}`} />
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
				<div
					style={{
						fontFamily: FONT.body,
						fontWeight: 900,
						fontSize: 70,
						color: inkOn(p.bg),
						opacity: titleS,
						transform: `translateY(${interpolate(titleS, [0, 1], [-40, 0])}px)`,
						marginBottom: 30,
					}}
				>
					{scene.title}
				</div>
				<div
					style={{
						fontFamily: FONT.display,
						fontSize: landed ? 280 : 200,
						lineHeight: 1,
						color: landed ? '#14001F' : inkOn(p.bg),
						background: landed ? '#C6F432' : 'transparent',
						padding: landed ? '10px 60px' : 0,
						borderRadius: 30,
						transform: landed ? `scale(${interpolate(s, [0, 1], [2.5, 1])}) rotate(-4deg)` : `translateY(${(frame % 4) * -6}px)`,
						textDecoration: landed ? 'none' : 'line-through',
						opacity: landed ? 1 : 0.85,
						boxShadow: landed ? '14px 14px 0 #FF3EA5' : 'none',
					}}
				>
					{word}
				</div>
				<div style={{height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
					{landed ? (
						<div
							style={{
								marginTop: 50,
								fontFamily: FONT.body,
								fontWeight: 900,
								fontSize: 58,
								color: '#fff',
								opacity: interpolate(frame, [landAt + 10, landAt + 20], [0, 1], CLAMP),
							}}
						>
							{scene.sub} <span style={{opacity: interpolate(frame, [landAt + 14, landAt + 24], [0, 1], CLAMP)}}>🍔🥥🍫🍦🍢</span>
						</div>
					) : null}
				</div>
			</AbsoluteFill>
			<Confetti start={landAt} y={HEIGHT / 2} seed="genre" />
		</Entry>
	);
};

// ───────────────────────── MOSAICO (grade 3x3) ─────────────────────────
export const MosaicScene: React.FC<{scene: Of<'mosaic'>; palette: Palette}> = ({scene, palette}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const tile = 284;
	const gap = 20;
	const gridW = tile * 3 + gap * 2;
	const captionAt = Math.round((scene.files.length * beat) / 2 + beat * 0.5);
	return (
		<AbsoluteFill>
			<Entry type={scene.entry ?? 'zoom'} bg={palette.bg}>
				<Backdrop palette={{...palette, accent: '#FF3EA533'}} seed={scene.id} />
				<div style={{position: 'absolute', left: 120, top: (HEIGHT - gridW) / 2, width: gridW, display: 'flex', flexWrap: 'wrap', gap}}>
					{scene.files.map((f, i) => {
						const d = Math.round((i * beat) / 2);
						const s = springAt(frame, fps, d, {damping: 12, stiffness: 220});
						return (
							<div
								key={f}
								style={{
									width: tile,
									height: tile,
									borderRadius: 26,
									overflow: 'hidden',
									border: `8px solid ${pal(i).accent}`,
									opacity: frame < d ? 0 : 1,
									transform: `scale(${s}) rotate(${interpolate(s, [0, 1], [(rand(f, 'r') - 0.5) * 50, (rand(f, 'r2') - 0.5) * 6])}deg)`,
								}}
							>
								<Photo file={f} kenBurns={0.15} style={{width: '100%', height: '100%'}} />
							</div>
						);
					})}
				</div>
			</Entry>
			{frame >= captionAt - 3 ? (
				<CaptionBlock caption={scene.caption} sub={scene.sub} palette={palette} delay={captionAt} fx="stamp" subDelay={captionAt + 10} align="right" />
			) : null}
		</AbsoluteFill>
	);
};

// ───────────────────────── COLAGEM DE POLAROIDS ─────────────────────────
// Posições (centro x/y, largura, rotação) pensadas para 1920x1080, deixando a parte de baixo para a legenda.
type Slot = {x: number; y: number; w: number; r: number};
const SLOTS: Record<number, Slot[]> = {
	1: [{x: 960, y: 430, w: 560, r: -3}],
	2: [
		{x: 700, y: 420, w: 520, r: -6},
		{x: 1220, y: 450, w: 520, r: 5},
	],
	3: [
		{x: 510, y: 430, w: 470, r: -7},
		{x: 960, y: 400, w: 480, r: 3},
		{x: 1410, y: 440, w: 470, r: 6},
	],
	4: [
		{x: 390, y: 420, w: 430, r: -6},
		{x: 770, y: 450, w: 430, r: 5},
		{x: 1150, y: 410, w: 430, r: -3},
		{x: 1530, y: 445, w: 430, r: 6},
	],
	5: [
		{x: 300, y: 410, w: 400, r: -6},
		{x: 630, y: 450, w: 400, r: 5},
		{x: 960, y: 400, w: 410, r: -2},
		{x: 1290, y: 450, w: 400, r: 4},
		{x: 1620, y: 415, w: 400, r: -5},
	],
	6: [
		{x: 220, y: 400, w: 360, r: -5},
		{x: 516, y: 445, w: 360, r: 4},
		{x: 812, y: 395, w: 360, r: -3},
		{x: 1108, y: 450, w: 360, r: 5},
		{x: 1404, y: 400, w: 360, r: -4},
		{x: 1700, y: 445, w: 360, r: 3},
	],
};

export const PolaroidPile: React.FC<{files: string[]; stagger: number; gentle?: boolean}> = ({files, stagger, gentle}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const slots = SLOTS[Math.min(6, files.length)];
	return (
		<AbsoluteFill>
			{files.slice(0, 6).map((f, i) => {
				const slot = slots[i];
				const d = Math.round(i * stagger);
				const s = springAt(frame, fps, d, gentle ? {damping: 20, stiffness: 90} : {damping: 13, stiffness: 190});
				const floatY = Math.sin((frame + i * 20) / 35) * 6;
				return (
					<div
						key={f}
						style={{
							position: 'absolute',
							left: slot.x,
							top: slot.y + floatY,
							opacity: frame < d ? 0 : Math.min(1, s * 2),
							transform: `translate(-50%, -50%) translateY(${interpolate(s, [0, 1], [gentle ? 80 : -260, 0])}px) scale(${interpolate(s, [0, 1], [gentle ? 1.06 : 1.35, 1])}) rotate(${interpolate(s, [0, 1], [slot.r * 3, slot.r])}deg)`,
						}}
					>
						<Polaroid file={f} width={slot.w} tape={i % 2 === 0} />
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

export const WrappedCollageScene: React.FC<{scene: Of<'collage'>; palette: Palette}> = ({scene, palette}) => {
	const {beat, slotFrames} = useScene();
	const stagger = Math.min(beat / 2, (slotFrames * 0.45) / scene.files.length);
	const captionAt = Math.round(stagger * scene.files.length + 4);
	return (
		<AbsoluteFill>
			<Entry type={scene.entry ?? 'flash'} bg={palette.bg}>
				<Backdrop palette={palette} seed={scene.id} />
				<AbsoluteFill style={{transform: 'translateY(-20px)'}}>
					<PolaroidPile files={scene.files} stagger={stagger} />
				</AbsoluteFill>
			</Entry>
			<CaptionBlock caption={scene.caption} sub={scene.sub} palette={palette} delay={captionAt} fx="pop" />
		</AbsoluteFill>
	);
};
