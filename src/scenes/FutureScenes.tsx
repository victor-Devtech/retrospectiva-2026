import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CLAMP, beatPulse, ease, inkOn, springAt, useScene} from '../components/anim';
import {Backdrop, Grain, LightLeak, Letterbox, Sparkles, Vignette} from '../components/Decor';
import {Entry} from '../components/Entry';
import {BlurBg, Photo, photoLayout, polaroidWidthFor} from '../components/Photo';
import {Polaroid} from '../components/Polaroid';
import {CinemaLine, PopWords} from '../components/Text';
import {FONT, FUTURE, NOSTALGIA, pal, type Palette} from '../theme';
import {LETTERBOX} from './SlowScenes';
import type {Line, SceneDef} from './types';

type Of<T extends SceneDef['type']> = Extract<SceneDef, {type: T}>;

const norm = (l: Line) => (typeof l === 'string' ? {t: l, em: false} : {t: l.t, em: !!l.em});

/** Fundo do futuro: azul profundo com brilho dourado e partículas subindo. */
export const FutureBg: React.FC = () => {
	const frame = useCurrentFrame();
	const glow = 0.5 + 0.2 * Math.sin(frame / 20);
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 110%, ${FUTURE.deep} 0%, ${FUTURE.navy} 60%)`}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 100%, rgba(255,201,74,${glow * 0.45}) 0%, rgba(0,0,0,0) 55%)`}} />
			<Sparkles count={60} />
			<Sparkles count={24} color={FUTURE.cyan} seed="cy" />
		</AbsoluteFill>
	);
};

