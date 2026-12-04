import React from 'react';
import {Composition} from 'remotion';
import {FPS, HEIGHT, WIDTH} from './config';
import {Main} from './Main';
import {TIMELINE} from './timeline';

export const RemotionRoot: React.FC = () => {
	return (
		<Composition
			id="Retrospectiva"
			component={Main}
			durationInFrames={TIMELINE.total}
			fps={FPS}
			width={WIDTH}
			height={HEIGHT}
		/>
	);
};
