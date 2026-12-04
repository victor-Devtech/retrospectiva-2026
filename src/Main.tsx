import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {SceneContext} from './components/anim';
import {StoryBars} from './components/StoryBars';
import {SceneRenderer} from './scenes/SceneRenderer';
import {Soundtrack} from './Soundtrack';
import {TIMELINE} from './timeline';

export const Main: React.FC = () => {
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{TIMELINE.scenes.map((t) => (
				<Sequence
					key={t.scene.id}
					from={t.from}
					durationInFrames={t.durationInFrames}
					premountFor={45}
					name={`${String(t.index + 1).padStart(2, '0')} · ${t.scene.act} · ${t.scene.id}`}
				>
					<SceneContext.Provider
						value={{durationInFrames: t.durationInFrames, slotFrames: t.slotFrames, beat: t.beat, index: t.index, seed: t.scene.id}}
					>
						<SceneRenderer scene={t.scene} index={t.index} />
					</SceneContext.Provider>
				</Sequence>
			))}
			<StoryBars />
			<Soundtrack />
		</AbsoluteFill>
	);
};
