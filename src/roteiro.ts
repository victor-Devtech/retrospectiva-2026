// ============================================================================
//  ROTEIRO — ordem das cenas, legendas e duração (em batidas).
//  Para mudar uma legenda, uma foto ou o tempo de uma cena, edite só este arquivo.
// ============================================================================
import {G, N, V} from './media';
import type {SceneDef} from './scenes/types';

export const ROTEIRO: SceneDef[] = [
	// ───────────────────────── ABERTURA ─────────────────────────
	{
		id: 'intro',
		act: 'abertura',
		type: 'intro',
		beats: 16,
		flashes: [G(2), N.sinuca, G(50), N.chegadaV, G(58), N.osDeVerdade, G(12), N.inicio, N.surpresa, G(48), N.so3M, N.promoMarcin, G(42), N.muitoTristes, G(1), N.niverMari],
	},
	{
		id: 'stats',
		act: 'abertura',
		type: 'stats',
		beats: 15,
		palette: 4,
		title: 'Em 2026, a gente acumulou:',
		rows: [
			{value: '99', label: 'memórias neste vídeo'},
			{value: '2', label: 'promoções no trampo'},
			{value: '1', label: 'casamento 💍'},
			{value: '1', label: 'lesão (RIP tornozelo)'},
			{value: '∞', label: 'risadas'},
		],
	},

	// ───────────────────────── ATO 1 · CAOS ─────────────────────────
	{id: 'so3m', act: 'caos', type: 'punch', beats: 8, entry: 'zoom', palette: 6, file: N.so3M, caption: 'Era uma vez… só 3M.', sub: 'Márcio, Maria e Mariana. Tristes. 😐'},
	{id: 'chegada-v', act: 'caos', type: 'punch', beats: 7, entry: 'flash', palette: 5, fx: 'stamp', file: N.chegadaV, caption: 'Até que chegou o V ✨', sub: 'alegria de verdade'},
	{id: 'num-disse', act: 'caos', type: 'punch', beats: 7, entry: 'whip', palette: 0, fx: 'shake', file: N.numDisse, caption: 'Num disse?', sub: 'só ficaram felizes quando EU cheguei kkkk'},
	{id: 'inicio', act: 'caos', type: 'collage', beats: 10, palette: 2, look: 'wrapped', files: [N.inicio, G(1), G(2)], caption: 'Plano: caminhar.', sub: 'Resultado: fizemos de TUDO, menos caminhar.'},
	{id: 'vamo-sair', act: 'caos', type: 'punch', beats: 6, entry: 'slide', palette: 1, file: N.vamoSair, caption: '“Vamo sair hoje?”', sub: '“…e tomar só UMA kkkk”'},
	{id: 'so-uma', act: 'caos', type: 'counter', beats: 8, palette: 0, file: N.soUma, caption: 'Só UMA', steps: ['1', '2', '3', '5', '∞'], punchline: '(nunca é só UMA)'},
	{id: 'resenha', act: 'caos', type: 'video', palette: 3, look: 'wrapped', audio: 'duck', file: V.resenha, caption: 'Resenha 🍻', sub: 'só resenha, como sempre'},
	{id: 'churros', act: 'caos', type: 'punch', beats: 5, entry: 'flash', palette: 5, fx: 'shake', file: N.churros, caption: 'CHURROS KKKKKKK'},
	{id: 'tristes', act: 'caos', type: 'collage', beats: 10, palette: 4, look: 'wrapped', files: [N.muitoTristes, N.tristesAiai, G(9), G(10), G(12)], caption: 'Muito tristes sem mim…', sub: 'aiai 🙄'},
	{id: 'sinuca', act: 'caos', type: 'collage', beats: 7, palette: 2, look: 'wrapped', files: [N.sinuca, G(50)], caption: 'Até parece que sabemos jogar sinuca 🎱'},
	{id: 'bombinha', act: 'caos', type: 'punch', beats: 5, entry: 'zoom', palette: 1, file: G(40), caption: 'Tomando bombinha', sub: 'pra aguentar o pipoco 💨'},
	{id: 'seduzente', act: 'caos', type: 'punch', beats: 5, entry: 'zoom', palette: 0, fx: 'stamp', file: N.seduzente, caption: 'Seduzente.', sub: 'ninguém pediu, mas tá aí 😏'},
	{id: 'modelo', act: 'caos', type: 'punch', beats: 5, entry: 'drop', palette: 2, file: N.modelo3M, caption: 'O modelo do 3M 📸', sub: 'agência: ainda procurando'},
	{id: 'atencao', act: 'caos', type: 'punch', beats: 5, entry: 'slide', palette: 6, file: N.fingindoAtencao, caption: 'Fingindo que tá prestando atenção 👀'},
	{id: 'aula', act: 'caos', type: 'collage', beats: 6, palette: 3, look: 'wrapped', files: [G(20), G(21)], caption: 'Aula? Que aula? 📚', sub: 'atenção na explicação: 0%'},
	{id: 'um-ponto', act: 'caos', type: 'punch', beats: 5, entry: 'flash', palette: 5, fx: 'stamp', file: N.umPonto, caption: 'Eu quero 1,0 ponto, professor!', sub: 'por favorzinho 🙏'},
	{id: 'lesao', act: 'caos', type: 'punch', beats: 5, entry: 'glitch', palette: 0, fx: 'shake', file: N.lesao, caption: 'Lesão 🩹', sub: 'baixa em combate'},
	{id: 'alergia', act: 'caos', type: 'punch', beats: 4, entry: 'whip', palette: 1, file: G(24), caption: 'Chorando?', sub: 'não, é alergia.'},
	{id: 'cabelo', act: 'caos', type: 'punch', beats: 5, entry: 'slide', palette: 4, file: N.cabelo, caption: 'Só pra mostrar…', sub: 'que lavei o cabelo hoje 💁‍♀️'},
	{id: 'uber', act: 'caos', type: 'punch', beats: 5, entry: 'glitch', palette: 6, file: G(19), caption: 'Saindo tarde do trampo', sub: 'voltando de Uber, sobrevivendo 🫠'},
	{id: 'sem-chave', act: 'caos', type: 'video', palette: 5, look: 'wrapped', audio: 'duck', file: V.semChave, caption: '…e chegou sem chave 🔑', sub: 'plantão na porta de casa, como sempre'},
	{id: 'cansados', act: 'caos', type: 'collage', beats: 7, palette: 3, look: 'wrapped', files: [G(30), G(27), G(28), G(56)], caption: 'Modo economia de energia 🔋', sub: 'cansados, mas presentes'},
	{id: 'jogo', act: 'caos', type: 'punch', beats: 5, entry: 'zoom', palette: 2, file: G(26), caption: 'Dia de jogo do Brasil ⚽', sub: 'o que poderia dar errado?'},
	{id: 'copa', act: 'caos', type: 'video', palette: 0, look: 'wrapped', audio: 'duck', file: V.copa, caption: '…deu errado.', sub: 'chateada com o Brasil na Copa 😤'},

	// ——— Gancho Wrapped: comida ———
	{id: 'genero', act: 'caos', type: 'genre', beats: 8, palette: 6, title: 'Seu gênero do ano:', fakes: ['Sertanejo?', 'Pagode?', 'Funk?', 'Forró?', 'Rock?'], answer: 'COMIDA', sub: '#1 por 365 dias seguidos'},
	{id: 'so-comer', act: 'caos', type: 'punch', beats: 4, entry: 'flash', palette: 0, file: N.soComer, caption: 'Só ia pra comer.', sub: 'e comeu.'},
	{id: 'coco', act: 'caos', type: 'punch', beats: 4, entry: 'whip', palette: 2, file: N.aguinhaCoco, caption: 'Aguinha de côco 🥥', sub: 'pra hidratar (depois da cerveja)'},
	{id: 'faxina', act: 'caos', type: 'punch', beats: 4, entry: 'slide', palette: 5, file: N.almocoFaxina, caption: 'Almocinnn pós-faxina', sub: 'merecidíssimo'},
	{id: 'coracao', act: 'caos', type: 'punch', beats: 4, entry: 'zoom', palette: 4, file: N.coracaozinho, caption: 'Um coraçãozinnn ❤️', sub: 'de frango, claro'},
	{id: 'loja', act: 'caos', type: 'punch', beats: 4, entry: 'flash', palette: 1, file: G(11), caption: 'Experimentando na loja', sub: 'sem compromisso de compra 👀'},
	{id: 'mosaico-comida', act: 'caos', type: 'mosaic', beats: 9, palette: 6, files: [G(29), G(33), G(43), G(44), G(45), G(46), G(47), G(57), G(59)], caption: 'Tempo comendo juntos:', sub: 'incalculável 🍽️'},
	{id: 'marmita', act: 'caos', type: 'video', palette: 5, look: 'wrapped', audio: 'duck', file: V.marmita, caption: 'Levando a marmita pra mãe', sub: '“sai daqui, mãe” kkkkkk'},
	// Meme: a legenda de baixo aparece junto com o "sai daqui, cachorro véi" (~9,7 s do vídeo).
	{id: 'meme-cachorro', act: 'caos', type: 'video', look: 'meme', audio: 'duck', file: V.meme, caption: 'A versão original 🐶', sub: '“sai daqui, cachorro véi” kkkkk', subAtSeconds: 9.6},

	// ───────────────────────── ATO 2 · NOSTALGIA ─────────────────────────
	{id: 'virada', act: 'nostalgia', type: 'text', beats: 10, look: 'cinema', every: 4, lines: ['Mas no meio do caos…', {t: 'a gente foi virando outra coisa.', em: true}]},
	{id: 'de-verdade', act: 'nostalgia', type: 'polaroid', beats: 8, file: N.osDeVerdade, caption: 'os de verdade, eu sei quem são.'},
	{id: 'marcin', act: 'nostalgia', type: 'polaroid', beats: 7, file: N.marcinPresente, caption: 'Marcin, sempre presente nos rolê 🫶'},
	{id: 'promo-marcin', act: 'nostalgia', type: 'polaroid', beats: 7, file: N.promoMarcin, caption: 'Promoção do Marcin! 📈', sub: 'orgulho define'},
	{id: 'promo-mari', act: 'nostalgia', type: 'polaroid', beats: 7, file: N.promoMari, caption: 'Promoção da Marii, a mais rica 💸', sub: 'o próximo rolê é por conta dela'},
	{id: 'evento', act: 'nostalgia', type: 'collage', beats: 7, look: 'nostalgia', files: [G(35), G(37), G(38)], caption: 'Evento de construção 👷', sub: 'Márcio e Mari foram… só dar nó'},
	{id: 'firma', act: 'nostalgia', type: 'collage', beats: 8, look: 'nostalgia', files: [G(14), G(22), G(23), G(61), G(62), G(64)], caption: '2026 também foi o ano da firma 💼', sub: 'trabalho, cansaço e muito café'},
	{id: 'niver-marcin', act: 'nostalgia', type: 'polaroid', beats: 6, file: N.niverMarcin, caption: 'niver do Marcin 🎂'},
	{id: 'niver-mari', act: 'nostalgia', type: 'collage', beats: 8, look: 'nostalgia', files: [N.niverMari, G(6), N.surpresa], caption: 'niver da Mari 🎂', sub: 'SURPREEESAAA!'},
	{id: 'visitinha', act: 'nostalgia', type: 'polaroid', beats: 6, file: N.visitinhaMari, caption: 'visitinha na casa da Mari'},
	{id: 'casa', act: 'nostalgia', type: 'collage', beats: 7, look: 'nostalgia', files: [G(16), G(17), G(25), G(48)], caption: 'visita que vira morador 🏠'},
	{id: 'spot', act: 'nostalgia', type: 'polaroid', beats: 7, file: G(15), caption: 'Spot Residence 🔑', sub: 'a Mari vai ganhar casa nova (e a gente, um novo point)'},
	{id: 'carro', act: 'nostalgia', type: 'collage', beats: 7, look: 'nostalgia', files: [G(4), G(7), G(8), G(18)], caption: 'rolês de carro, som no talo 🚗'},
	{id: 'duplas', act: 'nostalgia', type: 'collage', beats: 8, look: 'nostalgia', files: [G(5), G(34), G(41), G(49), G(36), G(60)], caption: 'dupla aqui, dupla ali…', sub: 'e sempre junto, até de longe 📱'},
	{id: 'mesas', act: 'nostalgia', type: 'collage', beats: 7, look: 'nostalgia', files: [G(52), G(53), G(54), G(55), G(58)], caption: 'cada mesa virou memória'},
	{id: 'sorvetin', act: 'nostalgia', type: 'polaroid', beats: 6, file: N.sorvetin, caption: 'sorvetin com nosso filho 🍦'},
	{id: 'casando', act: 'nostalgia', type: 'polaroid', beats: 6, file: N.casandoAmigos, caption: 'casando os amigos 💍'},
	{id: 'casamento', act: 'nostalgia', type: 'collage', beats: 9, look: 'nostalgia', files: [G(42), G(39), G(13)], caption: 'e a Maria disse SIM 💍', sub: 'o grande dia chegou'},
	{id: 'familia', act: 'nostalgia', type: 'text', beats: 10, look: 'cinema', every: 4, lines: ['Começamos como 3M.', {t: 'Viramos família.', em: true}]},

	// ───────────────────────── ATO 3 · FUTURO ─────────────────────────
	{id: 'cada-prova', act: 'futuro', type: 'text', beats: 12, look: 'future', every: 2, lines: ['Cada prova.', 'Cada trabalho em grupo.', 'Cada “1,0 ponto, professor”.', {t: 'TÁ VALENDO A PENA.', em: true}], photo: {file: N.umPonto, atLine: 2, caption: '“1,0 ponto, professor!” 🙏'}},
	{id: 'time', act: 'futuro', type: 'text', beats: 10, look: 'future', every: 3, lines: ['3 futuros engenheiros 👷', '+ 1 cientista da computação 💻', {t: '= 1 TIME IMBATÍVEL.', em: true}]},
	{id: 'juntos', act: 'futuro', type: 'text', beats: 8, look: 'future', every: 2, lines: ['Prontos pra conquistar', {t: 'TUDO.', em: true}, {t: 'JUNTOS.', em: true}]},
	{
		id: 'flash',
		act: 'futuro',
		type: 'flash',
		beats: 16,
		// Resumo do ano: um pouco de tudo, acelerando até o branco.
		files: [
			N.so3M, N.chegadaV, G(2), N.inicio, N.vamoSair, N.churros, N.sinuca, G(50), N.muitoTristes, G(12),
			N.promoMarcin, N.promoMari, N.niverMarcin, N.surpresa, N.osDeVerdade, G(4), G(8), G(48), N.marcinPresente,
			N.casandoAmigos, N.sorvetin, N.niverMari, G(42), G(58), N.coracaozinho, G(26), G(1),
		],
	},
	// Formatura logo antes da última foto (com o meme "acaba, pelo amor de Deus").
	{id: 'formatura', act: 'futuro', type: 'progress', beats: 14},

	// ───────────────────────── FINAL ─────────────────────────
	{id: 'finale', act: 'final', type: 'finale', beats: 26, file: N.final3MV, musicDip: {atBeat: 8, beats: 1, level: 0.25}},
	{id: 'fim', act: 'final', type: 'end', beats: 12},
];
