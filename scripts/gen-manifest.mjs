// Lê public/midia e gera src/generated/manifest.ts com dimensões (já corrigidas pela
// orientação EXIF) das fotos e duração/dimensões/presença de áudio dos vídeos e músicas.
// Rode sempre que adicionar/trocar arquivos: `npm run manifest`.
import fs from 'node:fs';
import path from 'node:path';
import {imageSize} from 'image-size';
import {parseMedia} from '@remotion/media-parser';
import {nodeReader} from '@remotion/media-parser/node';

const dir = path.resolve('public/midia');
const IMAGE = ['.jpg', '.jpeg', '.png', '.webp'];
const VIDEO = ['.mp4', '.mov', '.webm', '.m4v'];
const AUDIO = ['.mp3', '.m4a', '.wav', '.ogg', '.aac', '.flac'];

/** Duração em segundos; alguns MP4 baixados da internet não trazem no cabeçalho, então mede lendo o arquivo todo. */
const durationOf = async (src, fromHeader) => {
	if (fromHeader) return fromHeader;
	const r = await parseMedia({src, reader: nodeReader, fields: {slowDurationInSeconds: true}, acknowledgeRemotionLicense: true, logLevel: 'error'});
	return Math.round((r.slowDurationInSeconds ?? 0) * 1000) / 1000;
};

const entries = {};
const files = fs.readdirSync(dir).sort((a, b) => a.localeCompare(b));

for (const file of files) {
	const full = path.join(dir, file);
	const ext = path.extname(file).toLowerCase();
	if (IMAGE.includes(ext)) {
		const s = imageSize(fs.readFileSync(full));
		let {width, height} = s;
		if (s.orientation && s.orientation >= 5) [width, height] = [height, width];
		entries[file] = {kind: 'image', width, height};
	} else if (VIDEO.includes(ext) || AUDIO.includes(ext)) {
		const r = await parseMedia({
			src: full,
			reader: nodeReader,
			fields: {durationInSeconds: true, dimensions: true, tracks: true},
			acknowledgeRemotionLicense: true,
			logLevel: 'error',
		});
		const hasVideo = r.tracks.some((t) => t.type === 'video');
		const hasAudio = r.tracks.some((t) => t.type === 'audio');
		entries[file] = {
			kind: hasVideo ? 'video' : 'audio',
			width: r.dimensions?.width ?? 0,
			height: r.dimensions?.height ?? 0,
			durationInSeconds: await durationOf(full, r.durationInSeconds),
			hasAudio,
		};
	} else {
		console.warn(`Ignorado (formato desconhecido): ${file}`);
	}
}

const outDir = path.resolve('src/generated');
fs.mkdirSync(outDir, {recursive: true});
const body = `// ARQUIVO GERADO por scripts/gen-manifest.mjs — não edite à mão.
import type {MediaInfo} from '../media-types';

export const MANIFEST: Record<string, MediaInfo> = ${JSON.stringify(entries, null, '\t')};
`;
fs.writeFileSync(path.join(outDir, 'manifest.ts'), body, 'utf8');

const counts = Object.values(entries).reduce((acc, e) => ({...acc, [e.kind]: (acc[e.kind] ?? 0) + 1}), {});
console.log(`Manifesto gerado: ${JSON.stringify(counts)}`);
