import {type ActId, DEFAULT_BPM, FPS, MUSIC_TRACKS, type MusicTrack} from './config';
import {info} from './media';
import {ROTEIRO} from './roteiro';
import type {SceneDef} from './scenes/types';

/** Quadros extras que uma cena "nostálgica" fica por baixo da próxima (crossfade). */
const CROSSFADE = 12;

export type TimedScene = {
	scene: SceneDef;
	index: number;
	/** Início na grade de batidas. */
	from: number;
	/** Duração renderizada (pode incluir a sobra do crossfade). */
	durationInFrames: number;
	/** Duração "musical" (até a próxima cena começar). */
	slotFrames: number;
	beat: number;
};

const sceneIndex = (id: string) => {
	const i = ROTEIRO.findIndex((s) => s.id === id);
	if (i < 0) throw new Error(`MUSIC_TRACKS: não existe cena com id "${id}" em roteiro.ts`);
	return i;
};

/** Faixa que está tocando na cena `index` (a última que já começou). */
export const trackAt = (index: number): MusicTrack | null => {
	let found: MusicTrack | null = null;
	for (const t of MUSIC_TRACKS) {
		if (sceneIndex(t.startsAtScene) <= index) found = t;
	}
	return found;
};

const beatFramesAt = (index: number) => (FPS * 60) / (trackAt(index)?.bpm ?? DEFAULT_BPM);

/** Todos os arquivos usados por uma cena (para validar que existem). */
export const filesOf = (s: SceneDef): string[] => {
	switch (s.type) {
		case 'intro':
			return s.flashes;
		case 'flash':
		case 'collage':
		case 'mosaic':
			return s.files;
		case 'text':
			return s.photo ? [s.photo.file] : [];
		case 'punch':
		case 'polaroid':
		case 'video':
		case 'counter':
		case 'finale':
			return [s.file];
		default:
			return [];
	}
};

const build = () => {
	for (const s of ROTEIRO) filesOf(s).forEach((f) => info(f));
	for (const t of MUSIC_TRACKS) info(t.file);

	const scenes: TimedScene[] = [];
	const actStart: Partial<Record<ActId, number>> = {};
	let cursor = 0;
	let currentTrack: MusicTrack | null | undefined;
	let beatsInSeg = 0;
	let segOrigin = 0;

	ROTEIRO.forEach((scene, index) => {
		if (actStart[scene.act] === undefined) actStart[scene.act] = cursor;
		// Cada faixa recomeça a grade de batidas na cena em que entra.
		const track = trackAt(index);
		if (track !== currentTrack) {
			currentTrack = track;
			segOrigin = cursor;
			beatsInSeg = 0;
		}
		const beat = beatFramesAt(index);
		let beats: number;
		if (scene.type === 'video') {
			// Vídeo: arredonda para baixo até a batida inteira, para os cortes seguintes continuarem no tempo.
			const seconds = info(scene.file).durationInSeconds ?? 0;
			beats = Math.max(1, Math.floor((seconds * FPS) / beat));
		} else {
			beats = scene.beats ?? 4;
		}
		// Posições calculadas a partir das batidas acumuladas → sem deriva de arredondamento.
		const from = Math.round(segOrigin + beatsInSeg * beat);
		beatsInSeg += beats;
		const end = Math.round(segOrigin + beatsInSeg * beat);
		cursor = end;
		scenes.push({scene, index, from, slotFrames: end - from, durationInFrames: end - from, beat});
	});

	// Crossfade: no ato de nostalgia, a cena anterior continua por baixo enquanto a próxima surge.
	for (let i = 0; i < scenes.length - 1; i++) {
		const next = scenes[i + 1];
		if (next.scene.act === 'nostalgia' && next.scene.entry !== 'none') {
			scenes[i].durationInFrames += CROSSFADE;
		}
	}

	/** Quadro em que cada faixa começa. */
	const trackStart = MUSIC_TRACKS.map((t) => scenes[sceneIndex(t.startsAtScene)].from);

	return {scenes, actStart: actStart as Record<ActId, number>, trackStart, total: cursor};
};

export const TIMELINE = build();
