import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';

const subsets: ['latin', 'latin-ext'] = ['latin', 'latin-ext'];

export const FONT = {
	/** Títulos condensados gigantes (vibe Wrapped / cartaz). */
	display: loadAnton('normal', {weights: ['400'], subsets}).fontFamily,
	/** Texto de apoio, números de "stats". */
	body: loadInter('normal', {weights: ['500', '800', '900'], subsets}).fontFamily,
	/** Escrita à mão nas Polaroids. */
	hand: loadCaveat('normal', {weights: ['600', '700'], subsets}).fontFamily,
	/** Serifada itálica de cinema indie (atos emocionantes). */
	serif: loadPlayfair('italic', {weights: ['500', '700'], subsets}).fontFamily,
};

/** Paletas vibrantes estilo Wrapped (fundo, destaque, texto). */
export const WRAPPED = [
	{bg: '#FF3EA5', accent: '#C6F432', ink: '#14001F'},
	{bg: '#2D46F5', accent: '#FFD60A', ink: '#FFFFFF'},
	{bg: '#C6F432', accent: '#8B3DFF', ink: '#14001F'},
	{bg: '#FF7A1A', accent: '#2D46F5', ink: '#14001F'},
	{bg: '#8B3DFF', accent: '#FF3EA5', ink: '#FFFFFF'},
	{bg: '#FFD60A', accent: '#FF3EA5', ink: '#14001F'},
	{bg: '#14001F', accent: '#C6F432', ink: '#FFFFFF'},
] as const;
export type Palette = {bg: string; accent: string; ink: string};

export const NOSTALGIA = {
	bg: '#1A1410',
	cream: '#F3E9DC',
	amber: '#E8A33D',
	rose: '#D98C8C',
};

export const FUTURE = {
	navy: '#060A24',
	deep: '#141B4D',
	gold: '#FFC94A',
	cyan: '#4DE8FF',
	pink: '#FF3EA5',
};

export const pal = (i: number): Palette => WRAPPED[((i % WRAPPED.length) + WRAPPED.length) % WRAPPED.length];
