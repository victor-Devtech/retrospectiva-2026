import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CLAMP, beatPulse, rand, springAt, useScene} from '../components/anim';
import {HEIGHT, WIDTH} from '../config';
import {BlurBg, polaroidWidthFor} from '../components/Photo';
import {Confetti, Grain, LightLeak, Sparkles, Vignette} from '../components/Decor';
import {Polaroid} from '../components/Polaroid';
import {PopWords} from '../components/Text';
import {FONT, FUTURE} from '../theme';
import type {SceneDef} from './types';

type Of<T extends SceneDef['type']> = Extract<SceneDef, {type: T}>;

const GOLD_TEXT: React.CSSProperties = {
	background: 'linear-gradient(180deg, #FFF3C4 0%, #FFC94A 45%, #E8902A 100%)',
	WebkitBackgroundClip: 'text',
	backgroundClip: 'text',
	color: 'transparent',
};

const Hearts: React.FC<{start: number}> = ({start}) => {
	const frame = useCurrentFrame();
	const t = frame - start;
	if (t < 0) return null;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{new Array(22).fill(0).map((_, i) => {
				const delay = rand('h', i) * 60;
				const life = t - delay;
				if (life < 0) return null;
				const x = 80 + rand('hx', i) * (WIDTH - 160) + Math.sin(life / 14 + i) * 30;
				const y = HEIGHT + 30 - life * (4 + rand('hv', i) * 4);
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, fontSize: 50 + rand('hs', i) * 50, opacity: interpolate(life, [0, 10, 120, 160], [0, 0.9, 0.9, 0], CLAMP)}}>
						{['❤️', '💛', '🩷', '✨'][i % 4]}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

// ───────────────────────── ÚLTIMA FOTO: "3M, ops, 3M + V" ─────────────────────────
export const FinaleScene: React.FC<{scene: Of<'finale'>}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat, durationInFrames} = useScene();
	const B = (n: number) => Math.round(n * beat);

	const pol = springAt(frame, fps, 0, {damping: 14, stiffness: 80});
	const l1 = interpolate(frame, [B(2), B(3.5)], [100, 0], CLAMP);
	const m3 = springAt(frame, fps, B(6), {damping: 9, stiffness: 260});
	const ops = springAt(frame, fps, B(8), {damping: 8, stiffness: 300});
	const strike = interpolate(frame, [B(9), B(9.5)], [0, 1], CLAMP);
	const big = springAt(frame, fps, B(10), {damping: 10, stiffness: 160});
	const plusV = springAt(frame, fps, B(10.6), {damping: 6, stiffness: 220});

	// Tremida + glitch no "ops,"
	const shakeT = frame - B(8);
	const shake = shakeT >= 0 && shakeT < 12 ? (12 - shakeT) * 2.2 : 0;
	const sx = Math.sin(frame * 3.1) * shake;
	const sy = Math.cos(frame * 2.7) * shake;
	const glitching = shakeT >= 0 && shakeT < 10;
	const camera = interpolate(frame, [B(10), durationInFrames], [1, 1.07], CLAMP);
	const glow = frame >= B(10) ? beatPulse(frame, beat, 0.05) : 1;

	return (
		<AbsoluteFill style={{background: '#0E0618', overflow: 'hidden'}}>
			<AbsoluteFill style={{opacity: 0.5}}>
				<BlurBg file={scene.file} dim={0.5} />
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(139,61,255,0.25), rgba(14,6,24,0.9) 75%)'}} />
			<LightLeak seed="finale" />
			<Sparkles count={50} />

			<AbsoluteFill
				style={{
					transform: `translate(${sx}px, ${sy}px) scale(${camera})`,
				}}
			>
				{/* Polaroid */}
				<div
					style={{
						position: 'absolute',
						left: 500,
						top: 110,
						transform: `translateX(-50%) scale(${interpolate(pol, [0, 1], [0.25, 1])}) rotate(${interpolate(pol, [0, 1], [28, -3])}deg)`,
						transformOrigin: 'center top',
						opacity: Math.min(1, pol * 2),
					}}
				>
					<Polaroid file={scene.file} width={polaroidWidthFor(scene.file, 860)} />
				</div>

				{/* Texto */}
				<div style={{position: 'absolute', top: 0, bottom: 0, left: 930, right: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{fontFamily: FONT.hand, fontWeight: 700, fontSize: 130, lineHeight: 1, color: '#fff', clipPath: `inset(0 ${l1}% 0 0)`, textShadow: '0 6px 30px rgba(255,62,165,0.6)'}}>
						amo vocês,
					</div>
					<div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 50, color: '#fff', marginTop: 18, height: 64}}>
						{frame >= B(4) ? <PopWords text="que venham mais rolês e viagens" delay={B(4)} stagger={3} /> : null}
					</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 6, height: 200}}>
						<div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 50, color: '#fff', opacity: interpolate(frame, [B(5.5), B(6)], [0, 1], CLAMP)}}>para o</div>
						<div style={{position: 'relative', opacity: frame < B(6) ? 0 : 1}}>
							<div
								style={{
									fontFamily: FONT.display,
									fontSize: 190,
									lineHeight: 1,
									color: frame >= B(9.5) ? 'rgba(255,255,255,0.45)' : '#fff',
									transform: `scale(${interpolate(m3, [0, 1], [2.4, 1])})`,
									textShadow: glitching ? '-12px 0 #FF2D55, 12px 0 #4DE8FF' : '0 8px 30px rgba(0,0,0,0.5)',
								}}
							>
								3M
							</div>
							{/* Risco à mão em cima do "3M" */}
							<svg width="260" height="200" style={{position: 'absolute', left: -30, top: 0, overflow: 'visible'}}>
								<path
									d="M 10 120 C 70 95, 150 115, 250 70"
									stroke="#FF2D55"
									strokeWidth="18"
									strokeLinecap="round"
									fill="none"
									pathLength={1}
									strokeDasharray={1}
									strokeDashoffset={1 - strike}
								/>
							</svg>
						</div>
						<div
							style={{
								fontFamily: FONT.hand,
								fontWeight: 700,
								fontSize: 130,
								color: '#FF2D55',
								opacity: frame < B(8) ? 0 : 1,
								transform: `rotate(-14deg) scale(${interpolate(ops, [0, 1], [3.2, 1])})`,
								textShadow: '0 4px 0 #fff',
							}}
						>
							ops,
						</div>
					</div>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 10, opacity: frame < B(10) ? 0 : 1, transform: `scale(${glow})`}}>
						<div style={{fontFamily: FONT.display, fontSize: 250, lineHeight: 1, ...GOLD_TEXT, transform: `scale(${interpolate(big, [0, 1], [0.3, 1])})`, filter: 'drop-shadow(0 0 30px rgba(255,201,74,0.65))'}}>
							3M
						</div>
						<div
							style={{
								fontFamily: FONT.display,
								fontSize: 250,
								lineHeight: 1,
								...GOLD_TEXT,
								background: 'linear-gradient(180deg, #FFD1EC 0%, #FF3EA5 60%, #B3127A 100%)',
								WebkitBackgroundClip: 'text',
								backgroundClip: 'text',
								opacity: frame < B(10.6) ? 0 : 1,
								transform: `translateY(${interpolate(plusV, [0, 1], [-500, 0])}px) rotate(${interpolate(plusV, [0, 1], [-30, 0])}deg)`,
								filter: 'drop-shadow(0 0 34px rgba(255,62,165,0.8))',
							}}
						>
							+ V
						</div>
					</div>
				</div>
			</AbsoluteFill>

			{glitching ? <AbsoluteFill style={{background: '#FF2D55', mixBlendMode: 'screen', opacity: 0.18}} /> : null}
			<Confetti start={B(10.6)} count={140} x={1420} y={880} seed="final1" />
			<Confetti start={B(14)} count={80} x={260} y={1120} seed="final2" spread={0.6} />
			<Confetti start={B(18)} count={80} x={1660} y={1120} seed="final3" spread={0.6} />
			<Hearts start={B(11)} />
			<Vignette strength={0.5} />
			<Grain opacity={0.1} />
			<AbsoluteFill style={{background: '#fff', opacity: interpolate(frame, [0, 8], [0.9, 0], CLAMP)}} />
		</AbsoluteFill>
	);
};

