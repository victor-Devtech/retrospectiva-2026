export type MediaInfo = {
	kind: 'image' | 'video' | 'audio';
	width: number;
	height: number;
	durationInSeconds?: number;
	hasAudio?: boolean;
};
