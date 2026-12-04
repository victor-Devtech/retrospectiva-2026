import type {ActId} from '../config';

export type EntryType = 'flash' | 'zoom' | 'slide' | 'whip' | 'drop' | 'glitch' | 'fade' | 'none';
export type TextFx = 'pop' | 'shake' | 'stamp';
export type Line = string | {t: string; em?: boolean};

type Base = {
	id: string;
	act: ActId;
	/** Duração em batidas da música do ato (ignorada em vídeos, que usam a própria duração). */
	beats?: number;
	entry?: EntryType;
	/** Índice da paleta Wrapped (padrão: posição da cena). */
	palette?: number;
	/** Abaixa a música rapidamente num ponto da cena (efeito "risco de disco"). */
	musicDip?: {atBeat: number; beats: number; level: number};
};

export type SceneDef = Base &
	(
		| {type: 'intro'; flashes: string[]}
		| {type: 'stats'; title: string; rows: {value: string; label: string}[]}
		| {type: 'punch'; file: string; caption: string; sub?: string; fx?: TextFx; align?: 'top' | 'bottom'}
		| {type: 'polaroid'; file: string; caption: string; sub?: string}
		| {type: 'collage'; files: string[]; caption: string; sub?: string; look: 'wrapped' | 'nostalgia'}
		/** look 'meme': vídeo inteiro, legenda de meme, música quase muda. */
		| {
				type: 'video';
				file: string;
				caption: string;
				sub?: string;
				audio: 'duck' | 'mute';
				look: 'wrapped' | 'nostalgia' | 'meme';
				/** Segundo do vídeo em que o subtítulo aparece (para casar com a fala). */
				subAtSeconds?: number;
		  }
		| {
				type: 'text';
				lines: Line[];
				look: 'wrapped' | 'cinema' | 'future';
				every?: number;
				/** Polaroid que aparece junto com a linha `atLine` (só no visual "future"). */
				photo?: {file: string; atLine: number; caption?: string};
		  }
		| {type: 'counter'; file: string; caption: string; steps: string[]; punchline: string}
		| {type: 'genre'; title: string; fakes: string[]; answer: string; sub: string}
		| {type: 'mosaic'; files: string[]; caption: string; sub?: string}
		| {type: 'progress'}
		| {type: 'flash'; files: string[]}
		| {type: 'finale'; file: string}
		| {type: 'end'}
	);