// ───────────────────────── ENCERRAMENTO: "temporada 2 em breve" ─────────────────────────
export const EndScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const {beat, durationInFrames} = useScene();
	const B = (n: number) => Math.round(n * beat);
	const logo = springAt(frame, fps, B(2.5), {damping: 12, stiffness: 120});
	const appear = (at: number) => interpolate(frame, [B(at), B(at) + 14], [0, 1], CLAMP);
	const blink = frame >= B(7) ? (Math.floor((frame - B(7)) / 10) % 2 ? 0.35 : 1) : 0;
	return (
		<AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center'}}>
			<Sparkles count={36} />
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
				<div style={{fontFamily: FONT.body, fontWeight: 900, fontSize: 44, letterSpacing: 14, color: '#fff', opacity: appear(0)}}>RETROSPECTIVA 2026</div>
				<div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 40, color: '#14001F', background: '#C6F432', padding: '10px 30px', borderRadius: 999, opacity: appear(1)}}>
					✔ TEMPORADA 1 CONCLUÍDA
				</div>
				<div style={{fontFamily: FONT.display, fontSize: 230, lineHeight: 1, ...GOLD_TEXT, transform: `scale(${logo})`, filter: 'drop-shadow(0 0 40px rgba(255,201,74,0.6))'}}>3M + V</div>
				<div style={{fontFamily: FONT.serif, fontStyle: 'italic', fontSize: 66, color: '#fff', opacity: appear(5)}}>Temporada 2 · 2027</div>
				<div style={{fontFamily: FONT.display, fontSize: 120, letterSpacing: 16, color: FUTURE.pink, opacity: blink}}>EM BREVE</div>
				<div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 40, color: 'rgba(255,255,255,0.75)', opacity: appear(8.5)}}>que venham mais rolês e viagens ✈️</div>
			</div>
			<Grain opacity={0.12} />
			<AbsoluteFill style={{background: '#000', opacity: interpolate(frame, [durationInFrames - 20, durationInFrames], [0, 1], CLAMP)}} />
		</AbsoluteFill>
	);
};
