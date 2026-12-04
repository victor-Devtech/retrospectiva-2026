// Renderiza 1 quadro (ou mais) de cada cena em out/stills, para revisar o visual rápido.
// Uso: node scripts/preview-stills.mjs [posição 0–1 dentro da cena, padrão 0.7] [filtro de id]
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const positions = String(process.argv[2] ?? '0.7').split(',').map(Number);
const filter = process.argv[3];
const outDir = path.resolve(process.env.OUT ?? 'out/stills');
fs.mkdirSync(outDir, {recursive: true});

// Compila a linha do tempo para descobrir onde cada cena começa.
const tmp = path.resolve('out/.timeline.mjs');
await build({entryPoints: ['src/timeline.ts'], bundle: true, platform: 'node', format: 'esm', outfile: tmp, logLevel: 'error'});
const {TIMELINE} = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);
console.log(`Duração total: ${(TIMELINE.total / 30).toFixed(1)}s (${TIMELINE.total} quadros), ${TIMELINE.scenes.length} cenas`);

const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Retrospectiva'});

for (const t of TIMELINE.scenes) {
	if (filter && !t.scene.id.includes(filter)) continue;
	for (const p of positions) {
		const frame = Math.min(t.from + Math.floor(t.slotFrames * p), TIMELINE.total - 1);
		const file = path.join(outDir, `${String(t.index + 1).padStart(2, '0')}-${t.scene.id}-${String(Math.round(p * 100)).padStart(3, '0')}.jpg`);
		await renderStill({composition, serveUrl, frame, output: file, imageFormat: 'jpeg', jpegQuality: 70, scale: Number(process.env.SCALE ?? 0.4)});
		console.log(`${t.scene.id} @${frame}`);
	}
}
