// ============================================================================
//  CONFIGURAÇÃO PRINCIPAL — é aqui que você mexe na música e no ritmo.
// ============================================================================

export const FPS = 30;
export const WIDTH = 1920; // 16:9 Full HD (notebook / TV)
export const HEIGHT = 1080;

export const ACTS = ['abertura', 'caos', 'nostalgia', 'futuro', 'final'] as const;
export type ActId = (typeof ACTS)[number];

export type MusicTrack = {
	/** Nome do arquivo dentro de public/midia (ex.: "musica-agitada.mp3"). */
	file: string;
	/** `id` da cena (em roteiro.ts) em que essa faixa começa a tocar (a anterior faz crossfade). */
	startsAtScene: string;
	/** Batidas por minuto da faixa: todos os cortes desse trecho seguem essa grade. */
	bpm: number;
	/** Segundo da música em que o vídeo começa (use para pular introduções). Ideal: cair numa batida forte. */
	startFromSeconds?: number;
	/** Volume base 0–1. */
	volume?: number;
};

/**
 * Trilha sonora. Cada faixa começa numa cena e define a grade de batidas a partir dali.
 * BPM e primeira batida medidos com `python scripts/detect_bpm.py public/midia/<arquivo>`.
 * Se a lista ficar vazia, o vídeo renderiza sem trilha (só com o som dos vídeos).
 */
export const MUSIC_TRACKS: MusicTrack[] = [
	// Abertura + caos: energia lá em cima.
	{file: 'musica-the-nights.mp3', startsAtScene: 'intro', bpm: 126.01, startFromSeconds: 0.192},
	// Nostalgia: começa no violão e a banda inteira entra perto do casamento.
	{file: 'musica-meu-abrigo.mp3', startsAtScene: 'virada', bpm: 91.99, startFromSeconds: 0.087, volume: 1},
	// "Viramos família" até o fim: futuro, formatura e a última foto.
	{file: 'musica-trem-bala.mp3', startsAtScene: 'familia', bpm: 125.31, startFromSeconds: 0.104, volume: 1},
];

/** BPM usado para a grade de cortes quando ainda não há música. */
export const DEFAULT_BPM = 120;

/** Volume da música enquanto um vídeo com fala/risada toca (audio ducking). */
export const DUCK_LEVEL = 0.12;