// ───────────────────────── CARTELAS DE TEXTO ─────────────────────────
export const TextScene: React.FC<{scene: Of<'text'>; palette: Palette}> = ({scene, palette}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const every = (scene.every ?? 2) * beat;
	const lines = scene.lines.map(norm);

	if (scene.look === 'cinema') {
		return (
			<Entry type={scene.entry ?? 'fade'} bg="#0B0806">
				<LightLeak seed={scene.id} />
				<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 200px', gap: 34}}>
					{lines.map((l, i) => (
						<CinemaLine key={i} text={l.t} em={l.em} delay={6 + i * every} size={96} color={l.em ? NOSTALGIA.amber : NOSTALGIA.cream} />
					))}
				</AbsoluteFill>
				<Vignette />
				<Grain opacity={0.2} />
				<Letterbox size={LETTERBOX} />
			</Entry>
		);
	}

	const future = scene.look === 'future';
	const photo = scene.photo;
	const photoAt = photo ? 3 + photo.atLine * every : 0;
	const photoS = springAt(frame, fps, photoAt, {damping: 13, stiffness: 120});
	return (
		<Entry type={scene.entry ?? 'flash'} bg={future ? FUTURE.navy : palette.bg}>
			{future ? <FutureBg /> : <Backdrop palette={palette} seed={scene.id} />}
			{photo && frame >= photoAt ? (
				<div
					style={{
						position: 'absolute',
						left: 560,
						top: 90,
						transform: `translateX(-50%) translateY(${interpolate(photoS, [0, 1], [-900, 0])}px) rotate(${interpolate(photoS, [0, 1], [-25, -4])}deg)`,
						filter: 'drop-shadow(0 0 40px rgba(255,201,74,0.35))',
					}}
				>
					<Polaroid file={photo.file} width={polaroidWidthFor(photo.file, 860)} caption={photo.caption} captionDelay={photoAt + 10} />
				</div>
			) : null}
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					// Com foto, o texto anda para a direita depois que a Polaroid cai.
					paddingLeft: photo ? interpolate(photoS, [0, 1], [120, 1020]) : 120,
					paddingRight: photo ? 80 : 120,
					gap: 22,
				}}
			>
				{lines.map((l, i) => {
					const d = 3 + i * every;
					const s = springAt(frame, fps, d, {damping: 12, stiffness: 210});
					const isLast = i === lines.length - 1;
					const narrow = !!photo;
					const size = l.em ? (l.t.length > 14 ? (narrow ? 104 : 150) : 200) : l.t.length > 22 ? (narrow ? 64 : 80) : narrow ? 80 : 100;
					const color = future ? (l.em ? FUTURE.gold : '#fff') : inkOn(palette.bg);
					return (
						<div
							key={i}
							style={{
								fontFamily: l.em ? FONT.display : FONT.body,
								fontWeight: 900,
								fontSize: size,
								lineHeight: 1.05,
								textAlign: 'center',
								color,
								opacity: frame < d ? 0 : Math.min(1, s * 1.5),
								transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px) scale(${interpolate(s, [0, 1], [l.em ? 1.8 : 0.9, 1]) * (isLast && l.em ? beatPulse(frame, beat, 0.04) : 1)})`,
								textShadow: future && l.em ? `0 0 40px rgba(255,201,74,0.7), 0 0 90px rgba(255,201,74,0.4)` : future ? '0 4px 20px rgba(0,0,0,0.5)' : 'none',
							}}
						>
							{l.t}
						</div>
					);
				})}
			</AbsoluteFill>
		</Entry>
	);
};

// ───────────────────────── FORMATURA ─────────────────────────
const Bar: React.FC<{label: string; start: number; target: number; color: string}> = ({label, start, target, color}) => {
	const frame = useCurrentFrame();
	const {beat} = useScene();
	const v = ease(frame, [start, start + beat * 4], [0, target]);
	const show = interpolate(frame, [start - 8, start], [0, 1], CLAMP);
	return (
		<div style={{width: 780, opacity: show, marginBottom: 40}}>
			<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT.body, fontWeight: 800, fontSize: 38, color: '#fff', marginBottom: 14}}>
				<span>{label}</span>
				<span style={{color}}>{Math.round(v * 100)}%</span>
			</div>
			<div style={{height: 42, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden'}}>
				<div style={{height: '100%', width: `${v * 100}%`, borderRadius: 999, background: `linear-gradient(90deg, ${color}, #fff)`, boxShadow: `0 0 30px ${color}`}} />
			</div>
		</div>
	);
};

export const ProgressScene: React.FC<{scene: Of<'progress'>}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat} = useScene();
	const titleS = springAt(frame, fps, beat, {damping: 10, stiffness: 200});
	const yearAt = beat * 7;
	const years = ['2026', '2027', '2028'];
	const yi = Math.min(years.length - 1, Math.max(0, Math.floor((frame - yearAt) / (beat / 2))));
	const yearS = springAt(frame, fps, yearAt + (years.length - 1) * (beat / 2), {damping: 9, stiffness: 200});
	// Meme: "acaba, pelo amor de Deus" carimbado depois do "tá logo ali".
	const memeAt = beat * 11;
	const memeS = springAt(frame, fps, memeAt, {damping: 8, stiffness: 260});
	const memeShake = interpolate(frame - memeAt, [0, 30], [10, 0], CLAMP);
	return (
		<Entry type={scene.entry ?? 'zoom'} bg={FUTURE.navy}>
			<FutureBg />
			{/* Coluna esquerda: título + barras */}
			<div style={{position: 'absolute', left: 130, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
				<div style={{fontFamily: FONT.body, fontWeight: 900, fontSize: 42, letterSpacing: 14, color: FUTURE.gold, opacity: interpolate(frame, [0, 10], [0, 1], CLAMP)}}>
					PRÓXIMA PARADA
				</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 24, marginBottom: 40}}>
					<div
						style={{
							fontFamily: FONT.display,
							fontSize: 170,
							lineHeight: 1.05,
							color: '#fff',
							opacity: frame < beat ? 0 : 1,
							transform: `scale(${interpolate(titleS, [0, 1], [2, 1])})`,
							transformOrigin: 'left center',
							textShadow: '0 0 50px rgba(77,232,255,0.6)',
							whiteSpace: 'nowrap',
						}}
					>
						FORMATURA
					</div>
					<div style={{fontSize: 120, opacity: interpolate(frame, [beat * 1.5, beat * 2], [0, 1], CLAMP), transform: `rotate(${Math.sin(frame / 10) * 8}deg)`}}>🎓</div>
				</div>
				<Bar label="3M · Engenharia 👷" start={beat * 2.5} target={0.6} color={FUTURE.cyan} />
				<Bar label="V · Ciência da Computação 💻" start={beat * 3.5} target={0.6} color={FUTURE.pink} />
			</div>
			{/* Coluna direita: o ano */}
			{frame >= yearAt ? (
				<div style={{position: 'absolute', left: 1040, right: 80, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
					<div
						style={{
							fontFamily: FONT.display,
							fontSize: 300,
							lineHeight: 1,
							color: FUTURE.gold,
							textShadow: '0 0 60px rgba(255,201,74,0.8)',
							transform: `scale(${yi === years.length - 1 ? interpolate(yearS, [0, 1], [1.6, 1]) : 0.8})`,
							opacity: yi === years.length - 1 ? 1 : 0.6,
						}}
					>
						{years[yi]}
					</div>
					<div
						style={{
							fontFamily: FONT.serif,
							fontStyle: 'italic',
							fontSize: 56,
							color: '#fff',
							opacity: interpolate(frame, [yearAt + beat * 1.5, yearAt + beat * 2.2], [0, 1], CLAMP),
						}}
					>
						faltam ~2 anos. tá logo ali.
					</div>
					<div
						style={{
							marginTop: 46,
							fontFamily: FONT.display,
							fontSize: 74,
							lineHeight: 1.05,
							textAlign: 'center',
							color: '#14001F',
							background: FUTURE.pink,
							padding: '12px 34px 8px',
							borderRadius: 20,
							boxShadow: '8px 8px 0 #fff',
							opacity: frame < memeAt ? 0 : 1,
							transform: `translate(${Math.sin(frame * 2.3) * memeShake}px, ${Math.cos(frame * 2.9) * memeShake}px) rotate(-4deg) scale(${interpolate(memeS, [0, 1], [2.4, 1])})`,
						}}
					>
						“ACABA, PELO AMOR DE DEUS” 🙏😭
					</div>
				</div>
			) : null}
		</Entry>
	);
};

// ───────────────────────── MONTAGEM EM FLASHES (acelerando) ─────────────────────────
export const FlashScene: React.FC<{scene: Of<'flash'>}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {slotFrames, beat} = useScene();
	const whiteOut = 8;
	const usable = slotFrames - whiteOut;
	// Cada foto dura menos que a anterior: sensação de aceleração.
	const n = scene.files.length;
	const weights = scene.files.map((_, i) => interpolate(i, [0, n - 1], [2.2, 0.55]));
	const total = weights.reduce((a, b) => a + b, 0);
	let acc = 0;
	let idx = n - 1;
	let localStart = 0;
	for (let i = 0; i < n; i++) {
		const len = (weights[i] / total) * usable;
		if (frame < acc + len) {
			idx = i;
			localStart = acc;
			break;
		}
		acc += len;
	}
	const local = frame - localStart;
	const file = scene.files[idx];
	const p = pal(idx);
	const full = photoLayout(file) === 'full';
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{full ? null : <BlurBg file={file} dim={0.5} />}
			<AbsoluteFill style={{transform: `scale(${1.12 - Math.min(local, 12) * 0.01})`}}>
				<Photo file={file} fit={full ? 'cover' : 'contain'} kenBurns={0} style={{width: '100%', height: '100%'}} />
			</AbsoluteFill>
			<AbsoluteFill style={{background: p.bg, mixBlendMode: 'color', opacity: idx % 2 ? 0.35 : 0}} />
			<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 45%)'}} />
			{/* Selo "2026 · resumo do ano" no canto, para não tampar ninguém */}
			<div style={{position: 'absolute', left: 90, bottom: 80, display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
				<div
					style={{
						fontFamily: FONT.display,
						fontSize: 250,
						lineHeight: 1,
						color: 'transparent',
						WebkitTextStroke: '6px #fff',
						transform: `scale(${beatPulse(frame, beat, 0.08)})`,
						transformOrigin: 'left bottom',
						filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.6))',
					}}
				>
					2026
				</div>
				<div
					style={{
						marginTop: 6,
						fontFamily: FONT.body,
						fontWeight: 900,
						fontSize: 44,
						letterSpacing: 12,
						color: '#14001F',
						background: '#fff',
						padding: '8px 28px',
						borderRadius: 999,
					}}
				>
					RESUMO DO ANO
				</div>
			</div>
			<div style={{position: 'absolute', right: 90, bottom: 90, fontFamily: FONT.display, fontSize: 90, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,0.7)'}}>
				<PopWords key={idx} text={`#${String(idx + 1).padStart(2, '0')}`} delay={localStart} fx="stamp" />
			</div>
			<AbsoluteFill style={{background: '#fff', opacity: interpolate(frame, [usable, slotFrames], [0, 1], CLAMP)}} />
		</AbsoluteFill>
	);
};
