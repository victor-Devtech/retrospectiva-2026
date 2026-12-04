import {staticFile} from 'remotion';
import {MANIFEST} from './generated/manifest';
import type {MediaInfo} from './media-types';

// Fotos com nome descritivo (o nome do arquivo virou roteiro).
export const N = {
	aguinhaCoco: 'aguinha de côco.jpeg',
	chegadaV: 'Alegria de verdade quando o  V de vcs chegaram.jpeg',
	almocoFaxina: 'almocinnn pós faxina.jpeg',
	final3MV: 'amo vocês, que venham mais rolês e viagens para o 3M, ops, 3M + V.jpeg',
	sinuca: 'até parece que sabemos jogar sinuca.jpeg',
	casandoAmigos: 'casando os amigos.jpeg',
	churros: 'CHURROS KKKKK.jpeg',
	umPonto: 'Eu quero 1,0 ponto professor.jpeg',
	fingindoAtencao: 'fingindo que está prestando atenção.jpeg',
	lesao: 'lesão.jpeg',
	marcinPresente: 'marcin sempre presente nos rolê.jpeg',
	muitoTristes: 'muito tristes sem mim.jpeg',
	niverMarcin: 'niver de marcin.jpeg',
	niverMari: 'niver de Mari.jpeg',
	numDisse: 'Num disse, só ficaram felizess quando eu cheguei kkkk.jpeg',
	inicio: 'O incio, fizemos tudo menos caminhar.jpeg',
	modelo3M: 'o modelo do 3m.jpeg',
	osDeVerdade: 'os de verdade eu sei quem são.jpeg',
	promoMarcin: 'Promoção de marcin.jpeg',
	promoMari: 'Promoção de Marii a mais rica.jpeg',
	so3M: 'Quando era só 3m, tristes.jpeg',
	seduzente: 'seduzente.jpeg',
	sorvetin: 'sorvetin com nosso filho.jpeg',
	surpresa: 'surpreesaa!.jpeg',
	soComer: 'só ia para comer.jpeg',
	cabelo: 'só para mostrar que lavei o cabelo hoje.jpeg',
	soUma: 'só UMA.jpeg',
	tristesAiai: 'tristes sem mim, aiai.jpeg',
	coracaozinho: 'um coraçãozinnn.jpeg',
	vamoSair: 'Vamo sair hoje, e tomar só UMA kkkk.jpeg',
	visitinhaMari: 'visitinha na casa de Mari.jpeg',
} as const;

// Fotos de nome genérico, numeradas como na Etapa 1 (G01…G64).
const G_FILES: Record<number, string> = {
	1: '16.15.48 (1)', 2: '16.15.48', 3: '16.15.50', 4: '16.15.53 (1)', 5: '16.15.54 (1)',
	6: '16.15.54', 7: '16.15.56 (1)', 8: '16.15.56', 9: '16.15.57 (2)', 10: '16.15.57 (3)',
	11: '16.15.58 (1)', 12: '16.15.58', 13: '16.16.01 (1)', 14: '16.16.02 (2)', 15: '16.16.02',
	16: '16.16.03 (1)', 17: '16.16.03 (2)', 18: '16.16.03 (3)', 19: '16.16.03', 20: '16.16.04 (1)',
	21: '16.16.04 (2)', 22: '16.16.04 (3)', 23: '16.16.04', 24: '16.16.07 (1)', 25: '16.16.07',
	26: '16.16.08 (1)', 27: '16.16.08 (2)', 28: '16.16.09', 29: '16.16.10 (1)', 30: '16.16.10',
	31: '16.16.11', 32: '16.16.12 (1)', 33: '16.16.12 (2)', 34: '16.16.13 (1)', 35: '16.16.13 (2)',
	36: '16.16.13', 37: '16.16.14 (1)', 38: '16.16.14', 39: '16.16.15', 40: '16.16.16 (1)',
	41: '16.16.18', 42: '16.16.19', 43: '16.16.22 (1)', 44: '16.16.22 (2)', 45: '16.16.23 (1)',
	46: '16.16.23 (2)', 47: '16.16.23 (3)', 48: '16.16.23', 49: '16.16.24 (1)', 50: '16.16.24 (2)',
	51: '16.16.24 (3)', 52: '16.16.24', 53: '16.16.25 (1)', 54: '16.16.26 (1)', 55: '16.16.26',
	56: '16.16.27 (3)', 57: '16.16.27', 58: '16.16.28 (1)', 59: '16.16.28', 60: '16.18.35',
	61: '16.22.15 (1)', 62: '16.22.15 (2)', 63: '16.22.16 (1)', 64: '16.22.16',
};
export const G = (n: number): string => `WhatsApp Image 2026-12-02 at ${G_FILES[n]}.jpeg`;

// Vídeos (V1…V4).
export const V = {
	marmita: 'WhatsApp Video 2026-12-02 at 16.18.26 (1).mp4', // V1
	resenha: 'WhatsApp Video 2026-12-02 at 16.18.26.mp4', // V2
	semChave: 'WhatsApp Video 2026-12-02 at 16.18.27 (1).mp4', // V3 — sempre na porta, sem chave de casa
	copa: 'WhatsApp Video 2026-12-02 at 16.18.27.mp4', // V4 — no sofá, chateada com o jogo do Brasil
	meme: 'Embala pra mim levar pro meu cachorro - Paulo Bento (1080p, h264).mp4', // meme "sai daqui, cachorro véi"
} as const;

export const src = (file: string) => staticFile(`midia/${file}`);

export const info = (file: string): MediaInfo => {
	const m = MANIFEST[file];
	if (!m) {
		throw new Error(`Arquivo não encontrado em public/midia (rode "npm run manifest"): ${file}`);
	}
	return m;
};

export const isLandscape = (file: string) => {
	const m = info(file);
	return m.width > m.height * 1.05;
};
