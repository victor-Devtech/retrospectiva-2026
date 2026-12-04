import React from 'react';
import {pal} from '../theme';
import {EndScene, FinaleScene} from './Finale';
import {FlashScene, ProgressScene, TextScene} from './FutureScenes';
import {CounterScene, GenreScene, IntroScene, MosaicScene, PunchScene, StatsScene, WrappedCollageScene} from './QuickScenes';
import {NostalgiaCollageScene, PolaroidScene, VideoScene} from './SlowScenes';
import type {SceneDef} from './types';

export const SceneRenderer: React.FC<{scene: SceneDef; index: number}> = ({scene, index}) => {
	const palette = pal(scene.palette ?? index);
	switch (scene.type) {
		case 'intro':
			return <IntroScene scene={scene} />;
		case 'stats':
			return <StatsScene scene={scene} palette={palette} />;
		case 'punch':
			return <PunchScene scene={scene} palette={palette} />;
		case 'counter':
			return <CounterScene scene={scene} palette={palette} />;
		case 'genre':
			return <GenreScene scene={scene} />;
		case 'mosaic':
			return <MosaicScene scene={scene} palette={palette} />;
		case 'collage':
			return scene.look === 'wrapped' ? <WrappedCollageScene scene={scene} palette={palette} /> : <NostalgiaCollageScene scene={scene} />;
		case 'polaroid':
			return <PolaroidScene scene={scene} />;
		case 'video':
			return <VideoScene scene={scene} palette={palette} />;
		case 'text':
			return <TextScene scene={scene} palette={palette} />;
		case 'progress':
			return <ProgressScene scene={scene} />;
		case 'flash':
			return <FlashScene scene={scene} />;
		case 'finale':
			return <FinaleScene scene={scene} />;
		case 'end':
			return <EndScene />;
	}
};
