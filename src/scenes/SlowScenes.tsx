import React from 'react';
import {Video} from '@remotion/media';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {HEIGHT} from '../config';
import {CLAMP, springAt, useScene} from '../components/anim';
import {Backdrop, Grain, LightLeak, Letterbox, Vignette} from '../components/Decor';
import {Entry} from '../components/Entry';
import {BlurBg, polaroidWidthFor, sideCenter, useSide} from '../components/Photo';
import {Polaroid} from '../components/Polaroid';
import {CaptionBlock, CinemaLine} from '../components/Text';
import {info, src} from '../media';
import {FONT, NOSTALGIA, type Palette} from '../theme';
import {PolaroidPile} from './QuickScenes';
import type {SceneDef} from './types';

type Of<T extends SceneDef['type']> = Extract<SceneDef, {type: T}>;

export const LETTERBOX = 64;

/** Camadas de "cinema indie": luz quente, vinheta, grão e tarjas. */
const FilmLook: React.FC<{seed: string}> = ({seed}) => (
	<>
		<LightLeak seed={seed} />
		<Vignette />
		<Grain opacity={0.16} />
		<Letterbox size={LETTERBOX} />
	</>
);

/** Legenda de cinema em cima da tarja preta de baixo. */
const Subtitle: React.FC<{text: string; delay: number}> = ({text, delay}) => (
	<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 6}}>
		<CinemaLine text={text} delay={delay} size={44} color={NOSTALGIA.amber} />
	</AbsoluteFill>
);

// ───────────────────────── POLAROID ÚNICA (momento emocionante) ─────────────────────────
export const PolaroidScene: React.FC<{scene: Of<'polaroid'>}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {durationInFrames} = useScene();
	const s = springAt(frame, fps, 2, {damping: 22, stiffness: 70});
	const drift = interpolate(frame, [0, durationInFrames], [-2.5, 1.5]);
	const camera = interpolate(frame, [0, durationInFrames], [1, 1.06]);
	const width = polaroidWidthFor(scene.file, scene.sub ? 830 : 860);
	return (
		<Entry type={scene.entry ?? 'fade'}>
			<BlurBg file={scene.file} dim={0.45} warm />
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${camera})`}}>
				<div
					style={{
						marginTop: scene.sub ? -40 : 0,
						transform: `translateY(${interpolate(s, [0, 1], [120, 0])}px) rotate(${drift}deg) scale(${interpolate(s, [0, 1], [1.08, 1])})`,
						opacity: s,
					}}
				>
					<Polaroid file={scene.file} width={width} caption={scene.caption} captionDelay={14} />
				</div>
			</AbsoluteFill>
			<FilmLook seed={scene.id} />
			{scene.sub ? <Subtitle text={scene.sub} delay={30} /> : null}
		</Entry>
	);
};

// ───────────────────────── COLAGEM NOSTÁLGICA ─────────────────────────
export const NostalgiaCollageScene: React.FC<{scene: Of<'collage'>}> = ({scene}) => {
	const {beat} = useScene();
	const stagger = beat * 0.75;
	const captionAt = Math.round(stagger * scene.files.length + 6);
	return (
		<Entry type={scene.entry ?? 'fade'} bg={NOSTALGIA.bg}>
			<BlurBg file={scene.files[0]} dim={0.35} warm />
			<AbsoluteFill style={{transform: 'translateY(-10px)'}}>
				<PolaroidPile files={scene.files} stagger={stagger} gentle />
			</AbsoluteFill>
			<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: `0 100px ${LETTERBOX + 22}px`}}>
				<div style={{background: 'rgba(20,14,10,0.6)', padding: '16px 46px 20px', borderRadius: 24}}>
					<CinemaLine text={scene.caption} delay={captionAt} size={62} color={NOSTALGIA.cream} />
					{scene.sub ? <CinemaLine text={scene.sub} delay={captionAt + 14} size={42} color={NOSTALGIA.amber} /> : null}
				</div>
			</AbsoluteFill>
			<FilmLook seed={scene.id} />
		</Entry>
	);
};

// ───────────────────────── VÍDEO ─────────────────────────
const RecBadge: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const secs = Math.floor(frame / fps);
	const ff = String(frame % fps).padStart(2, '0');
	return (
		<div
			style={{
				position: 'absolute',
				top: 24,
				right: 26,
				display: 'flex',
				alignItems: 'center',
				gap: 12,
				fontFamily: FONT.body,
				fontWeight: 800,
				fontSize: 30,
				color: '#fff',
				textShadow: '0 2px 8px rgba(0,0,0,0.7)',
			}}
		>
			<div style={{width: 20, height: 20, borderRadius: '50%', background: '#FF2D2D', opacity: Math.floor(frame / 15) % 2 ? 0.25 : 1}} />
			REC 00:0{secs}:{ff}
		</div>
	);
};

export const VideoScene: React.FC<{scene: Of<'video'>; palette: Palette}> = ({scene, palette}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {slotFrames} = useScene();
	const side = useSide();
	const fade = 6;
	const m = info(scene.file);
	const a = m.height / m.width;
	const nostalgic = scene.look === 'nostalgia';
	const meme = scene.look === 'meme';
	const volume = (f: number) => interpolate(f, [0, fade, slotFrames - fade, slotFrames], [0, 1, 1, 0], CLAMP);
	const video = (
		<Video
			src={src(scene.file)}
			muted={scene.audio === 'mute'}
			volume={volume}
			objectFit={meme ? 'contain' : 'cover'}
			style={{width: '100%', height: '100%', filter: nostalgic ? 'sepia(0.25) saturate(0.9)' : undefined}}
		/>
	);

	// Meme: vídeo inteiro no centro, legenda branca com contorno (estilo meme clássico).
	if (meme) {
		const pop = springAt(frame, fps, 0, {damping: 10, stiffness: 200});
		const subAt = scene.subAtSeconds !== undefined ? Math.round(scene.subAtSeconds * fps) : 14;
		return (
			<AbsoluteFill style={{background: '#000'}}>
				{/* Cópia desfocada e muda do próprio vídeo preenchendo as laterais da TV */}
				<AbsoluteFill style={{filter: 'blur(40px) brightness(0.45)', transform: 'scale(1.2)'}}>
					<Video src={src(scene.file)} muted objectFit="cover" style={{width: '100%', height: '100%'}} />
				</AbsoluteFill>
				<AbsoluteFill style={{transform: `scale(${interpolate(pop, [0, 1], [1.25, 1])})`}}>{video}</AbsoluteFill>
				{[
					{t: scene.caption, at: 4, pos: {top: 70} as React.CSSProperties},
					{t: scene.sub ?? '', at: subAt, pos: {bottom: 60} as React.CSSProperties},
				].map(({t, at, pos}, i) => {
					if (!t || frame < at) return null;
					const s = springAt(frame, fps, at, {damping: 11, stiffness: 260});
					return (
						<div key={i} style={{position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center', ...pos}}>
							<div
								style={{
									fontFamily: FONT.display,
									fontSize: 92,
									lineHeight: 1.05,
									textTransform: 'uppercase',
									color: i === 0 ? '#fff' : '#14001F',
									background: i === 0 ? 'rgba(0,0,0,0.7)' : '#FFD60A',
									padding: '10px 36px 6px',
									borderRadius: 18,
									boxShadow: i === 0 ? 'none' : '8px 8px 0 #FF3EA5',
									transform: `scale(${interpolate(s, [0, 1], [2.4, 1])}) rotate(${i === 0 ? 0 : -3}deg)`,
								}}
							>
								{t}
							</div>
						</div>
					);
				})}
				<AbsoluteFill style={{background: '#fff', opacity: interpolate(frame, [0, 6], [0.9, 0], CLAMP)}} />
			</AbsoluteFill>
		);
	}

	// Vídeos em pé: "cartão" do vídeo de um lado, legenda do outro. Vídeos deitados: tela cheia.
	const portrait = a > 1;
	const h = HEIGHT - 120;
	const w = h / a;
	return (
		<AbsoluteFill>
			<Entry type={scene.entry ?? (nostalgic ? 'fade' : 'zoom')} bg={nostalgic ? NOSTALGIA.bg : palette.bg}>
				{portrait ? (
					<>
						{nostalgic ? null : <Backdrop palette={palette} seed={scene.id} />}
						<div
							style={{
								position: 'absolute',
								left: sideCenter(side) - w / 2,
								top: 60,
								width: w,
								height: h,
								borderRadius: 34,
								overflow: 'hidden',
								border: `12px solid ${nostalgic ? NOSTALGIA.cream : palette.accent}`,
								boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
								transform: `rotate(${side === 'left' ? -2 : 2}deg)`,
							}}
						>
							{video}
							{nostalgic ? null : <RecBadge />}
						</div>
					</>
				) : (
					<>
						{video}
						<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)'}} />
					</>
				)}
			</Entry>
			{nostalgic ? (
				<>
					<FilmLook seed={scene.id} />
					<div style={{position: 'absolute', top: 0, bottom: 0, left: side === 'left' ? 1000 : 70, right: side === 'left' ? 70 : 1000, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
						<CinemaLine text={scene.caption} delay={10} size={80} />
						{scene.sub ? <CinemaLine text={scene.sub} delay={30} size={50} color={NOSTALGIA.amber} /> : null}
					</div>
				</>
			) : (
				<CaptionBlock caption={scene.caption} sub={scene.sub} palette={palette} align={portrait ? (side === 'left' ? 'right' : 'left') : 'bottom'} delay={4} />
			)}
		</AbsoluteFill>
	);
};
